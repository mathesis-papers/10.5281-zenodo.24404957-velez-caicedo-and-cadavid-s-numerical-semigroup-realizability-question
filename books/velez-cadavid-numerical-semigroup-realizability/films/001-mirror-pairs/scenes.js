'use strict';

function sceneHeading(label, caption) {
  txt(label, W / 2, 192, {size: 30, fam: F.mono, align: 'center', c: C.cyan, ls: 5});
  txt(caption, W / 2, 294, {size: 68, align: 'center', c: C.white, w: 800});
}

SCENES.gaps = scene => {
  sceneHeading('01 / THE TARGET', 'What can 3 and 5 make?');
  const gaps = new Set([1, 2, 4, 7]);
  for (let value = 0; value <= 10; value++) {
    const xPos = 210 + 150 * value;
    const missing = gaps.has(value);
    const alpha = missing ? at(scene, 1, 0.55) : 1;
    box(xPos - 50, 424, 100, 110, missing ? C.now : C.cyan, alpha);
    txt(String(value), xPos, 488, {size: 46, align: 'center', c: missing ? C.now : C.white});
  }
  txt('Gaps: 1, 2, 4, 7', W / 2, 660, {size: 49, align: 'center', c: C.now, a: at(scene, 1, 0.55)});
};

SCENES.reflect = scene => {
  const second = at(scene, 1, 0.55);
  const third = at(scene, 2, 0.55);
  sceneHeading('02 / THE MIRROR TEST', 'The partner must also fit');
  const rows = [
    ['3', 'center 5', '7  (gap)', C.now, 1],
    ['3', 'center 8', '13', C.cyan, second],
    ['5', 'center 8', '11', C.cyan, second]
  ];
  rows.forEach(([left, center, right, colour, alpha], index) => {
    const yPos = 414 + 110 * index;
    line(490, yPos + 26, 1430, yPos + 26, colour, alpha, 2);
    [left, center, right].forEach((label, col) => {
      const xPos = 505 + col * 455;
      txt(label, xPos, yPos, {size: 48, align: 'center', c: col === 2 ? colour : C.white, a: alpha});
    });
  });
  txt('Jumps: 3, 5, 8', W / 2, 770, {size: 44, align: 'center', c: C.cyan, a: third});
};

SCENES.recover = scene => {
  const last = at(scene, 1, 0.55);
  sceneHeading('03 / THE LAST COLUMN', 'Read the missing remainder');
  const tally = ['0', '1', '1', '0', '1', '0', '0', last > 0.6 ? '1' : '?'];
  tally.forEach((count, column) => {
    const xPos = 260 + column * 200;
    const colour = column === 7 ? C.now : C.cyan;
    box(xPos - 64, 424, 128, 195, colour);
    txt(String(column), xPos, 472, {size: 35, align: 'center', c: C.dim});
    txt(count, xPos, 565, {size: 64, align: 'center', c: colour});
  });
  txt('4 total − 3 accounted for = 1', W / 2, 693, {size: 42, align: 'center', c: C.now, a: last});
  txt('First member in column 7: 7 + 8 = 15', W / 2, 786, {size: 40, align: 'center', c: C.white, a: at(scene, 2, 0.55)});
};
