/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-article. Base: cards.
 * Source: https://wknd-trendsetters.site (section:nth-of-type(4) .grid-layout.desktop-4-column)
 * Cards block: 2 columns per row - col1 = image, col2 = tag + date + title (linked)
 * 4 article cards linking to blog posts
 */
export default function parse(element, { document }) {
  // Extract article cards (from captured DOM: a.article-card.card-link)
  const articleCards = Array.from(element.querySelectorAll('a.article-card, a.card-link'));

  const cells = [];

  articleCards.forEach((card) => {
    // Image (from captured DOM: .article-card-image img.cover-image)
    const img = card.querySelector('.article-card-image img, img');

    // Text content
    const textContent = [];

    // Tag (from captured DOM: span.tag)
    const tag = card.querySelector('span.tag, .tag');
    if (tag) {
      const tagEl = document.createElement('p');
      tagEl.textContent = tag.textContent.trim();
      textContent.push(tagEl);
    }

    // Date (from captured DOM: span.paragraph-sm.utility-text-secondary)
    const date = card.querySelector('.article-card-meta span.paragraph-sm, .article-card-meta span:not(.tag)');
    if (date) {
      const dateEl = document.createElement('p');
      dateEl.textContent = date.textContent.trim();
      textContent.push(dateEl);
    }

    // Title as link (from captured DOM: h3.h4-heading)
    const title = card.querySelector('h3, h4, [class*="heading"]');
    if (title) {
      const heading = document.createElement('h3');
      const link = document.createElement('a');
      link.href = card.href;
      link.textContent = title.textContent.trim();
      heading.appendChild(link);
      textContent.push(heading);
    }

    if (img) {
      cells.push([img, textContent]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });
  element.replaceWith(block);
}
