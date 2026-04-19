const fs = require('fs');
const filePath = 'src/constants/index.js';
let content = fs.readFileSync(filePath, 'utf8');

// Replace standard link fields with "#"
content = content.replace(/(source_code_link:\s*)["']https?:\/\/[^"']+["']/g, '$1"#"');
content = content.replace(/(live_project_link:\s*)["']https?:\/\/[^"']+["']/g, '$1"#"');
content = content.replace(/(credential:\s*)["']https?:\/\/[^"']+["']/g, '$1"#"');

fs.writeFileSync(filePath, content);
