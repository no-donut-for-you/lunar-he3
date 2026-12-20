/**
 * Client side of the data version (atlas/build/dataVersion.ts): the page passes it in, and every manifest, grid and
 * image URL the atlas builds carries it as `?v=`, so a returning visitor never reads old grids after a data release.
 */
let version = '';

export function setDataVersion(v: string | undefined) { version = v ?? ''; }
export const dataUrl = (url: string) => (version ? `${url}?v=${version}` : url);
