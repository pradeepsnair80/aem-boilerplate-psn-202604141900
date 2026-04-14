/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-faq. Base: accordion.
 * Source: https://wknd-trendsetters.site (section:nth-of-type(5) .faq-list)
 * Accordion block: 2 columns per row - col1 = question, col2 = answer
 * 4 FAQ items with question/answer pairs
 */
export default function parse(element, { document }) {
  // Extract FAQ items (from captured DOM: details.faq-item)
  const faqItems = Array.from(element.querySelectorAll('details.faq-item, details'));

  const cells = [];

  faqItems.forEach((item) => {
    // Question (from captured DOM: summary.faq-question > span)
    const questionSpan = item.querySelector('summary span, summary');
    const questionEl = document.createElement('p');
    questionEl.textContent = questionSpan ? questionSpan.textContent.trim() : '';

    // Answer (from captured DOM: .faq-answer > p)
    const answerEl = item.querySelector('.faq-answer p, .faq-answer');
    const answer = document.createElement('p');
    answer.textContent = answerEl ? answerEl.textContent.trim() : '';

    cells.push([questionEl, answer]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
