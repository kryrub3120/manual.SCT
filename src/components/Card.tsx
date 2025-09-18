import { type ReactNode } from 'react';
import { CARD_STYLES, combineStyles } from '../styles/style-guide';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  variant?: 'base' | 'hover';
}

export const Card = ({
  title,
  subtitle,
  children,
  className = '',
  variant = 'base'
}: CardProps) => {
  const cardClass = combineStyles(
    CARD_STYLES.base,
    CARD_STYLES.padding,
    variant === 'hover' ? CARD_STYLES.hover : '',
    className
  );

  return (
    <div className={cardClass}>
      {(title || subtitle) && (
        <div className={CARD_STYLES.header}>
          {title && (
            <h3 className="text-lg font-semibold text-dark-primary">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-dark-tertiary mt-1">
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div>
        {children}
      </div>
    </div>
  );
};
