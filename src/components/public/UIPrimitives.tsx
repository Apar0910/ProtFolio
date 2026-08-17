import React from 'react';

/**
 * Reusable Container Primitive for Public layouts.
 * Establishes consistent horizontal margins, padding, and max-widths.
 */
interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  clean?: boolean;
}

export function Container({ children, className = '', clean = false, ...props }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${!clean ? 'py-12 md:py-16' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Reusable Badge / Tech Label primitive.
 */
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'alert';
}

export function Badge({ children, variant = 'outline', className = '', ...props }: BadgeProps) {
  const baseStyles = 'inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-mono tracking-wider uppercase';
  
  const variants = {
    primary: 'border-primary/30 bg-primary/5 text-primary',
    secondary: 'border-secondary/30 bg-secondary/5 text-secondary',
    outline: 'border-border bg-surface/50 text-muted-foreground',
    alert: 'border-destructive/30 bg-destructive/5 text-destructive',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
}

/**
 * Cyber-Industrial Button component supporting standard variants.
 */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'tech' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ children, variant = 'tech', size = 'md', className = '', ...props }: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-mono text-[11px] font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none select-none';

  const sizes = {
    sm: 'px-3 py-1.5 text-[10px]',
    md: 'px-5 py-2.5',
    lg: 'px-8 py-3.5 text-xs',
  };

  const variants = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_15px_rgba(2,132,199,0.3)] dark:hover:shadow-[0_0_15px_rgba(0,242,254,0.4)]',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:shadow-[0_0_15px_rgba(234,88,12,0.3)] dark:hover:shadow-[0_0_15px_rgba(255,107,0,0.4)]',
    tech: 'border border-border bg-surface text-foreground hover:border-primary/50 hover:bg-surface-hover hover:text-primary relative before:absolute before:top-0 before:left-0 before:w-1 before:h-1 before:bg-primary',
    ghost: 'text-muted-foreground hover:text-foreground hover:bg-surface/30',
  };

  return (
    <button className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

/**
 * Reusable Section Heading primitive with custom telemetry layout accents.
 */
interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  tag?: string;
  title: string;
  description?: string;
}

export function SectionHeading({ tag, title, description, className = '', ...props }: SectionHeadingProps) {
  return (
    <div className={`space-y-2 font-sans ${className}`} {...props}>
      {tag && (
        <div className="flex items-center gap-2">
          <span className="h-[1px] w-4 bg-primary/40"></span>
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-primary/80">
            {tag}
          </span>
        </div>
      )}
      <h2 className="text-xl md:text-2xl font-bold tracking-tight text-foreground uppercase font-sans">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-xs md:text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * Reusable Divider primitive with tech indicators (crosshairs/dots).
 */
export function Divider({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-between ${className}`}>
      <span className="h-[1px] flex-1 bg-border/40"></span>
      <span className="mx-4 flex gap-1 items-center justify-center">
        <span className="h-1 w-1 rounded-full bg-primary/50"></span>
        <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
        <span className="h-1 w-1 rounded-full bg-primary/50"></span>
      </span>
      <span className="h-[1px] flex-1 bg-border/40"></span>
    </div>
  );
}
