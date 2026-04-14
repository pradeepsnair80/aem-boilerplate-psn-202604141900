/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters sections.
 * Adds section breaks (<hr>) and section-metadata blocks from template sections.
 * Runs in afterTransform only, uses payload.template.sections.
 * Selectors from captured DOM of https://wknd-trendsetters.site
 */
export default function transform(hookName, element, payload) {
  if (hookName === 'afterTransform') {
    const { document } = payload;
    const sections = payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    // Process sections in reverse order to avoid offset issues
    const reversedSections = [...sections].reverse();

    reversedSections.forEach((section) => {
      // Find the first element matching the section selector
      let sectionEl = null;
      const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
      for (const sel of selectors) {
        sectionEl = element.querySelector(sel);
        if (sectionEl) break;
      }
      if (!sectionEl) return;

      // Add section-metadata block if section has a style
      if (section.style) {
        const sectionMetadata = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        // Insert after the section element's last child or after the section element itself
        if (sectionEl.parentElement === element || sectionEl.closest('main') === element) {
          sectionEl.after(sectionMetadata);
        } else {
          // Find the top-level ancestor within main/element
          let topAncestor = sectionEl;
          while (topAncestor.parentElement && topAncestor.parentElement !== element) {
            topAncestor = topAncestor.parentElement;
          }
          topAncestor.after(sectionMetadata);
        }
      }

      // Add <hr> before section (except first section)
      const isFirst = sections.indexOf(section) === 0;
      if (!isFirst) {
        let topAncestor = sectionEl;
        while (topAncestor.parentElement && topAncestor.parentElement !== element) {
          topAncestor = topAncestor.parentElement;
        }
        const hr = document.createElement('hr');
        topAncestor.before(hr);
      }
    });
  }
}
