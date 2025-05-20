import React from 'react';

interface ColorSwatchProps {
  color: string;
  name: string;
  hex?: string;
  className?: string;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  color,
  name,
  hex,
  className = '',
}) => {
  return (
    <div className={`flex flex-col ${className}`}>
      <div
        className="h-16 w-16 rounded-lg mb-2 shadow-sm border border-border"
        style={{ backgroundColor: color }}
      />
      <p className="mb-0.5">{name}</p>
      {hex && <p className="text-muted-foreground">{hex}</p>}
    </div>
  );
};