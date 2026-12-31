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
