const { exec } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8090;
const chromePath = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
const outputDir = path.join(__dirname, 'documentation', 'visual_checks');

// Ensure output dir exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Simple Static Server
const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0].split('#')[0];
  if (urlPath === '/') urlPath = '/estate-portfolio.html';
  
  const filePath = path.join(__dirname, urlPath);
  const ext = path.extname(filePath).toLowerCase();
  
  const mimes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
  };
  
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
    } else {
      res.writeHead(200, { 'Content-Type': mimes[ext] || 'application/octet-stream' });
      res.end(content);
    }
  });
});

server.listen(PORT, async () => {
  console.log(`Server started on http://localhost:${PORT}`);
  
  const pages = [
    'estate-portfolio.html',
    'brokerage-hub.html',
    'pre-construction-heritage.html'
  ];
  
  const viewports = [
    { name: 'mobile', width: 375, height: 800 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1440, height: 900 }
  ];
  
  for (const page of pages) {
    for (const vp of viewports) {
      const outputName = `${path.basename(page, '.html')}-${vp.name}.png`;
      const outputPath = path.join(outputDir, outputName);
      const url = `http://localhost:${PORT}/${page}`;
      
      console.log(`Capturing ${page} (${vp.name})...`);
      
      // Execute Chrome command to save screenshot
      const cmd = `"${chromePath}" --headless --disable-gpu --screenshot="${outputPath}" --window-size=${vp.width},${vp.height} "${url}"`;
      
      await new Promise((resolve) => {
        exec(cmd, (error, stdout, stderr) => {
          if (error) {
            console.error(`Failed to capture ${page}:`, error);
          } else {
            console.log(`Saved ${outputName}`);
          }
          resolve();
        });
      });
      // Small pause between captures
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  
  console.log('Verification captures complete.');
  server.close(() => {
    console.log('Server stopped.');
    process.exit(0);
  });
});
