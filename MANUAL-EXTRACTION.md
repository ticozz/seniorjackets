# Manual Configuration Extraction Guide

Since the Angular component isn't directly accessible, here are alternative methods to extract the color configuration.

## Method 1: Network Tab Analysis (Recommended)

1. **Open the live site**: http://designer.seniorjackets.com/
2. **Open DevTools**: Press F12
3. **Go to Network tab**
4. **Refresh the page**: Press Ctrl+R or Cmd+R
5. **Look for**:
   - XHR/Fetch requests
   - Files ending in `.json`
   - API calls
6. **Check each request** for color data
7. **Copy the JSON response** and save as `config.json`

## Method 2: Browser Console Inspection

1. **Open the live site**: http://designer.seniorjackets.com/
2. **Open DevTools Console**
3. **Wait for page to fully load**
4. **Copy and run this script**:

```javascript
// Copy the entire script from extract-config-v2.js
// It tries multiple methods to find the configuration
```

Or load it directly:
```javascript
fetch('https://raw.githubusercontent.com/YOUR_REPO/extract-config-v2.js')
  .then(r => r.text())
  .then(eval);
```

## Method 3: Inspect Element (Most Reliable)

1. **Open the live site**
2. **Click on "Body"** or any jacket part button
3. **Right-click on a color circle** in the color picker
4. **Select "Inspect"** or "Inspect Element"
5. **In the Elements tab**, look for:
   - `ng-reflect-*` attributes
   - Data bindings
   - Component properties
6. **In the Console**, type:

```javascript
$0 // This references the selected element
$0.__ngContext__ // Try to access Angular context
```

7. **Navigate the object** to find color arrays

## Method 4: Check JavaScript Console Output

The application already has console.log statements built in!

1. **Open the site**
2. **Open DevTools Console**
3. **Click around the designer** (select different views, parts)
4. **Look for console.log output** that shows:
   - `this.config.customisationDefaults.designPlaces`
   - `this.parent.config.customisationDefaults.inner`
5. **Copy the logged data**

## Method 5: Source Code Search

1. **Open DevTools**
2. **Go to Sources tab**
3. **Press Ctrl+Shift+F** (or Cmd+Shift+F on Mac) to search all files
4. **Search for**: `colorOptions`
5. **Look through `main.bundle.js`**
6. **Find the configuration object initialization**
7. **Copy the color array data**

## Method 6: Create Mock Data (Quick Test)

If you just want to test, create a basic `config.json` with sample colors:

```json
{
  "customisationDefaults": {
    "basic": {
      "colorOptions": [
        {"name": "Black", "value": "#000000"},
        {"name": "White", "value": "#FFFFFF"},
        {"name": "Red", "value": "#C51F47"},
        {"name": "Navy", "value": "#000080"},
        {"name": "Royal Blue", "value": "#4169E1"},
        {"name": "Kelly Green", "value": "#4CBB17"},
        {"name": "Forest Green", "value": "#228B22"},
        {"name": "Gold", "value": "#FFD700"},
        {"name": "Orange", "value": "#FF8C00"},
        {"name": "Purple", "value": "#800080"},
        {"name": "Maroon", "value": "#800000"},
        {"name": "Gray", "value": "#808080"},
        {"name": "Light Blue", "value": "#87CEEB"},
        {"name": "Pink", "value": "#FFC0CB"},
        {"name": "Yellow", "value": "#FFFF00"},
        {"name": "Brown", "value": "#8B4513"}
      ]
    }
  }
}
```

Save this as `config.json` in the `seniorjackets-local` folder as a temporary solution.

## Method 7: Browser Extension

Use a browser extension like:
- **React DevTools** (if Angular has similar tools)
- **Angular DevTools** extension for Chrome
- **Vue DevTools** might work for some component inspection

## What to Extract

Look for data structures like:

```javascript
{
  customisationDefaults: {
    designPlaces: [...],
    basic: {
      colorOptions: [
        {name: "Color Name", value: "#HEXCODE"},
        ...
      ]
    },
    body: {...},
    sleeves: {...},
    rib1: {...},
    rib2: {...},
    pockets: {...},
    buttons: {...}
  }
}
```

## After Extraction

Once you have the config file:

1. Save it as `config.json` in `seniorjackets-local/`
2. The application should be able to load it
3. Test the color selection functionality
4. If it doesn't work automatically, you may need to modify the Angular code to load from the local file

## Troubleshooting

### "ng is not defined"
- Angular hasn't loaded yet
- Try clicking around the designer first
- Wait a few seconds and try again

### No color data found
- The data might be hardcoded in the JavaScript
- Try Method 5 (Source Code Search)
- Use Method 6 (Mock Data) as a temporary solution

### Can't download file
- Copy the JSON manually from console
- Paste into a text editor
- Save as `config.json`

## Need Help?

If none of these methods work:
1. Take screenshots of the Network tab
2. Copy any console.log output
3. Share the `main.bundle.js` file (it's large)
4. We can try to deobfuscate and extract the data manually

---

**Created**: December 31, 2025
**Purpose**: Alternative methods when automatic extraction fails
