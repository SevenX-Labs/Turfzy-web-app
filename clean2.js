const fs = require('fs');
const dataFile = 'app/(public)/policies/policyData.ts';
let content = fs.readFileSync(dataFile, 'utf8');

function cleanPolicy(key, startMarker) {
  const keyIndex = content.indexOf(`"${key}": "`);
  if (keyIndex === -1) return;
  const startQuoteIndex = keyIndex + `"${key}": "`.length;
  
  // Find the end of the string (we look for the next key, or end of file)
  // Actually, let's just use string replace. We want to remove everything from startQuoteIndex up to the startMarker.
  
  const markerIndex = content.indexOf(startMarker, startQuoteIndex);
  if (markerIndex !== -1 && markerIndex - startQuoteIndex < 4000) {
    const toRemove = content.substring(startQuoteIndex, markerIndex);
    content = content.substring(0, startQuoteIndex) + content.substring(markerIndex);
  }
}

cleanPolicy("privacy-policy", "1. Introduction\\nThis Privacy Policy describes");
cleanPolicy("terms-and-conditions", "1. Introduction\\nWelcome to Turfzy.");
cleanPolicy("cancellation-and-refund", "1. Introduction\\nThis Cancellation and Refund Policy");
cleanPolicy("community-guidelines", "1. Community Rules");
cleanPolicy("payments-policy", "1. Accepted Payment Methods");

fs.writeFileSync(dataFile, content);
console.log('Cleaned policyData.ts again');
