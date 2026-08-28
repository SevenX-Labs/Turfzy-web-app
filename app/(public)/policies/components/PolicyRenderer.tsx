import React from 'react';

export default function PolicyRenderer({ content }: { content: string }) {
  // Split the content by double newlines to get paragraphs/blocks
  const blocks = content.split(/\n\s*\n/);

  return (
    <div className="text-white/80 space-y-6 text-sm md:text-base leading-relaxed font-sans pb-20">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // Check if the block is a heading (e.g., "1. Introduction", "A. Customer Cancellation")
        if (/^(\d+\.|[A-Z]\.)\s+[A-Z]/.test(trimmed)) {
          return (
            <h2 key={index} className="text-xl md:text-2xl font-bold text-white mt-10 mb-4 font-clash">
              {trimmed}
            </h2>
          );
        }

        // Check if the block contains bullet points (●)
        if (trimmed.includes('●')) {
          const parts = trimmed.split('●').map(p => p.trim()).filter(Boolean);
          // If the block started with some text before the first bullet, it will be the first part
          const hasIntro = !trimmed.startsWith('●');
          
          return (
            <div key={index} className="space-y-3">
              {hasIntro && parts.length > 0 && (
                <p className="mb-3">{parts.shift()}</p>
              )}
              <ul className="list-disc pl-6 space-y-2 text-white/70">
                {parts.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          );
        }

        // Default paragraph
        return (
          <p key={index} className="text-white/70">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}
