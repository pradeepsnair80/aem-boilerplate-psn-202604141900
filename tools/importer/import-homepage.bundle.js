var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-trending.js
  function parse(element, { document }) {
    const images = Array.from(element.querySelectorAll(".grid-layout .cover-image, .grid-layout img"));
    const heading = element.querySelector('h1, h2, [class*="heading"]');
    const description = element.querySelector("p.subheading, p:not(.paragraph-sm)");
    const ctaLinks = Array.from(element.querySelectorAll(".button-group a.button, a.button"));
    const cells = [];
    if (images.length > 0) {
      cells.push(images);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    contentCell.push(...ctaLinks);
    if (contentCell.length > 0) {
      cells.push(contentCell);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-trending", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-article.js
  function parse2(element, { document }) {
    const image = element.querySelector("img.cover-image, img");
    const breadcrumbs = element.querySelector(".breadcrumbs");
    const heading = element.querySelector("h2, h1");
    const metaDivs = Array.from(element.querySelectorAll(".flex-horizontal"));
    const col1 = [];
    if (image) col1.push(image);
    const col2 = [];
    if (breadcrumbs) col2.push(breadcrumbs);
    if (heading) col2.push(heading);
    metaDivs.forEach((div) => col2.push(div));
    const cells = [];
    cells.push([col1, col2]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse3(element, { document }) {
    const imageContainers = Array.from(element.querySelectorAll(".utility-aspect-1x1, :scope > div"));
    const cells = [];
    imageContainers.forEach((container) => {
      const img = container.querySelector("img.cover-image, img");
      if (img) {
        const altText = img.getAttribute("alt") || "";
        const textEl = document.createElement("p");
        textEl.textContent = altText;
        cells.push([img, textEl]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-testimonial.js
  function parse4(element, { document }) {
    const tabPanes = Array.from(element.querySelectorAll(".tab-pane"));
    const tabButtons = Array.from(element.querySelectorAll("button.tab-menu-link"));
    const cells = [];
    tabPanes.forEach((pane, i) => {
      const button = tabButtons[i];
      const labelText = button ? button.textContent.trim().split("\n")[0].trim() : `Tab ${i + 1}`;
      const label = document.createElement("p");
      label.textContent = labelText;
      const contentItems = [];
      const img = pane.querySelector("img.cover-image, img");
      if (img) contentItems.push(img);
      const name = pane.querySelector("strong");
      if (name) {
        const nameEl = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = name.textContent;
        nameEl.appendChild(strong);
        contentItems.push(nameEl);
      }
      const nameContainer = name ? name.closest("div") : null;
      if (nameContainer) {
        const roleDiv = nameContainer.nextElementSibling || nameContainer.parentElement.querySelector("div:not(:has(strong))");
        if (roleDiv && !roleDiv.querySelector("strong")) {
          const roleEl = document.createElement("p");
          roleEl.textContent = roleDiv.textContent.trim();
          if (roleEl.textContent) contentItems.push(roleEl);
        }
      }
      const quote = pane.querySelector("p.paragraph-xl");
      if (quote) contentItems.push(quote);
      cells.push([label, contentItems]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-testimonial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse5(element, { document }) {
    const articleCards = Array.from(element.querySelectorAll("a.article-card, a.card-link"));
    const cells = [];
    articleCards.forEach((card) => {
      const img = card.querySelector(".article-card-image img, img");
      const textContent = [];
      const tag = card.querySelector("span.tag, .tag");
      if (tag) {
        const tagEl = document.createElement("p");
        tagEl.textContent = tag.textContent.trim();
        textContent.push(tagEl);
      }
      const date = card.querySelector(".article-card-meta span.paragraph-sm, .article-card-meta span:not(.tag)");
      if (date) {
        const dateEl = document.createElement("p");
        dateEl.textContent = date.textContent.trim();
        textContent.push(dateEl);
      }
      const title = card.querySelector('h3, h4, [class*="heading"]');
      if (title) {
        const heading = document.createElement("h3");
        const link = document.createElement("a");
        link.href = card.href;
        link.textContent = title.textContent.trim();
        heading.appendChild(link);
        textContent.push(heading);
      }
      if (img) {
        cells.push([img, textContent]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document }) {
    const faqItems = Array.from(element.querySelectorAll("details.faq-item, details"));
    const cells = [];
    faqItems.forEach((item) => {
      const questionSpan = item.querySelector("summary span, summary");
      const questionEl = document.createElement("p");
      questionEl.textContent = questionSpan ? questionSpan.textContent.trim() : "";
      const answerEl = item.querySelector(".faq-answer p, .faq-answer");
      const answer = document.createElement("p");
      answer.textContent = answerEl ? answerEl.textContent.trim() : "";
      cells.push([questionEl, answer]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-banner.js
  function parse7(element, { document }) {
    const bgImage = element.querySelector("img.cover-image, img.utility-overlay");
    const heading = element.querySelector('h2, h1, [class*="heading"]');
    const description = element.querySelector("p.subheading, p:not(.paragraph-sm)");
    const ctaLinks = Array.from(element.querySelectorAll(".button-group a.button, a.button"));
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    contentCell.push(...ctaLinks);
    if (contentCell.length > 0) {
      cells.push(contentCell);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
      WebImporter.DOMUtils.remove(element, [".skip-link"]);
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, [
        ".navbar",
        "footer.footer",
        "iframe",
        "link",
        "noscript"
      ]);
      element.querySelectorAll("*").forEach((el) => {
        Array.from(el.attributes).forEach((attr) => {
          if (attr.name.startsWith("data-astro")) {
            el.removeAttribute(attr.name);
          }
        });
      });
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  function transform2(hookName, element, payload) {
    if (hookName === "afterTransform") {
      const { document } = payload;
      const sections = payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const reversedSections = [...sections].reverse();
      reversedSections.forEach((section) => {
        let sectionEl = null;
        const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
        for (const sel of selectors) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) return;
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          if (sectionEl.parentElement === element || sectionEl.closest("main") === element) {
            sectionEl.after(sectionMetadata);
          } else {
            let topAncestor = sectionEl;
            while (topAncestor.parentElement && topAncestor.parentElement !== element) {
              topAncestor = topAncestor.parentElement;
            }
            topAncestor.after(sectionMetadata);
          }
        }
        const isFirst = sections.indexOf(section) === 0;
        if (!isFirst) {
          let topAncestor = sectionEl;
          while (topAncestor.parentElement && topAncestor.parentElement !== element) {
            topAncestor = topAncestor.parentElement;
          }
          const hr = document.createElement("hr");
          topAncestor.before(hr);
        }
      });
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-trending": parse,
    "columns-article": parse2,
    "cards-gallery": parse3,
    "tabs-testimonial": parse4,
    "cards-article": parse5,
    "accordion-faq": parse6,
    "hero-banner": parse7
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Homepage template with hero, featured content, and promotional sections",
    urls: [
      "https://wknd-trendsetters.site"
    ],
    blocks: [
      {
        name: "hero-trending",
        instances: ["header.section.secondary-section"]
      },
      {
        name: "columns-article",
        instances: ["main > section:nth-of-type(1) .grid-layout.tablet-1-column.grid-gap-lg"]
      },
      {
        name: "cards-gallery",
        instances: ["main > section:nth-of-type(2).secondary-section .grid-layout.desktop-4-column"]
      },
      {
        name: "tabs-testimonial",
        instances: ["main > section:nth-of-type(3) .tabs-wrapper"]
      },
      {
        name: "cards-article",
        instances: ["main > section:nth-of-type(4).secondary-section .grid-layout.desktop-4-column"]
      },
      {
        name: "accordion-faq",
        instances: ["main > section:nth-of-type(5) .faq-list"]
      },
      {
        name: "hero-banner",
        instances: ["main > section.inverse-section"]
      }
    ],
    sections: [
      {
        id: "section-1-hero",
        name: "Hero",
        selector: "header.section.secondary-section",
        style: "light-gray",
        blocks: ["hero-trending"],
        defaultContent: []
      },
      {
        id: "section-2-featured-article",
        name: "Featured Article",
        selector: "main > section:nth-of-type(1).section:not(.secondary-section):not(.inverse-section)",
        style: null,
        blocks: ["columns-article"],
        defaultContent: []
      },
      {
        id: "section-3-photo-gallery",
        name: "Photo Gallery",
        selector: "main > section:nth-of-type(2).secondary-section",
        style: "light-gray",
        blocks: ["cards-gallery"],
        defaultContent: [
          "main > section:nth-of-type(2) .utility-text-align-center h2",
          "main > section:nth-of-type(2) .utility-text-align-center p"
        ]
      },
      {
        id: "section-4-testimonials",
        name: "Testimonials",
        selector: "main > section:nth-of-type(3).section:not(.secondary-section):not(.inverse-section)",
        style: null,
        blocks: ["tabs-testimonial"],
        defaultContent: []
      },
      {
        id: "section-5-latest-articles",
        name: "Latest Articles",
        selector: "main > section:nth-of-type(4).secondary-section",
        style: "light-gray",
        blocks: ["cards-article"],
        defaultContent: [
          "main > section:nth-of-type(4) .utility-text-align-center h2",
          "main > section:nth-of-type(4) .utility-text-align-center p"
        ]
      },
      {
        id: "section-6-faq",
        name: "FAQ",
        selector: "main > section:nth-of-type(5).section:not(.secondary-section):not(.inverse-section)",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: [
          "main > section:nth-of-type(5) .grid-layout > div:first-child h2",
          "main > section:nth-of-type(5) .grid-layout > div:first-child p"
        ]
      },
      {
        id: "section-7-cta-banner",
        name: "CTA Banner",
        selector: "main > section.inverse-section",
        style: "dark",
        blocks: ["hero-banner"],
        defaultContent: []
      }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
