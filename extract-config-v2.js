// Alternative Configuration Extraction Script
// Copy and paste this into the browser console at http://designer.seniorjackets.com/

(function extractConfig() {
  console.log('🔍 Starting configuration extraction...');

  // Method 1: Try to get from window object
  function tryWindowConfig() {
    console.log('Method 1: Checking window object...');
    if (window.config) {
      return window.config;
    }
    if (window.JACKET_CONFIG) {
      return window.JACKET_CONFIG;
    }
    return null;
  }

  // Method 2: Try Angular component
  function tryAngularComponent() {
    console.log('Method 2: Checking Angular component...');
    try {
      const appRoot = document.querySelector('app-root');
      if (!appRoot) return null;

      // Try different ways to access Angular component
      if (typeof ng !== 'undefined' && ng.probe) {
        const component = ng.probe(appRoot);
        if (component && component.componentInstance) {
          return component.componentInstance.config;
        }
      }

      // Try accessing Angular debug node
      if (appRoot['__ngContext__']) {
        return appRoot['__ngContext__'].config;
      }
    } catch (e) {
      console.log('Angular method failed:', e.message);
    }
    return null;
  }

  // Method 3: Search in all Angular components
  function tryAllAngularComponents() {
    console.log('Method 3: Searching all Angular components...');
    try {
      const allElements = document.querySelectorAll('*');
      for (let el of allElements) {
        if (typeof ng !== 'undefined' && ng.probe) {
          try {
            const comp = ng.probe(el);
            if (comp && comp.componentInstance && comp.componentInstance.config) {
              return comp.componentInstance.config;
            }
          } catch (e) {}
        }
      }
    } catch (e) {
      console.log('Component search failed:', e.message);
    }
    return null;
  }

  // Method 4: Try to extract from local storage
  function tryLocalStorage() {
    console.log('Method 4: Checking localStorage...');
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const value = localStorage.getItem(key);
        try {
          const parsed = JSON.parse(value);
          if (parsed && (parsed.customisationDefaults || parsed.colorOptions)) {
            return parsed;
          }
        } catch (e) {}
      }
    } catch (e) {
      console.log('localStorage method failed:', e.message);
    }
    return null;
  }

  // Method 5: Wait and retry with Angular
  function waitForAngular() {
    console.log('Method 5: Waiting for Angular to initialize...');
    return new Promise((resolve) => {
      let attempts = 0;
      const maxAttempts = 20;

      const checkInterval = setInterval(() => {
        attempts++;
        console.log(`Attempt ${attempts}/${maxAttempts}...`);

        const appRoot = document.querySelector('app-root');
        if (appRoot && typeof ng !== 'undefined') {
          try {
            const comp = ng.probe(appRoot);
            if (comp && comp.componentInstance && comp.componentInstance.config) {
              clearInterval(checkInterval);
              resolve(comp.componentInstance.config);
              return;
            }
          } catch (e) {}
        }

        if (attempts >= maxAttempts) {
          clearInterval(checkInterval);
          resolve(null);
        }
      }, 500); // Check every 500ms
    });
  }

  // Try all methods
  async function extract() {
    let config = null;

    config = tryWindowConfig();
    if (config) {
      console.log('✅ Found config in window object!');
      downloadConfig(config);
      return;
    }

    config = tryAngularComponent();
    if (config) {
      console.log('✅ Found config in Angular component!');
      downloadConfig(config);
      return;
    }

    config = tryAllAngularComponents();
    if (config) {
      console.log('✅ Found config in component search!');
      downloadConfig(config);
      return;
    }

    config = tryLocalStorage();
    if (config) {
      console.log('✅ Found config in localStorage!');
      downloadConfig(config);
      return;
    }

    console.log('⏳ Waiting for Angular to initialize...');
    config = await waitForAngular();
    if (config) {
      console.log('✅ Found config after waiting!');
      downloadConfig(config);
      return;
    }

    console.error('❌ Could not extract configuration');
    console.log('');
    console.log('Manual extraction required:');
    console.log('1. Click on different parts of the jacket designer');
    console.log('2. Open the Network tab');
    console.log('3. Look for XHR/Fetch requests');
    console.log('4. Check for JSON responses with color data');
    console.log('');
    console.log('Or try this manual approach:');
    console.log('1. Click on "Body" or any jacket part');
    console.log('2. Right-click on a color circle');
    console.log('3. Click "Inspect Element"');
    console.log('4. Look for the parent component data');
  }

  function downloadConfig(config) {
    console.log('📥 Downloading configuration...');
    console.log('Config object:', config);

    const dataStr = JSON.stringify(config, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'seniorjackets-config.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    console.log('✅ Configuration downloaded as seniorjackets-config.json');
    console.log('');
    console.log('Preview of configuration:');
    console.log(dataStr.substring(0, 500) + '...');
  }

  // Start extraction
  extract();
})();
