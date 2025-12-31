#!/bin/bash

echo "Verifying Senior Jackets Designer local copy..."
echo "================================================"
echo ""

# Check main files
echo "Checking main files..."
files=(
    "index.html"
    "inline.bundle.js"
    "polyfills.bundle.js"
    "styles.bundle.js"
    "vendor.bundle.js"
    "main.bundle.js"
)

missing=0
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "✓ $file"
    else
        echo "✗ $file (MISSING)"
        ((missing++))
    fi
done

echo ""
echo "Checking CSS files..."
css_files=(
    "assets/css/bootstrap.min.css"
    "assets/css/style.css"
    "assets/css/responsive.css"
    "assets/css/main.css"
    "assets/css/font-awesome.min.css"
)

for file in "${css_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✓ $file"
    else
        echo "✗ $file (MISSING)"
        ((missing++))
    fi
done

echo ""
echo "Checking font directories..."
if [ -d "assets/fonts" ]; then
    font_count=$(find assets/fonts -name "*.woff" | wc -l)
    echo "✓ assets/fonts/ (${font_count} .woff files)"
else
    echo "✗ assets/fonts/ (MISSING)"
    ((missing++))
fi

if [ -d "assets/fonts-abic" ]; then
    arabic_count=$(find assets/fonts-abic -name "*.woff" | wc -l)
    echo "✓ assets/fonts-abic/ (${arabic_count} .woff files)"
else
    echo "✗ assets/fonts-abic/ (MISSING)"
    ((missing++))
fi

if [ -d "assets/fonts-fa" ]; then
    fa_count=$(find assets/fonts-fa -name "*.woff*" | wc -l)
    echo "✓ assets/fonts-fa/ (${fa_count} Font Awesome files)"
else
    echo "✗ assets/fonts-fa/ (MISSING)"
    ((missing++))
fi

echo ""
echo "Checking images..."
if [ -f "assets/images/favicon.ico" ]; then
    echo "✓ assets/images/favicon.ico"
else
    echo "✗ assets/images/favicon.ico (MISSING)"
    ((missing++))
fi

if [ -f "assets/images/footer_logo.png" ]; then
    echo "✓ assets/images/footer_logo.png"
else
    echo "✗ assets/images/footer_logo.png (MISSING)"
    ((missing++))
fi

echo ""
echo "Checking view thumbnails..."
view_images=(
    "assets/imgs/basic.jpeg"
    "assets/imgs/front.png"
    "assets/imgs/back.png"
    "assets/imgs/left.png"
    "assets/imgs/right.png"
    "assets/imgs/inner.png"
)

for file in "${view_images[@]}"; do
    if [ -f "$file" ]; then
        echo "✓ $file"
    else
        echo "✗ $file (MISSING)"
        ((missing++))
    fi
done

echo ""
echo "================================================"
if [ $missing -eq 0 ]; then
    echo "✓ All files present! Ready to run."
    echo ""
    echo "To start the application, run:"
    echo "  python3 -m http.server 8000"
    echo ""
    echo "Then open: http://localhost:8000"
else
    echo "✗ $missing file(s) missing. Please check the setup."
fi
echo "================================================"
