const fs = require('fs');

const dataFile = 'app/(public)/policies/policyData.ts';
let content = fs.readFileSync(dataFile, 'utf8');

// Parse the file (it's exporting a JS object, but we can just use regex on the raw string, 
// or better yet, since it's a TS file we can just regex the specific texts)

// 1. Privacy Policy
content = content.replace(
  /SEVENX LABS PRIVATE LIMITED\\n\\nTurfzy\\n\\nPRIVACY POLICY\\nEffective Date: July 15, 2026\\nLast Updated: July 15, 2026\\n\\nThis Privacy Policy governs the Turfzy mobile application, website, and associated services operated by\\nSevenX Labs Private Limited\.\\n\\n\\nTable of Contents[\\s\\S]*?20\. Grievance Officer \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. \. 7\\n\\n\\n/,
  ''
);

// 2. Terms and conditions
content = content.replace(
  /TURFZY\\nTerms and Conditions\\nEffective Date: July 15, 2026\\nLast Updated: July 15, 2026\\nOperated by: SevenX Labs Private Limited\\nGoverning Law: India \| Jurisdiction: Mumbai, Maharashtra\\n\\nTable of Contents[\\s\\S]*?35\. Entire Agreement\\n\\n/,
  ''
);

// 3. Cancellation and refund
content = content.replace(
  /Effective Date: July 15, 2026\\nLast Updated: July 15, 2026\\n\\n/,
  ''
);

fs.writeFileSync(dataFile, content);
console.log('Cleaned policyData.ts');
