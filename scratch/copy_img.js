const fs = require('fs');
const path = require('path');

const src = "C:\\Users\\premb\\.gemini\\antigravity-ide\\brain\\e2303622-a987-4642-a11d-135ca6bb19ea\\media__1781892968191.jpg";
const dest = path.join(__dirname, '..', 'public', 'prem-profile.jpg');

try {
  fs.copyFileSync(src, dest);
  console.log("SUCCESS: Copied profile image to", dest);
} catch (err) {
  console.error("ERROR:", err.message);
}
