import React from 'react';

function decodeHtml(html: string) {
  return html
    .replace(/&amp;/g, '&')
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"')
    .replace(/&rsquo;/g, "'")
    .replace(/&ndash;/g, '-')
    .replace(/&mdash;/g, '—')
    .replace(/&nbsp;/g, ' ');
}

type ParsedBlock = 
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] };

export default function PolicyRenderer({ content }: { content: string }) {
  const lines = content.split('\n');
  const parsedBlocks: ParsedBlock[] = [];
  
  let currentParagraph = '';
  let currentList: string[] = [];

  const flushParagraph = () => {
    if (currentParagraph) {
      parsedBlocks.push({ type: 'p', text: currentParagraph });
      currentParagraph = '';
    }
  };

  const flushList = () => {
    if (currentList.length > 0) {
      parsedBlocks.push({ type: 'ul', items: currentList });
      currentList = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const decodedLine = decodeHtml(line);

    // Is it a major heading? (e.g. "1. Introduction" or "A. Customer Cancellation")
    // Limit length to avoid treating long sentences as headings
    if (/^(\d+\.|[A-Z]\.)\s+[A-Z]/.test(decodedLine) && decodedLine.length < 100) {
      flushParagraph();
      flushList();
      parsedBlocks.push({ type: 'h2', text: decodedLine });
      continue;
    }

    // Is it a bullet point?
    if (decodedLine.startsWith('●')) {
      flushParagraph();
      const parts = decodedLine.split('●').map(p => p.trim()).filter(Boolean);
      currentList.push(...parts);
      continue;
    }
    
    // If it has bullets inline
    if (decodedLine.includes('●')) {
      flushParagraph();
      flushList();
      const parts = decodedLine.split('●').map(p => p.trim()).filter(Boolean);
      if (!decodedLine.startsWith('●')) {
        parsedBlocks.push({ type: 'p', text: parts.shift()! });
      }
      if (parts.length > 0) {
        parsedBlocks.push({ type: 'ul', items: parts });
      }
      continue;
    }

    // Otherwise, append to current paragraph
    flushList();
    if (currentParagraph) {
      currentParagraph += ' ' + decodedLine;
    } else {
      currentParagraph = decodedLine;
    }
  }

  flushParagraph();
  flushList();

  return (
    <div className="text-white/80 space-y-6 text-[15px] leading-relaxed font-sans pb-20">
      {parsedBlocks.map((block, index) => {
        if (block.type === 'h2') {
          return (
            <h2 key={index} className="text-xl md:text-2xl font-bold text-white mt-12 mb-4 font-clash tracking-wide border-b border-white/10 pb-2 inline-block w-full">
              {block.text}
            </h2>
          );
        }
        
        if (block.type === 'ul') {
          return (
            <ul key={index} className="list-none space-y-3 text-white/70">
              {block.items.map((item, i) => (
                <li key={i} className="pl-6 relative">
                  <span className="absolute left-0 top-[8px] w-2 h-2 rounded-full bg-lime-500/50"></span>
                  {item}
                </li>
              ))}
            </ul>
          );
        }
        
        // Render paragraph with potential bold prefix
        const parts = block.text.split(/(^[A-Za-z\s&/-]+:)/);
        if (parts.length > 1 && parts[0] === "") {
          return (
            <p key={index} className="text-white/70 leading-[1.8]">
              <strong className="text-white font-semibold block sm:inline mr-2">{parts[1]}</strong>
              {parts.slice(2).join('')}
            </p>
          );
        }

        return (
          <p key={index} className="text-white/70 leading-[1.8]">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
