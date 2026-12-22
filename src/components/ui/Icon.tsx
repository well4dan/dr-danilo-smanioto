import React from 'react';

interface IconProps {
  name: string;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`/img/icons.svg#i-${name}`} />
    </svg>
  );
}
