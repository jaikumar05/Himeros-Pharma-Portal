const fs = require('fs');
const pkgPath = './package.json';
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

const toDelete = ['@replit/vite-plugin-cartographer', '@replit/vite-plugin-dev-banner', '@replit/vite-plugin-runtime-error-modal', '@workspace/api-client-react'];

for (const depType of ['dependencies', 'devDependencies']) {
  if (pkg[depType]) {
    for (const [key, value] of Object.entries(pkg[depType])) {
      if (toDelete.includes(key) || value.startsWith('workspace:')) {
        delete pkg[depType][key];
      } else if (value === 'catalog:') {
        pkg[depType][key] = 'latest';
      }
    }
  }
}

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
console.log("package.json fixed!");
