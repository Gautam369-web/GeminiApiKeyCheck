import os
import argparse
import google.generativeai as genai

def check_gemini_api_key(api_key):
    """Checks the validity of a Gemini API key."""
    try:
        genai.configure(api_key=api_key)
        # Try listing models as a way to verify the key
        models = genai.list_models()
        print("✅ API Key is valid!")
        print("\nAvailable Models:")
        for m in models:
            if 'generateContent' in m.supported_generation_methods:
                print(f"- {m.name}")
        return True
    except Exception as e:
        print(f"❌ API Key validation failed: {e}")
        return False

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Check Gemini API key validity and list models.")
    parser.add_argument("--key", help="The Gemini API key to check.")
    args = parser.parse_args()

    api_key = args.key or os.environ.get("GEMINI_API_KEY")

    if not api_key:
        print("Error: Please provide an API key using --key or set GEMINI_API_KEY environment variable.")
        exit(1)

    check_gemini_api_key(api_key)
