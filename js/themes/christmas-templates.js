/*
 * Extra Christmas templates built from the decorations in christmas-more.js and christmas-extra.js.
 * Laid out on a 400 × 240 grid (T50*30) and scaled to the chosen label size.
 */
(function () {
  const theme = LD.getTheme('christmas');

  // Font chains: the first installed font wins (Mac | Windows | generic).
  const SERIF = 'Baskerville|Georgia|Times New Roman|serif';
  const HAND = 'Bradley Hand|Segoe Print|Comic Sans MS|cursive';
  const ROUND = 'Arial Rounded MT Bold|Nunito|Verdana|sans-serif';
  const CLEAN = 'Avenir Next|Segoe UI|Helvetica Neue|Arial|sans-serif';
  const DOODLE = 'Noteworthy|Chalkboard SE|Segoe Print|Comic Sans MS|cursive';
  const SCRIPT = 'Snell Roundhand|Apple Chancery|Segoe Script|cursive';
  const DISPLAY = 'Didot|Bodoni 72|Georgia|serif';
  const BLOCK = 'Futura|Arial Black|Impact|sans-serif';
  const CHALK = 'Chalkduster|Segoe Print|Comic Sans MS|cursive';

  const T = (text, font, cx, cy, w, h, o = {}) => Object.assign({ type: 'text', text, font, size: Math.round(h * 0.8), bold: false, italic: false, align: 'center', fit: true, invert: false, lineHeight: 1.1, cx, cy, w, h, rot: 0 }, o);
  const D = (key, cx, cy, h, o = {}) => { const vb = LD.findDecoration(key).viewBox; return Object.assign({ type: 'deco', key, cx, cy, h, w: h * vb[0] / vb[1], rot: 0, outline: false, flip: false }, o); };
  /** A decoration stretched to width w (keeps its shape: h follows). */
  const DW = (key, cx, cy, w, o = {}) => { const vb = LD.findDecoration(key).viewBox; return D(key, cx, cy, w * vb[1] / vb[0], o); };
  const B = (key, margin = 6, thickness = 3) => ({ type: 'border', key, margin, thickness, cx: 0, cy: 0, w: 0, h: 0, rot: 0 });
  const L = (els) => ({ widthPx: W, heightPx: H }) => {
    const sx = W / 400, sy = H / 240, k = Math.min(sx, sy);
    return els().map(e => e.type === 'border' ? e : Object.assign(e, { cx: e.cx * sx, cy: e.cy * sy, w: e.w * k, h: e.h * k, size: e.size * k || e.size }));
  };

  const templates = [
    {
      name: 'Gingerbread garland (Happy baking)',
      build: L(() => [
        DW('gingerribbon', 200, 44, 384),
        T('Happy Baking!', SCRIPT, 200, 128, 300, 54, { bold: true }),
        T('fresh from our kitchen', HAND, 200, 172, 240, 26),
        DW('branch', 200, 212, 300)
      ])
    },
    {
      name: 'Sweet treats',
      build: L(() => [
        B('candy', 4, 3),
        D('lollipop', 70, 122, 140),
        D('sweet', 348, 204, 34, { rot: -12 }), D('sweet', 322, 46, 30, { outline: true, rot: 14 }),
        T('Sweet\nTreats', ROUND, 210, 112, 180, 104, { bold: true }),
        T('made with love', HAND, 210, 188, 160, 26)
      ])
    },
    {
      name: 'Silent night',
      build: L(() => [
        B('starry', 4, 2),
        D('moon', 82, 108, 112),
        T('Silent Night', SCRIPT, 266, 100, 214, 56, { bold: true }),
        T('all is calm, all is bright', SERIF, 266, 150, 210, 24, { italic: true }),
        D('northstar', 352, 190, 50)
      ])
    },
    {
      name: 'Home for the holidays',
      build: L(() => [
        B('snowdrift', 4, 3),
        D('cottage', 96, 104, 112),
        T('Home for\nthe Holidays', SERIF, 268, 96, 220, 92),
        D('pine', 234, 168, 40), D('pine', 266, 172, 32), D('pine', 300, 166, 44)
      ])
    },
    {
      name: 'Gingerbread lane',
      build: L(() => [
        B('scallop', 3, 3),
        D('gingerhouse', 92, 120, 124),
        T('Gingerbread\nLane', ROUND, 264, 98, 210, 92, { bold: true }),
        D('starcookie', 226, 176, 36), D('roundcookie', 268, 178, 34), D('starcookie', 310, 176, 36, { outline: true })
      ])
    },
    {
      name: 'Here comes Santa (sleigh)',
      build: L(() => [
        B('line', 6, 2),
        D('shootingstar', 312, 50, 52),
        T('Here comes', HAND, 140, 56, 180, 36),
        T('SANTA!', BLOCK, 140, 104, 200, 56, { bold: true }),
        D('sleigh', 230, 174, 90),
        DW('rect', 200, 222, 340, { h: 3 })
      ])
    },
    {
      name: 'Snow day (sledding)',
      build: L(() => [
        B('snowcorners', 6, 2),
        T('Snow Day!', CHALK, 200, 70, 270, 56),
        D('beanie', 96, 160, 84), D('sled', 226, 172, 66), D('flake2', 334, 158, 58, { outline: true })
      ])
    },
    {
      name: 'A little something for you',
      build: L(() => [
        B('hollycorners', 5, 3),
        D('giftstack', 88, 124, 130),
        T('A little\nsomething\nfor you', SCRIPT, 264, 118, 210, 140, { bold: true, lineHeight: 1.0 })
      ])
    },
    {
      name: 'Merry & bright lights',
      build: L(() => [
        D('lights', 76, 28, 40), D('lights', 200, 28, 40), D('lights', 324, 28, 40),
        T('Merry & Bright', SCRIPT, 200, 120, 330, 70, { bold: true }),
        D('lights', 76, 212, 40, { rot: 180 }), D('lights', 200, 212, 40, { rot: 180 }), D('lights', 324, 212, 40, { rot: 180 })
      ])
    },
    {
      name: 'Nutcracker greetings',
      build: L(() => [
        B('double', 4, 3),
        D('nutcracker', 56, 122, 176), D('nutcracker', 344, 122, 176, { flip: true }),
        T('Season’s\nGreetings', DISPLAY, 200, 104, 200, 100),
        T('— from our house to yours —', SERIF, 200, 178, 200, 20, { italic: true })
      ])
    },
    {
      name: 'Peace on earth (angel)',
      build: L(() => [
        B('flourish', 5, 3),
        D('angel', 104, 122, 128),
        T('Peace\non Earth', SCRIPT, 264, 112, 200, 112, { bold: true }),
        D('sparkle', 186, 52, 16), D('sparkle', 352, 178, 12)
      ])
    },
    {
      name: 'Cool Yule (penguin)',
      build: L(() => [
        B('snowchain', 4, 2),
        D('penguin', 96, 126, 136),
        T('Cool\nYule!', CHALK, 262, 112, 200, 120),
        D('flake2', 344, 52, 30), D('crystal', 356, 186, 24)
      ])
    },
    {
      name: 'Christmas pudding',
      build: L(() => [
        B('hollycorners', 5, 3),
        D('pudding', 92, 118, 112),
        T('Christmas\nPudding', SERIF, 264, 96, 210, 84, { bold: true }),
        T('Best before: ____________', CLEAN, 264, 166, 210, 22)
      ])
    },
    {
      name: 'Holiday parade (drum)',
      build: L(() => [
        B('plaid', 4, 3),
        D('drum', 96, 126, 112),
        T('Holiday\nParade', BLOCK, 266, 110, 200, 100, { bold: true }),
        T('★ join the fun ★', CLEAN, 266, 178, 170, 20)
      ])
    },
    {
      name: 'Ice skating party',
      build: L(() => [
        B('snowcorners', 6, 2),
        D('skate', 96, 126, 116),
        T('Ice Skating\nParty', SCRIPT, 268, 104, 210, 104, { bold: true }),
        T('Sat 20 Dec · 3 pm', CLEAN, 268, 176, 170, 22)
      ])
    },
    {
      name: 'Dear Santa (letter)',
      build: L(() => [
        B('postage', 6, 3),
        D('letter', 92, 122, 80),
        T('Dear Santa,', SCRIPT, 282, 84, 190, 44, { bold: true }),
        T('I’ve been very good\nthis year!', HAND, 282, 142, 190, 56)
      ])
    },
    {
      name: 'Santa’s little helper (elf)',
      build: L(() => [
        B('canecorners', 5, 3),
        D('elfhat', 200, 64, 72),
        T('Santa’s Little Helper', DOODLE, 200, 140, 320, 46, { bold: true }),
        T('Name: ______________', CLEAN, 200, 188, 220, 22)
      ])
    },
    {
      name: 'Oh deer! (reindeer)',
      build: L(() => [
        B('dotted', 6, 3),
        D('reindeerface', 98, 122, 136),
        T('Oh deer,\nit’s Christmas!', DOODLE, 266, 120, 210, 110, { bold: true })
      ])
    },
    {
      name: 'Beary Christmas (teddy)',
      build: L(() => [
        B('rounded', 5, 3),
        D('teddy', 94, 124, 136, { outline: true }),
        T('Beary\nChristmas', ROUND, 262, 104, 200, 100, { bold: true }),
        T('hugs from ________', HAND, 262, 174, 200, 26),
        D('heart', 340, 52, 22, { outline: true })
      ])
    },
    {
      name: 'Robin on a branch',
      build: L(() => [
        B('hollygarland', 4, 2),
        D('cardinal', 112, 116, 92),
        T('Season’s\nGreetings', SCRIPT, 278, 118, 200, 104, { bold: true })
      ])
    },
    {
      name: 'Jingle bells',
      build: L(() => [
        B('flourish', 5, 3),
        D('jinglebells', 200, 74, 82),
        T('Jingle Bells', SCRIPT, 200, 150, 280, 54, { bold: true }),
        T('& happy holidays', SERIF, 200, 190, 200, 22, { italic: true })
      ])
    },
    {
      name: 'Hello, name (snowman)',
      build: L(() => [
        B('snowchain', 4, 2),
        D('snowmanface', 92, 120, 130),
        T('Hello,', HAND, 266, 78, 180, 40),
        T('my name is', CLEAN, 266, 110, 180, 20),
        T('____________', SERIF, 266, 160, 200, 30, { fit: false, size: 26 })
      ])
    },
    {
      name: 'Winter greetings (pine cones)',
      build: L(() => [
        B('garland', 4, 3),
        D('pinecone', 60, 128, 92, { rot: -15 }), D('pinecone', 340, 128, 92, { rot: 15, flip: true }),
        T('Winter\nGreetings', SERIF, 200, 122, 200, 104, { italic: true })
      ])
    },
    {
      name: 'Light & love (lantern)',
      build: L(() => [
        B('baubles', 4, 2),
        D('lantern', 84, 132, 140, { outline: true }),
        T('Light\n& Love', SCRIPT, 256, 132, 210, 110, { bold: true })
      ])
    }
  ];

  const blank = theme.templates.findIndex(t => t.name === 'Blank');
  theme.templates.splice(blank < 0 ? theme.templates.length : blank, 0, ...templates);
})();
