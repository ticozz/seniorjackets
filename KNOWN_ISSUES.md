# Known Issues

## Issue 1: Color Selector Not Showing Options

**Date Discovered**: December 31, 2025
**Status**: Under Investigation

### Description
When selecting a jacket part (Body, Sleeves, Ribs, Pockets, Buttons), the color picker does not display any color options to choose from.

### Symptoms
- User clicks on a jacket part button
- Color selection interface appears but shows no colors
- No error messages in browser console
- Application otherwise functions normally

### Root Cause Analysis

The color configuration data appears to be embedded in the `main.bundle.js` file or loaded dynamically from a backend API. Initial investigation shows:

1. **Config File Missing**: `config.json` does not exist on the original server (returns 404)
2. **Embedded Configuration**: Color data is likely hardcoded in the JavaScript bundle
3. **Possible API Call**: Application may be making backend API calls to fetch color options

### Extracted Color Codes
From the JavaScript bundle, only 17 colors were found (these appear to be internal/UI colors, not the jacket color palette):
- #000000, #424242, #666666, #6E6E6E
- #845757, #999999, #A11F3E, #C42047
- #C51F47, #F700F7, #FFFF00, #FFFF33
- #FFFFFF, #c91538, #c91638, #eeeeee, #fdf8f9

### Investigation Steps Taken
1. ✅ Searched for `config.json` - not found
2. ✅ Searched for `colors.json` - not found
3. ✅ Extracted hex colors from bundle
 4. ✅ Searched for `colorOptions` arrays - configuration is embedded but complex
5. ⏳ Need to deobfuscate Angular bundle to find color arrays

### Potential Solutions

#### Option 1: Extract from Live Site (Recommended)
Use browser DevTools on the live site to:
1. Open http://designer.seniorjackets.com/
2. Open DevTools Console
3. Inspect the configuration object:
   ```javascript
   // Find the Angular component
   const el = document.querySelector('app-root');
   const component = ng.probe(el).componentInstance;
   console.log(JSON.stringify(component.config.customisationDefaults, null, 2));
   ```
4. Extract the color arrays and save as a local JSON file

#### Option 2: Intercept Network Calls
1. Monitor network tab while using the live site
2. Check for XHR/Fetch requests to API endpoints
3. Download any color/config data returned
4. Save locally and serve from local server

#### Option 3: Reverse Engineer Bundle
1. Deobfuscate/beautify `main.bundle.js`
2. Find the `customisationDefaults` initialization
3. Extract color arrays manually
4. Create a config.json file with the data

#### Option 4: Create Mock Data (Temporary)
Create a basic color palette JSON file for testing:
```json
{
  "colors": [
    {"name": "Black", "hex": "#000000"},
    {"name": "White", "hex": "#FFFFFF"},
    {"name": "Red", "hex": "#FF0000"},
    {"name": "Blue", "hex": "#0000FF"},
    {"name": "Green", "hex": "#00FF00"},
    {"name": "Yellow", "hex": "#FFFF00"},
    {"name": "Orange", "hex": "#FFA500"},
    {"name": "Purple", "hex": "#800080"},
    {"name": "Pink", "hex": "#FFC0CB"},
    {"name": "Brown", "hex": "#A52A2A"},
    {"name": "Gray", "hex": "#808080"},
    {"name": "Navy", "hex": "#000080"}
  ]
}
```

### Workaround
For now, users can:
1. Use the live site (http://designer.seniorjackets.com/) for full functionality
2. Wait for color configuration extraction
3. Help extract configuration data from the live site

### Next Steps
1. [ ] Access live site with browser DevTools
2. [ ] Extract configuration object from Angular component
3. [ ] Save color arrays to local JSON file
4. [ ] Modify application to load colors from local file
5. [ ] Test color selection functionality
6. [ ] Update documentation with solution

### Files Affected
- `main.bundle.js` - Contains embedded configuration
- Unknown config file location - needs to be created

### Related Issues
- None yet

### Assignee
- Community / Developer investigating the local copy

### Priority
**High** - Core functionality is affected

### Tags
`bug`, `configuration`, `colors`, `data-missing`

---

**Last Updated**: December 31, 2025
