from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, UploadFile, File
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import base64
import httpx

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    email: str
    name: str
    picture: Optional[str] = None
    is_admin: bool = False
    created_at: datetime

class UserSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime

class SessionRequest(BaseModel):
    session_id: str

class Design(BaseModel):
    model_config = ConfigDict(extra="ignore")
    design_id: str
    name: str
    name_kn: Optional[str] = None
    name_te: Optional[str] = None
    name_hi: Optional[str] = None
    category: str
    description: str
    description_kn: Optional[str] = None
    description_te: Optional[str] = None
    description_hi: Optional[str] = None
    image_url: str
    stitch_type: Optional[str] = None
    estimated_price: Optional[str] = None
    estimated_time: Optional[str] = None
    design_amount: Optional[str] = None
    stitching_amount: Optional[str] = None
    total_amount: Optional[str] = None
    is_popular: bool = False
    is_new: bool = False
    created_at: datetime

class DesignCreate(BaseModel):
    name: str
    name_kn: Optional[str] = None
    name_te: Optional[str] = None
    name_hi: Optional[str] = None
    category: str
    description: str
    description_kn: Optional[str] = None
    description_te: Optional[str] = None
    description_hi: Optional[str] = None
    image_base64: str
    stitch_type: Optional[str] = None
    estimated_price: Optional[str] = None
    estimated_time: Optional[str] = None
    design_amount: Optional[str] = None
    stitching_amount: Optional[str] = None
    total_amount: Optional[str] = None
    is_popular: bool = False
    is_new: bool = False

class ContactMessage(BaseModel):
    name: str
    phone: str
    message: str
    language: str = "en"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

async def get_user_from_session(request: Request) -> Optional[User]:
    session_token = request.cookies.get("session_token")
    if not session_token:
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            session_token = auth_header.replace("Bearer ", "")
    
    if not session_token:
        return None
    
    session_doc = await db.user_sessions.find_one(
        {"session_token": session_token},
        {"_id": 0}
    )
    
    if not session_doc:
        return None
    
    expires_at = session_doc["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < datetime.now(timezone.utc):
        return None
    
    user_doc = await db.users.find_one(
        {"user_id": session_doc["user_id"]},
        {"_id": 0}
    )
    
    if not user_doc:
        return None
    
    if isinstance(user_doc['created_at'], str):
        user_doc['created_at'] = datetime.fromisoformat(user_doc['created_at'])
    
    return User(**user_doc)

@api_router.post("/auth/session")
async def create_session(request: SessionRequest, response: Response):
    try:
        async with httpx.AsyncClient() as client:
            result = await client.get(
                "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
                headers={"X-Session-ID": request.session_id}
            )
            
            if result.status_code != 200:
                raise HTTPException(status_code=400, detail="Invalid session ID")
            
            data = result.json()
            user_id = f"user_{uuid.uuid4().hex[:12]}"
            
            existing_user = await db.users.find_one(
                {"email": data["email"]},
                {"_id": 0}
            )
            
            if existing_user:
                user_id = existing_user["user_id"]
                await db.users.update_one(
                    {"user_id": user_id},
                    {"$set": {
                        "name": data["name"],
                        "picture": data["picture"]
                    }}
                )
            else:
                admin_email = "prasannalakshmitailor@gmail.com"
                is_admin = data["email"] == admin_email
                
                user_doc = {
                    "user_id": user_id,
                    "email": data["email"],
                    "name": data["name"],
                    "picture": data["picture"],
                    "is_admin": is_admin,
                    "created_at": datetime.now(timezone.utc).isoformat()
                }
                await db.users.insert_one(user_doc)
            
            session_token = data["session_token"]
            expires_at = datetime.now(timezone.utc) + timedelta(days=7)
            
            session_doc = {
                "user_id": user_id,
                "session_token": session_token,
                "expires_at": expires_at.isoformat(),
                "created_at": datetime.now(timezone.utc).isoformat()
            }
            await db.user_sessions.insert_one(session_doc)
            
            response.set_cookie(
                key="session_token",
                value=session_token,
                httponly=True,
                secure=True,
                samesite="none",
                path="/",
                max_age=7*24*60*60
            )
            
            user_data = await db.users.find_one(
                {"user_id": user_id},
                {"_id": 0}
            )
            
            if isinstance(user_data['created_at'], str):
                user_data['created_at'] = datetime.fromisoformat(user_data['created_at'])
            
            return User(**user_data)
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/auth/me")
async def get_current_user(request: Request):
    user = await get_user_from_session(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user

@api_router.post("/auth/logout")
async def logout(request: Request, response: Response):
    session_token = request.cookies.get("session_token")
    if session_token:
        await db.user_sessions.delete_one({"session_token": session_token})
    response.delete_cookie(key="session_token", path="/")
    return {"message": "Logged out successfully"}

@api_router.get("/designs", response_model=List[Design])
async def get_designs(category: Optional[str] = None, search: Optional[str] = None):
    query = {}
    if category:
        query["category"] = category
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}}
        ]
    
    designs = await db.designs.find(query, {"_id": 0}).sort("created_at", -1).to_list(1000)
    
    for design in designs:
        if isinstance(design['created_at'], str):
            design['created_at'] = datetime.fromisoformat(design['created_at'])
    
    return designs

