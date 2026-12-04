import { useEffect, useState } from 'react';
import referenceImages from './cardImageReferences.json';

// Subject pictures are curated by scripts/fill-card-images.mjs and loaded once per category.
const loaded = new Map();

function load(cat) {
  if (!loaded.has(cat)) {
    loaded.set(
      cat,
      fetch(`${import.meta.env.BASE_URL}card-images/subjects-${cat}.json`)
        .then((res) => (res.ok ? res.json() : {}))
        .catch(() => ({})),
    );
  }
  return loaded.get(cat);
}

const referenceTypes = [
  [/\b(?:earthquake|seismic)\b/i, 'seismic'],
  [/\b(?:exoplanet|planet|astrophysics|astronomy|spacecraft|moon)\b/i, 'space'],
  [/\b(?:baseball|ballpark)\b/i, 'baseball'],
  [/\b(?:soccer|football|fixture)\b/i, 'football'],
  [/\b(?:periodic table|chemical element)\b/i, 'chemistry'],
];

export function useCardImages({ cat, id, topic, q }) {
  const [selection, setSelection] = useState(null);
  useEffect(() => {
    let live = true;
    load(cat).then((images) => {
      if (live) setSelection({ cat, images });
    });
    return () => {
      live = false;
    };
  }, [cat]);

  const type = referenceTypes.find(([pattern]) => pattern.test(`${topic} ${q}`))?.[1];
  const reference = referenceImages[type] ?? referenceImages[cat];
  const catalog = selection?.cat === cat ? selection.images : null;
  const image = catalog?.pictures?.[catalog.cards?.[id]];
  const picture = image ? {
    ...image,
    u: image.u.startsWith('card-images/') ? `${import.meta.env.BASE_URL}${image.u}` : image.u,
    p: image.p.startsWith('card-images/') ? `${import.meta.env.BASE_URL}${image.p}` : image.p,
  } : undefined;
  return {
    picture,
    reference: { ...reference, u: `${import.meta.env.BASE_URL}card-images/reference/${reference.u}` },
    loading: selection?.cat !== cat,
  };
}
