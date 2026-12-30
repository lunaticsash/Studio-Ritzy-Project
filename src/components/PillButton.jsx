import { Link } from 'react-router-dom';
import { ThinArrowRight } from './Icons';

const VARIANT_CLASSES = {
  pastel: 'bg-ritzy-blue border-[1.75px] border-ritzy-burgundy text-ritzy-burgundy',
  outline: 'bg-ritzy-cream border-[1.75px] border-ritzy-burgundy text-ritzy-burgundy',
  solid: 'bg-ritzy-burgundy border-[1.75px] border-ritzy-burgundy text-white',
  white: 'bg-white border-[1.75px] border-ritzy-burgundy text-ritzy-burgundy',
  blush: 'bg-ritzy-lume border-[1.75px] border-ritzy-burgundy text-ritzy-burgundy',
  shop: 'bg-ritzy-shop border-[1.75px] border-ritzy-burgundy text-ritzy-burgundy',
  maisonBlue: 'bg-ritzy-blue border-[1.5px] border-ritzy-blue text-ritzy-burgundy',
};

export function PillButton({
  children,
  variant = 'outline',
  to,
  href,
  arrow = false,
  className = '',
  size = 'md',
}) {
  const sizeClass =
    size === 'sm'
      ? 'px-6 py-2 text-[0.98rem] sm:text-[1.08rem]'
      : size === 'lg'
        ? 'px-9 py-2.5 text-[1.15rem] sm:text-[1.35rem]'
        : 'px-8 py-2.5 text-[1.05rem] sm:text-[1.22rem]';

  const arrowColor = variant === 'solid' ? '#FFFFFF' : '#AC2B55';

  const classes = `ritzy-pill inline-flex items-center justify-center gap-2 rounded-full font-sans font-normal text-center max-w-full leading-tight sm:leading-none sm:whitespace-nowrap ${sizeClass} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.outline} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {arrow && <ThinArrowRight className="w-[18px] h-[12px] shrink-0" color={arrowColor} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('mailto:') ? undefined : '_blank'}
        rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return <span className={classes}>{content}</span>;
}
