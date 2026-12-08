/**
 * Placeholder photography: free Unsplash images, each verified to load.
 * TODO(client): replace with Trysports' own event photos. Keep `alt`.
 */
export const unsplash = (id, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`

export const HERO = {
  src: unsplash('1461896836934-ffe607ba8211', 2000),
  alt: 'A sprinter crouched in the starting blocks on a red running track',
}

export const ABOUT = {
  src: unsplash('1526232761682-d26e03ac148e', 1400),
  alt: 'A coach speaking to a huddle of young footballers on a pitch',
}
