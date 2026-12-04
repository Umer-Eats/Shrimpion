import { useState } from 'react';
import { useCardImages } from '../game/cardImages.js';

export default function CardPicture({ fact }) {
  const { picture, reference, loading } = useCardImages(fact);
  const [failed, setFailed] = useState(null);
  if (loading) return null;

  const showReference = !picture || failed === picture.u;
  const image = showReference ? reference : picture;

  return (
    <figure className="fact-img">
      <img
        key={image.u}
        src={image.u}
        alt={image.d}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={showReference ? undefined : () => setFailed(image.u)}
      />
      <figcaption>
        <span className="fact-img-what" title={image.d}>{image.k === 'flag' ? 'Flag · ' : image.k === 'diagram' ? 'Diagram · ' : image.k === 'illustration' ? 'Illustration · ' : (showReference || image.c) ? 'Context image · ' : ''}{image.d}</span>
        <span className="fact-img-credit" title={`${image.a}${image.l ? ` · ${image.l}` : ''}`}>
          {image.r || 'Credit'}: {image.a} ·{' '}
          <a href={image.p} target="_blank" rel="noreferrer">Image source</a>
        </span>
      </figcaption>
    </figure>
  );
}
