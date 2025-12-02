import Link from 'next/link';

interface CTAButtonProps {
  text: string;
  href: string;
  variant?: 'primary' | 'accent' | 'outline';
  size?: 'default' | 'lg';
  isPhone?: boolean;
  className?: string;
}

export function CTAButton({
  text,
  href,
  variant = 'primary',
  size = 'default',
  isPhone = false,
  className = ''
}: CTAButtonProps) {
  const classes = `btn btn-${variant} ${size === 'lg' ? 'btn-lg' : ''} ${className}`;

  if (isPhone) {
    return (
      <a href={`tel:${href.replace(/[^0-9]/g, '')}`} className={classes}>
        &#128222; {text}
      </a>
    );
  }

  if (href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={classes}>
        {text}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {text}
    </Link>
  );
}
