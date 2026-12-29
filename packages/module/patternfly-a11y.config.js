const { fullscreenRoutes } = require('@patternfly/documentation-framework/routes');

/**
 * Wait for a selector before running axe
 *
 * @param page page from puppeteer
 */
async function waitFor(page) {
  await page.waitForSelector('#root > *');
}

const urls = Object.keys(fullscreenRoutes)
  .map((key) => (fullscreenRoutes[key].isFullscreenOnly ? key : fullscreenRoutes[key].path.replace(/\/react$/, '')))
  .reduce((result, item) => (result.includes(item) ? result : [...result, item]), []);

module.exports = {
  prefix: 'http://localhost:5001',
  waitFor,
  crawl: false,
  urls: [...urls],
  // axe tags match individual WCAG levels and versions. Include earlier A and AA rules too.
  tags: 'wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa',
  ignoreRules: [
    'color-contrast',
    'landmark-no-duplicate-main',
    'landmark-main-is-top-level',
    'scrollable-region-focusable',
    'target-size' // See if we can remove once https://github.com/patternfly/patternfly/issues/8494 is resolved
  ].join(','),
  ignoreIncomplete: true
};
