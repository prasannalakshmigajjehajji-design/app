import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timezone
import os
from dotenv import load_dotenv

load_dotenv('/app/backend/.env')

async def add_sample_designs():
    mongo_url = os.environ['MONGO_URL']
    db_name = os.environ['DB_NAME']
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    sample_designs = [
        {
            "design_id": "design_sample_001",
            "name": "Floral Neck Design",
            "name_kn": "ಹೂವಿನ ಕುತ್ತಿಗೆ ವಿನ್ಯಾಸ",
            "name_te": "పూల నెక్ డిజైన్",
            "category": "neck",
            "description": "Beautiful floral embroidery pattern perfect for blouse necklines",
            "description_kn": "ಬ್ಲೌಸ್ ಕುತ್ತಿಗೆಗೆ ಪರಿಪೂರ್ಣವಾದ ಸುಂದರ ಹೂವಿನ ಧಾಗೆ ನಮೂನೆ",
            "description_te": "బ్లౌజ్ నెక్‌లైన్‌లకు సరైన అందమైన పూల ఎంబ్రాయిడరీ నమూనా",
            "image_url": "https://images.unsplash.com/photo-1669199208526-a72a11071f81",
            "stitch_type": "Hand embroidery",
            "estimated_price": "₹500-800",
            "estimated_time": "2-3 days",
            "is_popular": True,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "design_id": "design_sample_002",
            "name": "Traditional Border",
            "name_kn": "ಸಾಂಪ್ರದಾಯಿಕ ಗಡಿ",
            "name_te": "సాంప్రదాయ బార్డర్",
            "category": "border",
            "description": "Classic traditional border design for sarees and dupattas",
            "description_kn": "ಸೀರೆ ಮತ್ತು ದುಪಟ್ಟಗಳಿಗೆ ಕ್ಲಾಸಿಕ್ ಸಾಂಪ್ರದಾಯಿಕ ಗಡಿ ವಿನ್ಯಾಸ",
            "description_te": "చీరలు మరియు దుపట్టాలకు క్లాసిక్ సాంప్రదాయ బార్డర్ డిజైన్",
            "image_url": "https://images.unsplash.com/photo-1660733100212-bcc7c2bd584e",
            "stitch_type": "Machine embroidery",
            "estimated_price": "₹300-600",
            "estimated_time": "1-2 days",
            "is_popular": False,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "design_id": "design_sample_003",
            "name": "Bridal Special",
            "name_kn": "ವಧು ವಿಶೇಷ",
            "name_te": "పెళ్ళి స్పెషల్",
            "category": "bridal",
            "description": "Exquisite bridal embroidery with intricate patterns and mirror work",
            "description_kn": "ಸಂಕೀರ್ಣ ನಮೂನೆಗಳು ಮತ್ತು ಕನ್ನಡಿ ಕೆಲಸದೊಂದಿಗೆ ಸುಂದರ ವಧು ಧಾಗೆ ಕೆಲಸ",
            "description_te": "క్లిష్టమైన నమూనాలు మరియు అద్దాల పనితో అద్భుతమైన పెళ్ళి ఎంబ్రాయిడరీ",
            "image_url": "https://images.unsplash.com/photo-1724856605022-106d6dd6e842",
            "stitch_type": "Hand embroidery with beadwork",
            "estimated_price": "₹2000-5000",
            "estimated_time": "7-10 days",
            "is_popular": True,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "design_id": "design_sample_004",
            "name": "Saree Pallu Design",
            "name_kn": "ಸೀರೆ ಪಲ್ಲು ವಿನ್ಯಾಸ",
            "name_te": "చీర పల్లు డిజైన్",
            "category": "saree",
            "description": "Elegant saree pallu embroidery with peacock motifs",
            "description_kn": "ನವಿಲು ಮೋಟಿಫ್‌ಗಳೊಂದಿಗೆ ಸೊಗಸಾದ ಸೀರೆ ಪಲ್ಲು ಧಾಗೆ ಕೆಲಸ",
            "description_te": "నెమలి మోటిఫ్‌లతో సొగసైన చీర పల్లు ఎంబ్రాయిడరీ",
            "image_url": "https://images.unsplash.com/photo-1671696564980-02ac81b3f629",
            "stitch_type": "Zardosi work",
            "estimated_price": "₹1500-3000",
            "estimated_time": "5-7 days",
            "is_popular": False,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "design_id": "design_sample_005",
            "name": "Kids Cartoon Design",
            "name_kn": "ಮಕ್ಕಳ ಕಾರ್ಟೂನ್ ವಿನ್ಯಾಸ",
            "name_te": "పిల్లల కార్టూన్ డిజైన్",
            "category": "kids",
            "description": "Fun and colorful embroidery designs for children's clothing",
            "description_kn": "ಮಕ್ಕಳ ಉಡುಗೆಗಳಿಗೆ ವಿನೋದ ಮತ್ತು ವರ್ಣರಂಜಿತ ಧಾಗೆ ವಿನ್ಯಾಸಗಳು",
            "description_te": "పిల్లల దుస్తుల కోసం సరదా మరియు రంగురంగుల ఎంబ్రాయిడరీ డిజైన్లు",
            "image_url": "https://images.unsplash.com/photo-1669199529025-7b4b89407a37",
            "stitch_type": "Machine embroidery",
            "estimated_price": "₹200-400",
            "estimated_time": "1-2 days",
            "is_popular": False,
            "is_new": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "design_id": "design_sample_006",
            "name": "Logo Monogram",
            "name_kn": "ಲೋಗೋ ಮೊನೊಗ್ರಾಮ್",
            "name_te": "లోగో మోనోగ్రామ్",
            "category": "logo",
            "description": "Custom logo and monogram embroidery for uniforms and corporate wear",
            "description_kn": "ಸಮವಸ್ತ್ರ ಮತ್ತು ಕಾರ್ಪೊರೇಟ್ ಉಡುಗೆಗಳಿಗೆ ಕಸ್ಟಮ್ ಲೋಗೋ ಮತ್ತು ಮೊನೊಗ್ರಾಮ್ ಧಾಗೆ ಕೆಲಸ",
            "description_te": "యూనిఫాంలు మరియు కార్పొరేట్ వేర్ కోసం కస్టమ్ లోగో మరియు మోనోగ్రామ్ ఎంబ్రాయిడరీ",
            "image_url": "https://images.unsplash.com/photo-1660733100212-bcc7c2bd584e",
            "stitch_type": "Computerized embroidery",
            "estimated_price": "₹100-300",
            "estimated_time": "1 day",
            "is_popular": True,
            "is_new": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    existing_count = await db.designs.count_documents({})
    if existing_count > 0:
        print(f"Database already has {existing_count} designs. Skipping sample data insertion.")
        return
    
    result = await db.designs.insert_many(sample_designs)
    print(f"✓ Inserted {len(result.inserted_ids)} sample designs")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(add_sample_designs())
