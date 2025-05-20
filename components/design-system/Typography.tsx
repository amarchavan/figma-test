import React from 'react';

export const TypographyShowcase: React.FC = () => {
  return (
    <div className="space-y-4">
      <div>
        <h1>Heading 1</h1>
        <p className="text-muted-foreground">Font size: var(--text-2xl)</p>
      </div>
      
      <div>
        <h2>Heading 2</h2>
        <p className="text-muted-foreground">Font size: var(--text-xl)</p>
      </div>
      
      <div>
        <h3>Heading 3</h3>
        <p className="text-muted-foreground">Font size: var(--text-lg)</p>
      </div>
      
      <div>
        <h4>Heading 4</h4>
        <p className="text-muted-foreground">Font size: var(--text-base)</p>
      </div>
      
      <div>
        <p>Paragraph text</p>
        <p className="text-muted-foreground">Font size: var(--text-base)</p>
      </div>
      
      <div>
        <p className="text-sm">Small text</p>
        <p className="text-muted-foreground">Font size: var(--text-sm)</p>
      </div>
    </div>
  );
};