import React, { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className,
  loading = 'lazy'
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={className}
        role="img"
        aria-label={alt}
        style={{
          background:
            'linear-gradient(135deg, #142B35 0%, #253D32 55%, #762D36 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          color: '#D5BFA0',
          fontSize: '0.75rem',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          textAlign: 'center'
        }}
      >
        Tratterie Holandesa
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
    />
  );
};
