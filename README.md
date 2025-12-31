# Senior Jackets Designer - Local Copy

This is a complete local copy of the Senior Jackets Designer web application scraped from `http://designer.seniorjackets.com/`.

## Overview

Senior Jackets Designer is an Angular-based web application that allows users to customize varsity/senior jackets with various options including:
- Main colors selection
- Different views (Front, Back, Left, Right, Inner)
- Customizable parts: Body, Sleeves, Rib 1, Rib 2, Pockets, Buttons
- Multiple font options for text customization
- Arabic language support

## Directory Structure

```
seniorjackets-local/
├── index.html                 # Main HTML file
├── *.bundle.js               # Angular application bundles
├── assets/
│   ├── css/                  # Stylesheets
│   │   ├── bootstrap.min.css
│   │   ├── style.css
│   │   ├── responsive.css
│   │   └── main.css
│   ├── fonts/                # English/Latin fonts (26 font families)
│   │   ├── *.woff           # Font files
│   │   └── stylesheet.css
│   ├── fonts-abic/          # Arabic fonts (13 font families)
│   │   ├── *.woff
│   │   └── stylesheet.css
│   └── images/
│       ├── favicon.ico
│       └── footer_logo.png
```

## Running the Application

### Recommended: Node.js Mock API Server (Required for Full Functionality)

The Angular app requires backend API endpoints to load color options and other data. Use the included mock API server:

```bash
cd seniorjackets-local
node api-server.js 8000
```

Then open your browser to: `http://localhost:8000`

The mock API server:
- Serves all static files (HTML, CSS, JS, images, fonts)
- Provides `/api.php?api=getColors` endpoint for color data from config.json
- Provides `/api.php?api=getPatches` endpoint for patch images
- Provides `/api.php?api=getArtWorks` endpoint for clipart images
- Enables CORS for local development

### Alternative Options (Limited Functionality - Colors Won't Load)

If you just want to view the UI without functional color selection:

**Python HTTP Server:**
```bash
cd seniorjackets-local
python3 -m http.server 8000
```

**Node.js HTTP Server:**
```bash
cd seniorjackets-local
npx http-server -p 8000
```

**PHP Built-in Server:**
```bash
cd seniorjackets-local
php -S localhost:8000
```

**VS Code Live Server:**
1. Right-click on `index.html`
2. Select "Open with Live Server"

## Technical Details

### Technologies Used
- **Frontend Framework**: Angular 4.4.5
- **UI Framework**: Bootstrap
- **Fonts**: Google Fonts (Montserrat, Raleway) + Custom fonts
- **Graphics**: SVG-based jacket designer

### JavaScript Bundles
- `inline.bundle.js` - Webpack runtime
- `polyfills.bundle.js` - Browser polyfills
- `styles.bundle.js` - Compiled styles
- `vendor.bundle.js` - Third-party libraries
- `main.bundle.js` - Main application code (~2.4MB)

### External Dependencies (loaded from CDN)
- Google Fonts API
- Weglot translation service (for Arabic support)
- WhatsHelp.io widget (chat functionality)

## Features

1. **Interactive Jacket Designer**
   - Real-time SVG-based jacket visualization
   - Multiple view angles (6 views)
   - Color customization for different parts

2. **Customization Options**
   - Body color
   - Sleeve color
   - Rib colors (2 different rib sections)
   - Pocket style
   - Button style

3. **Text Customization**
   - 26 English/Latin font families
   - 13 Arabic font families
   - Text placement on various jacket locations

4. **Design Workflow**
   - Start/restart design
   - Step-by-step customization
   - Preview before finalizing
   - Save design option

## Notes

- The application requires a web server to run (cannot open `index.html` directly due to CORS and module loading)
- Some features may require internet connection for external APIs (Weglot, WhatsHelp.io)
- The base href in index.html is set to "/" which works for local development

## Original Website





## Copyright

Copyright © 2025 GPC
A Gulf Professional Clothing Website


