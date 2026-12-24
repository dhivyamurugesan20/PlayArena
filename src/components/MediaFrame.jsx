import { useState } from 'react';
import { Trophy } from 'lucide-react';

export default function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#123D2A] to-[#1A563C] px-4 text-center text-white ${aspectClass} ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Sports venue'}
      >
        <Trophy className="mb-2 h-7 w-7 text-[#FF8A36]" />
        <span className="font-display text-sm font-semibold tracking-wide text-white/90">
          {fallbackTitle || alt || 'PlayArena Venue'}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFF3ED] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 ${imgClassName}`}
      />
    </div>
  );
}
