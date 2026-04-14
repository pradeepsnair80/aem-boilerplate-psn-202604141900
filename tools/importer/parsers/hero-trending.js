/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-trending. Base: hero.
 * Source: https://wknd-trendsetters.site (header.section.secondary-section)
 * Hero block: row1 = images, row2 = heading + subheading + CTAs
 */
export default function parse(element, { document }) {
  // Extract images from the grid (from captured DOM: .grid-layout .cover-image)
  const images = Array.from(element.querySelectorAll('.grid-layout .cover-image, .grid-layout img'));

  // Extract heading (from captured DOM: h1.h1-heading)
  const heading = element.querySelector('h1, h2, [class*="heading"]');

  // Extract subheading (from captured DOM: p.subheading)
  const description = element.querySelector('p.subheading, p:not(.paragraph-sm)');

  // Extract CTA buttons (from captured DOM: .button-group a.button)
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a.button, a.button'));

  const cells = [];

  // Row 1: Images (background)
  if (images.length > 0) {
    cells.push(images);
  }

  // Row 2: Heading + subheading + CTAs
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  contentCell.push(...ctaLinks);
  if (contentCell.length > 0) {
    cells.push(contentCell);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-trending', cells });
  element.replaceWith(block);
}
