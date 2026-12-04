/**
 * Vite expands this registry into static image imports for astro:assets.
 * App icons may be missing while artwork is pending. Screenshots listed in an
 * app's facts must exist so a typo can't silently leave a broken gallery.
 */
const pngs = import.meta.glob<ImageMetadata>('../../assets/*.png', { eager: true, import: 'default' });

export function appIcon(file: string): ImageMetadata | undefined {
  return pngs[`../../assets/${file}`];
}

export function shotImage(file: string): ImageMetadata {
  const image = pngs[`../../assets/${file}.png`];
  if (!image) throw new Error(`Unknown screenshot "${file}" — check assets/ and src/lib/site.ts`);
  return image;
}
