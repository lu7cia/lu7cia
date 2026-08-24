/* Inlines the site into one self-contained page for hosting anywhere
   that wants a single file. Usage: node build.js  ->  dist/index.html */
const fs = require('fs'), path = require('path');

const root = __dirname;
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

const FONTS = 'https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap';

const body = read('index.html')
  .replace(/^[\s\S]*?<body>/, '')
  .replace(/<\/body>[\s\S]*$/, '')
  .replace(/\s*<script src="assets\/\w+\.js"><\/script>/g, '');

const page = [
  '<title>The Label Reader</title>',
  `<link rel="preconnect" href="https://fonts.googleapis.com">`,
  `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`,
  `<link rel="stylesheet" href="${FONTS}">`,
  '<style>\n' + read('assets/styles.css') + '\n</style>',
  body.trim(),
  '<script>\n' + read('assets/data.js') + '\n</script>',
  '<script>\n' + read('assets/products.js') + '\n</script>',
  '<script>\n' + read('assets/app.js') + '\n</script>'
].join('\n');

fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/index.html'), page);
console.log('dist/index.html — ' + (page.length / 1024).toFixed(1) + ' KB');
