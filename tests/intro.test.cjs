const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { runInNewContext } = require('node:vm');

// This decision runs in the document head, before the user can see the page.
const html = readFileSync(resolve(__dirname, '../index.html'), 'utf8');
const boot = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function initialIntro({ hash = '', arrived = null, motion = null, reduced = false } = {}) {
  const classes = new Set();
  runInNewContext(boot, {
    location: { protocol: 'http:', hash },
    document: { documentElement: { classList: classes } },
    localStorage: { getItem: () => motion },
    sessionStorage: { getItem: () => arrived },
    matchMedia: () => ({ matches: reduced }),
    setTimeout: () => 0,
    window: {},
  });
  return classes.has('intro-boot');
}

test('a fresh homepage visit starts the train, subsequent visits stay on the page', () => {
  assert.equal(initialIntro(), true);
  assert.equal(initialIntro({ arrived: '1' }), false);
});

test('both motion preferences and direct chapter links bypass the opening', () => {
  assert.equal(initialIntro({ reduced: true, motion: 'on' }), false);
  assert.equal(initialIntro({ motion: 'off' }), false);
  for (const hash of ['#journey', '#kiana-music', '#moon-run', '#guestbook']) {
    assert.equal(initialIntro({ hash }), false);
  }
});
