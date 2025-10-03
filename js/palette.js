
const PALETTE_DATA = `
1, #0d5386
2, #067d73
3, #195e33
4, #86881d
5, #ea7414
6, #5c0902
7, #ab2414
8, #f3adb8
`;

const PALETTE = PALETTE_DATA
    .trim()
    .split('\n')
    .map(line => line.split(',')[1].trim());
