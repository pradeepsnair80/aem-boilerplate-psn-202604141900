/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-gallery. Base: cards.
 * Source: https://wknd-trendsetters.site (section:nth-of-type(2) .grid-layout.desktop-4-column)
 * Cards block: 2 columns per row - col1 = image, col2 = alt text (caption)
 * 8 image-only cards in a 4-column grid
 */
export default function parse(element, { document }) {
  // Extract all image containers (from captured DOM: .utility-aspect-1x1 > img.cover-image)
  const imageContainers = Array.from(element.querySelectorAll('.utility-aspect-1x1, :scope > div'));

  const cells = [];

  imageContainers.forEach((container) => {
    const img = container.querySelector('img.cover-image, img');
    if (img) {
      // Cards: col1 = image, col2 = text content
      const altText = img.getAttribute('alt') || '';
      const textEl = document.createElement('p');
      textEl.textContent = altText;
      cells.push([img, textEl]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
