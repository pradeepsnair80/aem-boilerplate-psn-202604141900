/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-article. Base: columns.
 * Source: https://wknd-trendsetters.site (main > section:nth-of-type(1) .grid-layout)
 * Columns block: 2 columns - col1 = image, col2 = breadcrumbs + heading + author + date
 */
export default function parse(element, { document }) {
  // Column 1: Image (from captured DOM: img.cover-image.utility-aspect-3x2)
  const image = element.querySelector('img.cover-image, img');

  // Column 2: Text content
  // Breadcrumbs (from captured DOM: .breadcrumbs)
  const breadcrumbs = element.querySelector('.breadcrumbs');

  // Heading (from captured DOM: h2.h2-heading)
  const heading = element.querySelector('h2, h1');

  // Author and date info (from captured DOM: .flex-horizontal spans)
  const metaDivs = Array.from(element.querySelectorAll('.flex-horizontal'));

  const col1 = [];
  if (image) col1.push(image);

  const col2 = [];
  if (breadcrumbs) col2.push(breadcrumbs);
  if (heading) col2.push(heading);
  metaDivs.forEach((div) => col2.push(div));

  const cells = [];
  cells.push([col1, col2]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-article', cells });
  element.replaceWith(block);
}
