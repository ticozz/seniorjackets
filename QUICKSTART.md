# Quick Start Guide

## 1. Verify Files

Run the verification script to ensure all files are downloaded:

```bash
./verify-files.sh
```

## 2. Start Mock API Server (Required for Colors)

The app needs a backend API to load colors. Use the provided Node.js server:

```bash
node api-server.js 8000
```

Or make it executable and run directly:

```bash
chmod +x api-server.js
./api-server.js 8000
```

**IMPORTANT**: You must use the `api-server.js` file, not a simple HTTP server, because the app needs API endpoints to fetch color data.

### Alternative: Simple HTTP Server (Colors won't work)

If you just want to see the UI without colors:

**Python**:
```bash
python3 -m http.server 8000
```

**Node.js**:
```bash
npx http-server -p 8000
```

**PHP**:
```bash
php -S localhost:8000
```

## 3. Open in Browser

Navigate to: [http://localhost:8000](http://localhost:8000)

## 4. Using the Designer

1. **Main Colors Tab**: Select primary colors for jacket parts
   - Body
   - Sleeves
   - Rib 1
   - Rib 2
   - Pockets
   - Buttons

2. **View Tabs**: Switch between different angles
   - Front View
   - Back View
   - Left View
   - Right View
   - Inner View

3. **Controls**:
   - **Start Again**: Reset the design
   - **Next**: Move to the next step
   - **Finish and Preview**: See final design

## Troubleshooting

### Issue: Blank page or console errors
- Make sure you're using a web server (don't just open index.html directly)
- Check browser console (F12) for errors
- Ensure port 8000 is not already in use

### Issue: Fonts not loading
- Verify fonts directory exists: `ls assets/fonts/`
- Check that .woff files are present
- Clear browser cache and reload

### Issue: Images not showing
- Check assets/images/ directory
- Verify network tab in browser dev tools

## File Size Reference

- Total JavaScript: ~4.6 MB
  - main.bundle.js: ~2.4 MB
  - vendor.bundle.js: ~2.0 MB
  - Other bundles: ~200 KB

- Fonts:
  - English fonts: 26 families
  - Arabic fonts: 13 families

## External Dependencies (require internet)

The following features need internet connection:
- Google Fonts (Montserrat, Raleway)
- Weglot translation service
- WhatsHelp.io chat widget

The core designer works offline, but these extras require connectivity.
