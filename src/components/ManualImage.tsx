import { useMemo, useState } from 'react';
import { getManualImage, transparentPixel } from '../utils/image';

type ManualImageProps = {
  name: string; // filename e.g. "registration_1.png"
  alt: string;
  className?: string;
  caption?: string;
};

export const ManualImage = ({ name, alt, className, caption }: ManualImageProps) => {
  const initial = useMemo(() => getManualImage(name), [name]);
  const [src, setSrc] = useState<string>(initial);

  return (
    <figure className={caption ? 'space-y-2' : undefined}>
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        onError={() => setSrc(transparentPixel)}
      />
      {caption && (
        <figcaption className="text-xs text-dark-tertiary">{caption}</figcaption>
      )}
    </figure>
  );
};
