# How to Extract Color Configuration

## The Problem
The color options are not displaying because the configuration data needs to be extracted from the live website.

## Solution: Extract from Browser Console

### Step 1: Open the Live Site
Navigate to: http://designer.seniorjackets.com/

### Step 2: Open Browser DevTools
- **Chrome/Edge**: Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
- **Firefox**: Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
- **Safari**: Enable Developer Menu first, then `Cmd+Option+I`

### Step 3: Go to Console Tab
Click on the "Console" tab in DevTools

### Step 4: Extract Configuration
Paste this code into the console and press Enter:

```javascript
// Wait for Angular to load
setTimeout(() => {
  try {
    // Get the root element
    const appRoot = document.querySelector('app-root');

    if (!appRoot) {
      console.error('App root not found. Wait for page to load.');
      return;
    }

    // Get the Angular component instance
    const component = ng.probe(appRoot).componentInstance;

    if (!component || !component.config) {
      console.error('Component or config not found');
      return;
    }

    // Extract the full configuration
    const config = component.config;

    // Pretty print the configuration
    console.log('=== CONFIGURATION DATA ===');
    console.log(JSON.stringify(config, null, 2));

    // Also extract just the color options if available
    if (config.customisationDefaults) {
      console.log('\\n=== CUSTOMISATION DEFAULTS ===');
      console.log(JSON.stringify(config.customisationDefaults, null, 2));
    }

    // Create downloadable file
    const dataStr = JSON.stringify(config, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'seniorjackets-config.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    console.log('✅ Configuration downloaded as seniorjackets-config.json');

  } catch (error) {
    console.error('Error extracting configuration:', error);
    console.log('Try clicking around the site first to initialize the app');
  }
}, 3000); // Wait 3 seconds for app to initialize

console.log('Waiting for app to initialize...');
```

### Step 5: Save the Configuration
After running the code:
1. A file named `seniorjackets-config.json` will be downloaded
2. Move this file to the `seniorjackets-local` directory
3. OR copy the JSON from the console output

### Step 6: Alternative - Manual Extraction
If the automatic download doesn't work:

1. Paste this simpler code:
```javascript
const appRoot = document.querySelector('app-root');
const component = ng.probe(appRoot).componentInstance;
console.log(JSON.stringify(component.config, null, 2));
```

2. Right-click on the output in console
3. Select "Copy object" or "Copy"
4. Paste into a new file named `config.json`
5. Save in the `seniorjackets-local` directory

### Step 7: Use the Configuration
Once you have the config file:

1. Place it in the `seniorjackets-local` directory
2. Modify `index.html` to load the config:

Add this before the closing `</head>` tag:
```html
<script>
  window.JACKET_CONFIG = null;
  fetch('./config.json')
    .then(r => r.json())
    .then(config => {
      window.JACKET_CONFIG = config;
      console.log('Config loaded:', config);
    })
    .catch(e => console.error('Failed to load config:', e));
</script>
```

## What to Extract

The configuration should contain:
- `customisationDefaults` - Default jacket settings
- `colorOptions` - Arrays of available colors for each part
- `designPlaces` - Areas where designs can be placed
- Font options
- Other customization settings

## Example Configuration Structure

```json
{
  "customisationDefaults": {
    "designPlaces": [...],
    "basic": {
      "colorOptions": [
        {"name": "Black", "hex": "#000000"},
        {"name": "White", "hex": "#FFFFFF"},
        ...
      ]
    },
    "body": {...},
    "sleeves": {...},
    "rib1": {...},
    "rib2": {...},
    "pockets": {...},
    "buttons": {...}
  }
}
```

## Troubleshooting

### "ng is not defined"
- Make sure Angular has fully loaded
- Try clicking on different parts of the designer first
- Refresh the page and wait longer

### "Cannot read property of undefined"
- The app might not be initialized yet
- Try interacting with the designer (click buttons, select colors)
- Then run the extraction script again

### No download happens
- Check your browser's download settings
- Use the manual extraction method instead
- Copy the JSON from console manually

## Next Steps

After extracting the configuration:
1. Save as `config.json` in the seniorjackets-local folder
2. Test the local application
3. Verify colors are showing
4. Update documentation with findings

---

**Created**: December 31, 2025
**Purpose**: Extract missing configuration data from live site