@api_router.get("/designs/{design_id}", response_model=Design)
async def get_design(design_id: str):
    design_doc = await db.designs.find_one(
        {"design_id": design_id},
        {"_id": 0}
    )
    
    if not design_doc:
        raise HTTPException(status_code=404, detail="Design not found")
    
    if isinstance(design_doc['created_at'], str):
        design_doc['created_at'] = datetime.fromisoformat(design_doc['created_at'])
    
    return Design(**design_doc)

@api_router.post("/designs", response_model=Design)
async def create_design(design: DesignCreate, request: Request):
    user = await get_user_from_session(request)
    if not user or not user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    design_id = f"design_{uuid.uuid4().hex[:12]}"
    
    design_doc = {
        "design_id": design_id,
        "name": design.name,
        "name_kn": design.name_kn,
        "name_te": design.name_te,
        "name_hi": design.name_hi,
        "category": design.category,
        "description": design.description,
        "description_kn": design.description_kn,
        "description_te": design.description_te,
        "description_hi": design.description_hi,
        "image_url": f"data:image/png;base64,{design.image_base64}",
        "stitch_type": design.stitch_type,
        "estimated_price": design.estimated_price,
        "estimated_time": design.estimated_time,
        "design_amount": design.design_amount,
        "stitching_amount": design.stitching_amount,
        "total_amount": design.total_amount,
        "is_popular": design.is_popular,
        "is_new": design.is_new,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.designs.insert_one(design_doc)
    
    design_doc['created_at'] = datetime.fromisoformat(design_doc['created_at'])
    return Design(**design_doc)

@api_router.post("/designs/bulk")
async def bulk_upload_designs(
    files: List[UploadFile] = File(...),
    category: str = "General",
    design_amount: str = "",
    stitching_amount: str = "",
    total_amount: str = "",
    request: Request = None
):
    user = await get_user_from_session(request)
    if not user or not user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    uploaded_designs = []
    
    for file in files:
        contents = await file.read()
        image_base64 = base64.b64encode(contents).decode('utf-8')
        
        design_id = f"design_{uuid.uuid4().hex[:12]}"
        filename = file.filename.replace('.jpg', '').replace('.png', '').replace('.jpeg', '').replace('_', ' ')
        
        design_doc = {
            "design_id": design_id,
            "name": filename,
            "name_kn": "",
            "name_te": "",
            "name_hi": "",
            "category": category,
            "description": f"Beautiful embroidery design",
            "description_kn": "",
            "description_te": "",
            "description_hi": "",
            "image_url": f"data:image/png;base64,{image_base64}",
            "stitch_type": "Hand embroidery",
            "estimated_price": "₹500-1000",
            "estimated_time": "2-3 days",
            "design_amount": design_amount,
            "stitching_amount": stitching_amount,
            "total_amount": total_amount,
            "is_popular": False,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        
        await db.designs.insert_one(design_doc)
        uploaded_designs.append(design_id)
    
    return {"message": f"Successfully uploaded {len(uploaded_designs)} designs", "design_ids": uploaded_designs}

@api_router.put("/designs/{design_id}", response_model=Design)
async def update_design(design_id: str, design: DesignCreate, request: Request):
    user = await get_user_from_session(request)
    if not user or not user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    update_doc = {
        "name": design.name,
        "name_kn": design.name_kn,
        "name_te": design.name_te,
        "category": design.category,
        "description": design.description,
        "description_kn": design.description_kn,
        "description_te": design.description_te,
        "stitch_type": design.stitch_type,
        "estimated_price": design.estimated_price,
        "estimated_time": design.estimated_time,
        "is_popular": design.is_popular,
        "is_new": design.is_new
    }
    
    if design.image_base64:
        update_doc["image_url"] = f"data:image/png;base64,{design.image_base64}"
    
    result = await db.designs.update_one(
        {"design_id": design_id},
        {"$set": update_doc}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Design not found")
    
    design_doc = await db.designs.find_one(
        {"design_id": design_id},
        {"_id": 0}
    )
    
    if isinstance(design_doc['created_at'], str):
        design_doc['created_at'] = datetime.fromisoformat(design_doc['created_at'])
    
    return Design(**design_doc)

@api_router.delete("/designs/{design_id}")
async def delete_design(design_id: str, request: Request):
    user = await get_user_from_session(request)
    if not user or not user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    
    result = await db.designs.delete_one({"design_id": design_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Design not found")
    
    return {"message": "Design deleted successfully"}

@api_router.get("/categories")
async def get_categories():
    return {
        "categories": [
            {"id": "neck", "name": "Neck Designs", "name_hi": "नेक डिज़ाइन", "name_kn": "ಕುತ್ತಿಗೆ ವಿನ್ಯಾಸಗಳು", "name_te": "నెక్ డిజైన్లు"},
            {"id": "border", "name": "Border Designs", "name_hi": "बॉर्डर डिज़ाइन", "name_kn": "ಗಡಿ ವಿನ್ಯಾಸಗಳು", "name_te": "బార్డర్ డిజైన్లు"},
            {"id": "saree", "name": "Saree Designs", "name_hi": "साड़ी डिज़ाइन", "name_kn": "ಸೀರೆ ವಿನ್ಯಾಸಗಳು", "name_te": "చీర డిజైన్లు"},
            {"id": "logo", "name": "Logo Designs", "name_hi": "लोगो डिज़ाइन", "name_kn": "ಲೋಗೋ ವಿನ್ಯಾಸಗಳು", "name_te": "లోగో డిజైన్లు"},
            {"id": "bridal", "name": "Bridal Designs", "name_hi": "दुल्हन डिज़ाइन", "name_kn": "ವಧು ವಿನ್ಯಾಸಗಳು", "name_te": "వధూవరుల డిజైన్లు"},
            {"id": "kids", "name": "Kids Designs", "name_hi": "बच्चों के डिज़ाइन", "name_kn": "ಮಕ್ಕಳ ವಿನ್ಯಾಸಗಳು", "name_te": "పిల్లల డిజైన్లు"}
        ]
    }

@api_router.post("/contact")
async def submit_contact(message: ContactMessage):
    message_doc = message.model_dump()
    message_doc['created_at'] = message_doc['created_at'].isoformat()
    await db.contact_messages.insert_one(message_doc)
    return {"message": "Message sent successfully"}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()