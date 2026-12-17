import type { FigureCell } from '@/types/interview-content-types';
import type { InterviewStringKey } from '@/lib/interview-ui-strings';

type T = (key: InterviewStringKey, vars?: Record<string, string | number>) => string;

const KIND: Record<string, InterviewStringKey> = { circle: 'shapeCircle', square: 'shapeSquare', triangle: 'shapeTriangle', diamond: 'shapeDiamond', star: 'shapeStar' };
const SIZE: InterviewStringKey[] = ['sizeSmall', 'sizeMedium', 'sizeLarge'];
const FILL: Record<string, InterviewStringKey> = { none: 'fillNone', striped: 'fillStriped', solid: 'fillSolid' };
// clockwise from "up": the triangle points up at rotation 0
const DIR: InterviewStringKey[] = ['dirUp', 'dirUpRight', 'dirRight', 'dirDownRight', 'dirDown', 'dirDownLeft', 'dirLeft', 'dirUpLeft'];

/** "3 large triangle, striped, pointing down": a spoken version of a figure (one shape group per cell). */
export function describeFigure(cell: FigureCell, t: T): string {
  return cell.shapes
    .map((s) => {
      const vars = { count: s.count, size: t(SIZE[s.size - 1] ?? 'sizeMedium'), kind: t(KIND[s.kind]), fill: t(FILL[s.fill]), dir: t(DIR[Math.round(s.rotation / 45) % 8]) };
      return t(s.kind === 'triangle' ? 'figureDescriptionTurned' : 'figureDescription', vars);
    })
    .join('; ');
}
