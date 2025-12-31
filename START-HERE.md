# 🚀 START HERE - Senior Jackets Designer

## Quick Start (30 seconds)

```bash
cd seniorjackets-local
./start.sh
```

Or manually:

```bash
node api-server.js 8000
```

Then open: **http://localhost:8000**

---

## ✅ What Should Work

When you open the designer, you should be able to:

1. **See the jacket preview** - SVG jacket displays in center
2. **Click on "Main Colors"** - Shows 6 jacket parts (Body, Sleeves, Rib 1, Rib 2, Pockets, Buttons)
3. **Click on "Body"** - Shows 34 color circles to choose from
4. **Select any color** - Jacket body changes to that color instantly
5. **Switch views** - Front View, Back View, Left View, Right View, Inner View tabs work
6. **Customize all parts** - Each part has access to all 34 colors

### All 34 Available Colors

Red shades, grays, greens, blues, black, white, cream, gold, pinks, purples, orange, yellows - see [SOLUTION.md](SOLUTION.md) for complete hex code list.

---

## ❌ What WON'T Work (Expected)

These features require a full backend database:
- Saving designs permanently
- Loading previous designs
- User accounts/login
- Uploading custom images

---

## 🐛 Troubleshooting

### Issue: "node: command not found"
**Fix**: Install Node.js from https://nodejs.org/

### Issue: No colors appear when clicking jacket parts
**Check**:
1. Are you using `node api-server.js` (not Python/PHP server)?
2. Is the terminal showing "Config loaded: 34 colors"?
3. Open browser console (F12) - any red errors?

**Fix**: Make sure you're running the mock API server, not a simple HTTP server.

### Issue: Page keeps loading forever
**Fix**: You need the mock API server. Simple HTTP servers don't work.
```bash
# WRONG - won't work
python3 -m http.server 8000

# RIGHT - will work
node api-server.js 8000
```

### Issue: "Address already in use"
**Fix**: Port 8000 is busy. Use a different port:
```bash
node api-server.js 8080
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| **api-server.js** | Mock API server (required to run the app) |
| **config.json** | Color configuration (34 hex codes) |
| **index.html** | Main application entry point |
| **main.bundle.js** | Angular application code |
| **SOLUTION.md** | Detailed technical explanation |
| **start.sh** | Convenience startup script |

---

## 📖 Documentation

- **START-HERE.md** (this file) - Quick start guide
- **QUICKSTART.md** - Detailed startup options
- **README.md** - Complete project documentation
- **SOLUTION.md** - Technical deep-dive on the color issue
- **UPDATES.md** - Version history and changelog
- **PROJECT-SUMMARY.md** - Scraping process summary

---

## 🎯 Success Checklist

After starting the server, verify these work:

- [ ] Page loads completely (no infinite loading spinner)
- [ ] Jacket SVG displays in the center
- [ ] "Main Colors" tab shows 6 jacket parts
- [ ] Clicking "Body" shows 34 colored circles
- [ ] Clicking a color changes the jacket body color
- [ ] View tabs (Front, Back, Left, Right, Inner) switch properly
- [ ] All 6 jacket parts can be customized

**If all checked: ✅ You're good to go!**

---

## ⚙️ Technical Summary

**Problem**: Angular app needs backend API to fetch colors
**Solution**: Node.js mock API server that reads from config.json
**Result**: Fully functional local jacket designer

The app makes requests like:
```
GET http://localhost:8000/api.php?api=getColors
```

The mock server responds with:
```json
["#DC0000", "#A70000", "#740000", ...]
```

Simple HTTP servers can't do this. That's why you need `api-server.js`.

---

**Need help?** See [SOLUTION.md](SOLUTION.md) for complete troubleshooting guide.

**Last Updated**: December 31, 2025
