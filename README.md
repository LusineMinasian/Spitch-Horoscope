# Spitch Product Horoscope 2027

A one-page site: enter your birthday, spin the wheel, get your Spitch product horoscope with voice-over.

## 1. Voice-over

The 12 MP3 files in `audio/` are already included (open-source Piper voice). You can skip this step.

Optional: to replace them with an OpenAI voice, run (Node 18 or newer):

    cd spitch-horoscope
    OPENAI_API_KEY=sk-your-new-key node generate-audio.mjs

This creates 12 MP3 files in `audio/`. Without them the page still works and uses the phone's built-in voice instead.

Use a fresh API key. The key is read from the environment only; do not paste it into any file.

## 2. Deploy to Vercel

    npm i -g vercel        # once
    cd spitch-horoscope
    vercel --prod

Accept the defaults (no build command, output directory is the folder itself). Name the project `spitch-horoscope` to get a short URL.

## 3. QR code

    npx qrcode -o qr.png https://YOUR-PROJECT.vercel.app

Or send the URL to Claude and ask for a QR code.
