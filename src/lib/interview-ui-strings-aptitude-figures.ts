// Spoken descriptions of generated figures (screen readers), EN/VI. Used by aptitude-figure-description.ts.
export const aptitudeFiguresEn = {
  shapeCircle: 'circle', shapeSquare: 'square', shapeTriangle: 'triangle', shapeDiamond: 'diamond', shapeStar: 'star',
  sizeSmall: 'small', sizeMedium: 'medium', sizeLarge: 'large',
  fillNone: 'outline', fillStriped: 'striped', fillSolid: 'solid',
  dirUp: 'up', dirUpRight: 'up-right', dirRight: 'right', dirDownRight: 'down-right', dirDown: 'down', dirDownLeft: 'down-left', dirLeft: 'left', dirUpLeft: 'up-left',
  figureDescription: '{count} {size} {kind}, {fill}',
  figureDescriptionTurned: '{count} {size} {kind}, {fill}, pointing {dir}',
  figureCellN: 'Cell {n}: {desc}',
  figureCellMissing: 'Cell {n}: missing, this is the one to find',
  aptFiguresNote: 'Figures are described in text for screen readers; patterns in shapes are hard to solve without sight.',
} as const;

export const aptitudeFiguresVi: Record<keyof typeof aptitudeFiguresEn, string> = {
  shapeCircle: 'hình tròn', shapeSquare: 'hình vuông', shapeTriangle: 'hình tam giác', shapeDiamond: 'hình thoi', shapeStar: 'ngôi sao',
  sizeSmall: 'nhỏ', sizeMedium: 'vừa', sizeLarge: 'lớn',
  fillNone: 'chỉ viền', fillStriped: 'tô sọc', fillSolid: 'tô đặc',
  dirUp: 'lên', dirUpRight: 'lên phải', dirRight: 'phải', dirDownRight: 'xuống phải', dirDown: 'xuống', dirDownLeft: 'xuống trái', dirLeft: 'trái', dirUpLeft: 'lên trái',
  figureDescription: '{count} {kind} {size}, {fill}',
  figureDescriptionTurned: '{count} {kind} {size}, {fill}, hướng {dir}',
  figureCellN: 'Ô {n}: {desc}',
  figureCellMissing: 'Ô {n}: còn trống, đây là ô cần tìm',
  aptFiguresNote: 'Hình được mô tả bằng văn bản cho trình đọc màn hình; các câu đố hình khó giải nếu không nhìn được.',
};
