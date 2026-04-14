/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroTrendingParser from './parsers/hero-trending.js';
import columnsArticleParser from './parsers/columns-article.js';
import cardsGalleryParser from './parsers/cards-gallery.js';
import tabsTestimonialParser from './parsers/tabs-testimonial.js';
import cardsArticleParser from './parsers/cards-article.js';
import accordionFaqParser from './parsers/accordion-faq.js';
import heroBannerParser from './parsers/hero-banner.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/wknd-trendsetters-cleanup.js';
import sectionsTransformer from './transformers/wknd-trendsetters-sections.js';

// PARSER REGISTRY
const parsers = {
  'hero-trending': heroTrendingParser,
  'columns-article': columnsArticleParser,
  'cards-gallery': cardsGalleryParser,
  'tabs-testimonial': tabsTestimonialParser,
  'cards-article': cardsArticleParser,
  'accordion-faq': accordionFaqParser,
  'hero-banner': heroBannerParser,
};

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Homepage template with hero, featured content, and promotional sections',
  urls: [
    'https://wknd-trendsetters.site',
  ],
  blocks: [
    {
      name: 'hero-trending',
      instances: ['header.section.secondary-section'],
    },
    {
      name: 'columns-article',
      instances: ['main > section:nth-of-type(1) .grid-layout.tablet-1-column.grid-gap-lg'],
    },
    {
      name: 'cards-gallery',
      instances: ['main > section:nth-of-type(2).secondary-section .grid-layout.desktop-4-column'],
    },
    {
      name: 'tabs-testimonial',
      instances: ['main > section:nth-of-type(3) .tabs-wrapper'],
    },
    {
      name: 'cards-article',
      instances: ['main > section:nth-of-type(4).secondary-section .grid-layout.desktop-4-column'],
    },
    {
      name: 'accordion-faq',
      instances: ['main > section:nth-of-type(5) .faq-list'],
    },
    {
      name: 'hero-banner',
      instances: ['main > section.inverse-section'],
    },
  ],
  sections: [
    {
      id: 'section-1-hero',
      name: 'Hero',
      selector: 'header.section.secondary-section',
      style: 'light-gray',
      blocks: ['hero-trending'],
      defaultContent: [],
    },
    {
      id: 'section-2-featured-article',
      name: 'Featured Article',
      selector: 'main > section:nth-of-type(1).section:not(.secondary-section):not(.inverse-section)',
      style: null,
      blocks: ['columns-article'],
      defaultContent: [],
    },
    {
      id: 'section-3-photo-gallery',
      name: 'Photo Gallery',
      selector: 'main > section:nth-of-type(2).secondary-section',
      style: 'light-gray',
      blocks: ['cards-gallery'],
      defaultContent: [
        'main > section:nth-of-type(2) .utility-text-align-center h2',
        'main > section:nth-of-type(2) .utility-text-align-center p',
      ],
    },
    {
      id: 'section-4-testimonials',
      name: 'Testimonials',
      selector: 'main > section:nth-of-type(3).section:not(.secondary-section):not(.inverse-section)',
      style: null,
      blocks: ['tabs-testimonial'],
      defaultContent: [],
    },
    {
      id: 'section-5-latest-articles',
      name: 'Latest Articles',
      selector: 'main > section:nth-of-type(4).secondary-section',
      style: 'light-gray',
      blocks: ['cards-article'],
      defaultContent: [
        'main > section:nth-of-type(4) .utility-text-align-center h2',
        'main > section:nth-of-type(4) .utility-text-align-center p',
      ],
    },
    {
      id: 'section-6-faq',
      name: 'FAQ',
      selector: 'main > section:nth-of-type(5).section:not(.secondary-section):not(.inverse-section)',
      style: null,
      blocks: ['accordion-faq'],
      defaultContent: [
        'main > section:nth-of-type(5) .grid-layout > div:first-child h2',
        'main > section:nth-of-type(5) .grid-layout > div:first-child p',
      ],
    },
    {
      id: 'section-7-cta-banner',
      name: 'CTA Banner',
      selector: 'main > section.inverse-section',
      style: 'dark',
      blocks: ['hero-banner'],
      defaultContent: [],
    },
  ],
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };
  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });
  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;

    // 1. Execute beforeTransform transformers
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block
    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. Execute afterTransform transformers (cleanup + sections)
    executeTransformers('afterTransform', main, payload);

    // 5. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index'
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
