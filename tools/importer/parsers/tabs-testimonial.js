/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-testimonial. Base: tabs.
 * Source: https://wknd-trendsetters.site (.tabs-wrapper)
 * Tabs block: 2 columns per row - col1 = tab label, col2 = tab content
 * 4 testimonial tabs with image + name + role + quote
 */
export default function parse(element, { document }) {
  // Extract tab panes (from captured DOM: .tab-pane)
  const tabPanes = Array.from(element.querySelectorAll('.tab-pane'));

  // Extract tab buttons for labels (from captured DOM: button.tab-menu-link)
  const tabButtons = Array.from(element.querySelectorAll('button.tab-menu-link'));

  const cells = [];

  tabPanes.forEach((pane, i) => {
    // Tab label from button text
    const button = tabButtons[i];
    const labelText = button ? button.textContent.trim().split('\n')[0].trim() : `Tab ${i + 1}`;
    const label = document.createElement('p');
    label.textContent = labelText;

    // Tab content: image + name + role + quote
    const contentItems = [];

    const img = pane.querySelector('img.cover-image, img');
    if (img) contentItems.push(img);

    const name = pane.querySelector('strong');
    if (name) {
      const nameEl = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = name.textContent;
      nameEl.appendChild(strong);
      contentItems.push(nameEl);
    }

    // Role text (from captured DOM: div after the name strong)
    const nameContainer = name ? name.closest('div') : null;
    if (nameContainer) {
      const roleDiv = nameContainer.nextElementSibling || nameContainer.parentElement.querySelector('div:not(:has(strong))');
      if (roleDiv && !roleDiv.querySelector('strong')) {
        const roleEl = document.createElement('p');
        roleEl.textContent = roleDiv.textContent.trim();
        if (roleEl.textContent) contentItems.push(roleEl);
      }
    }

    // Quote (from captured DOM: p.paragraph-xl with quote text)
    const quote = pane.querySelector('p.paragraph-xl');
    if (quote) contentItems.push(quote);

    cells.push([label, contentItems]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-testimonial', cells });
  element.replaceWith(block);
}
