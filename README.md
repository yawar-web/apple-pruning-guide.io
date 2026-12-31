# Apple Pruning Guide
Deploy: upload these files to a GitHub repository, then Settings > Pages > Deploy from a branch > main, / (root). Open the https link once online; it then works offline.
Local test: python3 -m http.server
Add a language: add lang/xx.json (copy en.json), add one line in js/config.js. For offline use also add the file to the list in sw.js and raise 'apg-v1'.
Updates: raise the cache name in sw.js after any change.
Review needed: Kashmiri (only a few menu words) by a native speaker; Hindi and Urdu; horticulture content by a local expert.
