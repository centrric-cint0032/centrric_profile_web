import type { ReactNode, CSSProperties } from 'react';
import { clsx, type ClassValue } from 'clsx';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: ClassValue;
  containerClassName?: ClassValue;
  bgSecondary?: boolean;
  style?: CSSProperties;
}

export function Section({ children, id, className, containerClassName, bgSecondary, style }: SectionProps) {
  return (
    <section 
      id={id} 
      className={clsx(
        'py-16 md:py-24', 
        bgSecondary && 'bg-brand-bg-sec',
        className
      )}
      style={style}
    >
      <div className={clsx('mx-auto max-w-7xl px-4 sm:px-6 lg:px-8', containerClassName)}>
        {children}
      </div>
    </section>
  );
}
