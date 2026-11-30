import { useEffect, useState } from 'react';

// Pictures for fact cards, found by scripts/find-card-images.mjs: one JSON file per category,
// { factId: { u: image url, p: source page, a: author, l: license } }. Loaded once per category.
const loaded = new Map();

function load(cat) {
  if (!loaded.has(cat)) {
    loaded.set(
      cat,
      fetch(`${import.meta.env.BASE_URL}card-images/${cat}.json`)
        .then((res) => (res.ok ? res.json() : {}))
        .catch(() => ({})),
    );
  }
  return loaded.get(cat);
}

/** The picture for a fact, or null while loading or when it has none. */
export function useCardImage(fact) {
  const [images, setImages] = useState(null);
  useEffect(() => {
    let live = true;
    load(fact.cat).then((data) => live && setImages(data));
    return () => {
      live = false;
    };
  }, [fact.cat]);
  return images?.[fact.id] ?? null;
}
