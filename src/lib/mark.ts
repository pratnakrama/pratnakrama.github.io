/**
 * The mark 古 of প্রত্নকোষ (pratna.directory), the sister site, as plain geometry: the same strokes as its
 * src/components/brand/marks.ts. Two stacked squares of side 48: the cross fills the top one and the box is
 * the bottom one. Drawn as butt-ended strokes in currentColor, so it takes the accent from its context.
 */
export const MARK_SIDE = 48;
const LEFT = 26;
const RIGHT = LEFT + MARK_SIDE;
const TOP = 2;
const MIDDLE = TOP + MARK_SIDE;
const BOTTOM = MIDDLE + MARK_SIDE;
const CENTRE_X = LEFT + MARK_SIDE / 2;
const CROSSBAR_Y = TOP + MARK_SIDE / 2;

/** "small" is heavier, so the mark survives at 16–18 px; "display" is for large sizes. */
export type MarkWeight = 'display' | 'small';
export const MARK_STROKE: Record<MarkWeight, number> = { display: 6, small: 10 };

export const MARK_VIEWBOX = `${LEFT} ${TOP} ${MARK_SIDE} ${MARK_SIDE * 2}`;

export function markPaths(weight: MarkWeight): string[] {
  // The box's edges sit inside its outer square, so its outer side measures exactly MARK_SIDE.
  const inset = MARK_STROKE[weight] / 2;
  return [
    `M${LEFT} ${CROSSBAR_Y}H${RIGHT}`,
    `M${CENTRE_X} ${TOP}V${MIDDLE}`,
    `M${LEFT + inset} ${MIDDLE}V${BOTTOM}`,
    // The turn at the box's top right is one stroke, as when 古 is written by hand.
    `M${LEFT} ${MIDDLE + inset}H${RIGHT - inset}V${BOTTOM}`,
    `M${LEFT} ${BOTTOM - inset}H${RIGHT}`,
  ];
}

/** The mark as an SVG group with its top left at (x, y), `height` tall (it is half as wide). */
export function markSvgGroup({ x, y, height, color, weight = 'display' }: { x: number; y: number; height: number; color: string; weight?: MarkWeight }): string {
  const scale = height / (MARK_SIDE * 2);
  const paths = markPaths(weight)
    .map((d) => `<path d="${d}" stroke-width="${MARK_STROKE[weight]}"/>`)
    .join('');
  return `<g transform="translate(${x - LEFT * scale} ${y - TOP * scale}) scale(${scale})" fill="none" stroke="${color}">${paths}</g>`;
}
