import os
import google.generativeai as genai
from dotenv import load_dotenv

# Load your API key from your .env file
load_dotenv()
api_key = os.getenv("VITE_GEMINI_API_KEY")

if not api_key:
    print("❌ ERROR: VITE_GEMINI_API_KEY not found in .env file.")
else:
    # Configure the SDK
    genai.configure(api_key=api_key)

    print("🔍 Fetching models available for your API key...\n")
    
    try:
        # List all models
        available_models = genai.list_models()
        
        count = 0
        for m in available_models:
            # Filter for models that support generating content
            if 'generateContent' in m.supported_generation_methods:
                print(f"✨ Model Name: {m.name}")
                print(f"   Display Name: {m.display_name}")
                print(f"   Description: {m.description}")
                print("-" * 40)
                count += 1
        
        if count == 0:
            print("⚠️ No content generation models found. Check your API key permissions.")
        else:
            print(f"\n✅ Found {count} models. Use the 'Model Name' string (e.g., 'gemini-1.5-flash') in your code.")

    except Exception as e:
        print(f"❌ API Error: {e}")