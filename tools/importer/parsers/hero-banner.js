/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-banner. Base: hero.
 * Source: https://wknd-trendsetters.site (section.inverse-section)
 * Hero block: row1 = background image, row2 = heading + subheading + CTA
 */
export default function parse(element, { document }) {
  // Extract background image (from captured DOM: img.cover-image.utility-overlay)
  const bgImage = element.querySelector('img.cover-image, img.utility-overlay');

  // Extract heading (from captured DOM: h2.h1-heading)
  const heading = element.querySelector('h2, h1, [class*="heading"]');

  // Extract subheading (from captured DOM: p.subheading)
  const description = element.querySelector('p.subheading, p:not(.paragraph-sm)');

  // Extract CTA (from captured DOM: a.button.inverse-button)
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a.button, a.button'));

  const cells = [];

  // Row 1: Background image
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Heading + subheading + CTA
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  contentCell.push(...ctaLinks);
  if (contentCell.length > 0) {
    cells.push(contentCell);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
