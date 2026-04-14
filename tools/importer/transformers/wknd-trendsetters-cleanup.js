/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters cleanup.
 * Removes non-authorable content: navbar, footer, skip link.
 * Selectors from captured DOM of https://wknd-trendsetters.site
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove skip link (from captured DOM: <a href="#main-content" class="skip-link">)
    WebImporter.DOMUtils.remove(element, ['.skip-link']);
  }
  if (hookName === H.after) {
    // Remove navbar (from captured DOM: <div class="navbar">)
    // Remove footer (from captured DOM: <footer class="footer inverse-footer">)
    // Remove iframes, link tags, noscript
    WebImporter.DOMUtils.remove(element, [
      '.navbar',
      'footer.footer',
      'iframe',
      'link',
      'noscript',
    ]);
    // Remove data-astro attributes (from captured DOM: data-astro-cid-37fxchfa)
    element.querySelectorAll('*').forEach((el) => {
      Array.from(el.attributes).forEach((attr) => {
        if (attr.name.startsWith('data-astro')) {
          el.removeAttribute(attr.name);
        }
      });
    });
  }
}
