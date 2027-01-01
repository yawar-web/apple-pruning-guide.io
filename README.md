# Apple Pruning Guide
Deploy: upload these files to a GitHub repository, then Settings > Pages > Deploy from a branch > main, / (root). Open the https link once online; it then works offline.
Local test: python3 -m http.server
Add a language: add xx.json (copy en.json), add one line in config.js. For offline use also add the file to the list in sw.js and raise 'apg-v2'.
Updates: raise the cache name in sw.js after any change.
Review needed: Kashmiri (only a few menu words) by a native speaker; Hindi and Urdu; horticulture content by a local expert.

## Audio
Scripts to translate: assets/audio/ks/scripts/lesson-NN.txt. Record in a quiet room, save as mono MP3 at 32-48 kbps.
Name files assets/audio/ks/lesson-01.mp3 (same numbers as the scripts). Use ur, hi or en folders for other languages.
Upload, then raise the cache version in sw.js if replacing a file. A recording is saved for offline use after its first play.

## Photo check model
Train a Teachable Machine image model with classes: water sprout, crossing branch, dead wood, scab, fire blight, powdery mildew, healthy.
Export TensorFlow.js and put model.json, weights.bin, metadata.json in assets/model/. Open it once online to save it for offline use. Test it with an expert.

## Upload to GitHub Pages
In the repository: Add file > Upload files, drag in the unzipped contents (keep the assets folders), Commit. Settings > Pages > Deploy from a branch > main, / (root).

## Custom domain
1. Buy a domain. In Settings > Pages > Custom domain, enter it (for example www.yourdomain.com) and Save.
2. At your DNS provider add a CNAME record: name www, value yawar-web.github.io (no repository name). For a bare domain, add the A records listed in GitHub's Pages documentation.
3. Wait for the DNS check to pass, then tick Enforce HTTPS.

## Phone number
Search v3.js for PHONE PLACEHOLDER and replace the marked text.

## Adding products (owner)
1. On GitHub open data/products.json and press the pencil. Copy a SAMPLE entry, give it a new id, and delete the "sample" field. Entries with "sample": true stay hidden.
2. Copy names, dose text, waiting period and re-entry time exactly from the label, and fill in source. "calc" is the label dose as numbers: amount, unit (g or ml), per (1, 10 or 100 litres). Leave amount null if the label gives it another way.
3. Label photos: upload to data/products/ and set "photo":"data/products/name.jpg". Add that path to "files" in data/manifest.json with number 1.
4. In data/manifest.json raise "version", raise the number beside every file you changed, and edit the "new" text. Commit.
Changes to code (not data) also need a new cache name in sw.js.

## Home photos
Put WebP files (about 40 KB) in images/: hero-orchard, hero-orchard-2, hero-orchard-3, pruning, vegetables, products, calendar, spray, calculator, photo-check, help, updates, settings, lesson-01 to lesson-10 (extra lesson photos: lesson-01-2, lesson-01-3). Use only photos you took or may legally use. After replacing a photo, raise the cache name in sw.js.

## Online assistant
Create a Cloudflare Worker, paste worker.js, add the secret ANTHROPIC_API_KEY, deploy, then put its https address in AI_URL in config.js and raise the cache name. Set a spending limit: the origin check does not stop a determined misuser. API use costs money.

## Weather
Uses Open-Meteo, no API key. Its free service is for non-commercial use with attribution; for commercial use check their terms. Task rules are in tasksFor() in weather.js: ask a local expert to adjust the limits.
