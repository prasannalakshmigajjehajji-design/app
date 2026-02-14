import os
import base64
import asyncio
from dotenv import load_dotenv
from emergentintegrations.llm.openai.image_generation import OpenAIImageGeneration

load_dotenv()

async def generate_logo():
    api_key = os.environ.get('EMERGENT_LLM_KEY')
    
    image_gen = OpenAIImageGeneration(api_key=api_key)
    
    prompt = """Create an elegant, professional logo for 'PRASANNA's ThreadLine Studio' - a traditional embroidery and tailoring business. 

Design requirements:
- Color scheme: Gold (#D4AF37) and Black
- Style: Luxurious, elegant, traditional yet modern
- Include embroidery/stitching elements (needle, thread, embroidery patterns)
- The text 'PRASANNA's ThreadLine Studio' should be prominent
- Must feel warm, trustworthy, and culturally appropriate for Indian tailoring business
- Clean, minimalist design that works well on dark backgrounds
- The logo should convey craftsmanship and attention to detail"""
    
    print("Generating logo... This may take up to 1 minute.")
    
    images = await image_gen.generate_images(
        prompt=prompt,
        model="gpt-image-1",
        number_of_images=1
    )
    
    if images and len(images) > 0:
        # Save as file
        with open("/app/frontend/public/logo.png", "wb") as f:
            f.write(images[0])
        print("✓ Logo saved to /app/frontend/public/logo.png")
        
        # Also save base64 version for reference
        image_base64 = base64.b64encode(images[0]).decode('utf-8')
        with open("/app/backend/logo_base64.txt", "w") as f:
            f.write(image_base64)
        print("✓ Base64 version saved to /app/backend/logo_base64.txt")
    else:
        print("✗ No image was generated")

if __name__ == "__main__":
    asyncio.run(generate_logo())
