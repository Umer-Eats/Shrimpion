// Explicit generator-source signatures encountered during image research.
// A normal diagram rendered by its original publisher is not an AI image.
export function isGeneratedImageSource(picture) {
  return /clipfly\.ai\/ai-image-generator|\/generated-images\/library-|generated-with-gpt-image|chatgpt[_% -]*(?:20)?image|midjourney|stable[-_]diffusion/i
    .test(`${picture.u || ''} ${picture.p || ''}`);
}
