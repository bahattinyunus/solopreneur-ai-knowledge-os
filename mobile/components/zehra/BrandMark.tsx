import { SvgXml } from "react-native-svg";

// The two wings and the star of the site's mark, without its tile.
const WING =
  '<path d="M31 53C27 41 13 37 7 23c1 13 12 21 24 30Z"/><path d="M31.4 48C31 37 20 30 25 14c-9 11-3 24 6.4 34Z"/><path d="M29.5 55.5C21 50 13 50 7 41c1 11 12 15 22.5 14.5Z"/>';
const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="#e9bd68">${WING}</g><g fill="#74c9be" transform="matrix(-1 0 0 1 64 0)">${WING}</g><path d="M32 4.5l1.5 5.4 3.6-2.5-2.5 3.6 5.4 1.5-5.4 1.5 2.5 3.6-3.6-2.5L32 20.5l-1.5-5.4-3.6 2.5 2.5-3.6-5.4-1.5 5.4-1.5-2.5-3.6 3.6 2.5Z" fill="#f1ebde"/><path d="M9 58.5c9-2.5 17-2 23 1.5 6-3.5 14-4 23-1.5" fill="none" stroke="#74c9be" stroke-width="1.8" stroke-linecap="round"/></svg>`;

export function BrandMark({ size = 28 }: { size?: number }) {
  return <SvgXml xml={MARK} width={size} height={size} accessible={false} />;
}
