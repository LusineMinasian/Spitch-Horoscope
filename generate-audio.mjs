// Generates one voice-over MP3 per product into ./audio using OpenAI text-to-speech.
// Usage (Node 18+):  OPENAI_API_KEY=sk-...  node generate-audio.mjs
// The key is read from the environment only. Never put it into index.html or commit it.
import fs from 'node:fs/promises';

const key = process.env.OPENAI_API_KEY;
if (!key) { console.error('Set OPENAI_API_KEY first.'); process.exit(1); }

const items = JSON.parse(await fs.readFile(new URL('./speech.json', import.meta.url), 'utf8'));
await fs.mkdir(new URL('./audio/', import.meta.url), { recursive: true });

for (const it of items) {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'gpt-4o-mini-tts',
      voice: 'coral',
      input: it.speech,
      instructions: 'You are a dramatic, slightly over-the-top astrologer revealing a funny horoscope at a company party. Warm, mysterious and playful, with theatrical pauses.',
      response_format: 'mp3'
    })
  });
  if (!res.ok) { console.error(`Failed on ${it.id}: ${res.status} ${await res.text()}`); process.exit(1); }
  await fs.writeFile(new URL(`./audio/${it.id}.mp3`, import.meta.url), Buffer.from(await res.arrayBuffer()));
  console.log('Saved audio/' + it.id + '.mp3');
}
console.log('Done: 12 files in ./audio');
