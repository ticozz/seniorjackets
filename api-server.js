#!/usr/bin/env node

/**
 * Mock API Server for Senior Jackets Designer
 *
 * This server provides the API endpoints that the Angular app expects:
 * - /api.php?api=getColors - Returns color palette
 * - /api.php?api=getPatches - Returns patch images
 * - /api.php?api=getArtWorks - Returns clipart images
 *
 * Usage: node api-server.js [port]
 * Default port: 8000
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const nodemailer = require('nodemailer');

const PORT = process.argv[2] || 8000;
const RECIPIENT_EMAIL = 't.habib@thinkbots.io';

// Email configuration
// Note: You'll need to configure these with your actual email credentials
const EMAIL_CONFIG = {
  service: 'gmail', // or 'smtp.gmail.com' for Gmail, adjust for other providers
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com', // Set via environment variable
    pass: process.env.EMAIL_PASS || 'your-app-password'     // Set via environment variable
  }
};

// Create email transporter
let transporter = null;
try {
  transporter = nodemailer.createTransport(EMAIL_CONFIG);
} catch (err) {
  console.warn('⚠️  Email not configured. Designs will be saved to file only.');
  console.warn('   To enable email: Set EMAIL_USER and EMAIL_PASS environment variables');
}
const BASE_DIR = __dirname;

// Load the config file
const configPath = path.join(BASE_DIR, 'config.json');
let config;
try {
  config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
} catch (err) {
  console.error('❌ Error loading config.json:', err.message);
  process.exit(1);
}

// Extract color options from config
const colors = config.customisationDefaults.colorOptions || [];

// Mock data for patches and artworks
const patches = ['patch-image1.png', 'patch-image2.png', 'patch-image3.png', 'patch-image4.png', 'patch-image5.png'];
const cliparts = ['clipart-image1.png', 'clipart-image2.png', 'clipart-image3.png', 'clipart-image4.png', 'clipart-image5.png', 'clipart-image6.png', 'clipart-image7.png'];

// MIME types
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject'
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Handle save.php POST request
  if (pathname === '/save.php' && req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const data = JSON.parse(body);
        console.log('💾 Save Design Request Received');
        console.log('   Name:', data.userName);
        console.log('   Email:', data.userEmail);
        console.log('   School:', data.schoolName);
        console.log('   Jackets:', data.numberOfJackets);

        // Save to file
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `design-${timestamp}.json`;
        const savePath = path.join(BASE_DIR, 'saved-designs', filename);

        // Create saved-designs directory if it doesn't exist
        const saveDir = path.join(BASE_DIR, 'saved-designs');
        if (!fs.existsSync(saveDir)) {
          fs.mkdirSync(saveDir);
        }

        fs.writeFileSync(savePath, JSON.stringify(data, null, 2));
        console.log(`   ✅ Saved to: ${filename}`);

        // Send email automatically
        if (transporter) {
          try {
            const mailOptions = {
              from: EMAIL_CONFIG.auth.user,
              to: RECIPIENT_EMAIL,
              subject: `New Jacket Design Order - ${data.schoolName || 'Unknown School'}`,
              html: `
                <h2>New Jacket Design Submission</h2>
                <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
                <hr>
                <h3>Customer Information</h3>
                <ul>
                  <li><strong>Name:</strong> ${data.userName || 'N/A'}</li>
                  <li><strong>Email:</strong> ${data.userEmail || 'N/A'}</li>
                  <li><strong>Mobile:</strong> ${data.userMobile || 'N/A'}</li>
                  <li><strong>Country:</strong> ${data.userCountry || 'N/A'}</li>
                </ul>
                <h3>Order Details</h3>
                <ul>
                  <li><strong>School Name:</strong> ${data.schoolName || 'N/A'}</li>
                  <li><strong>Number of Jackets:</strong> ${data.numberOfJackets || 'N/A'}</li>
                </ul>
                <hr>
                <p><em>Design data is attached as JSON file.</em></p>
              `,
              attachments: [
                {
                  filename: filename,
                  content: JSON.stringify(data, null, 2),
                  contentType: 'application/json'
                }
              ]
            };

            await transporter.sendMail(mailOptions);
            console.log(`   📧 Email sent to: ${RECIPIENT_EMAIL}`);
            console.log('');

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
              status: true,
              message: 'Design saved successfully! We will contact you soon.'
            }));
          } catch (emailError) {
            console.error('   ❌ Email failed:', emailError.message);
            console.log('   📁 Design saved to file only');
            console.log('');

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
              status: true,
              message: 'Design saved! (Email delivery pending)'
            }));
          }
        } else {
          console.log('   ⚠️  Email not configured - saved to file only');
          console.log('');

          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            status: true,
            message: 'Design saved successfully!'
          }));
        }
      } catch (error) {
        console.error('Error saving design:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          status: false,
          message: 'Error saving design: ' + error.message
        }));
      }
    });
    return;
  }

  // API endpoints
  if (pathname === '/api.php' || pathname === '/api.php/') {
    const api = query.api;

    console.log(`📡 API Request: ${api}`);

    if (api === 'getColors') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(colors));
      return;
    }

    if (api === 'getPatches') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(patches));
      return;
    }

    if (api === 'getArtWorks') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(cliparts));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Unknown API endpoint' }));
    return;
  }

  // Serve static files
  let filePath = pathname === '/' ? '/index.html' : pathname;
  filePath = path.join(BASE_DIR, filePath);

  // Security check - prevent directory traversal
  if (!filePath.startsWith(BASE_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        console.log(`❌ 404: ${pathname}`);
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      } else {
        console.error(`❌ Error reading file: ${err.message}`);
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 Internal Server Error');
      }
    } else {
      const ext = path.extname(filePath);
      const contentType = mimeTypes[ext] || 'application/octet-stream';

      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);

      // Only log non-bundle files to reduce noise
      if (!pathname.includes('.bundle.')) {
        console.log(`✓ ${pathname}`);
      }
    }
  });
});

server.listen(PORT, () => {
  console.log('');
  console.log('========================================');
  console.log('  Senior Jackets Designer - Mock API');
  console.log('========================================');
  console.log('');
  console.log(`✓ Server running at http://localhost:${PORT}/`);
  console.log(`✓ Config loaded: ${colors.length} colors`);
  console.log('');
  console.log('API Endpoints:');
  console.log(`  • http://localhost:${PORT}/api.php?api=getColors`);
  console.log(`  • http://localhost:${PORT}/api.php?api=getPatches`);
  console.log(`  • http://localhost:${PORT}/api.php?api=getArtWorks`);
  console.log('');
  console.log('Press Ctrl+C to stop the server');
  console.log('========================================');
  console.log('');
});
