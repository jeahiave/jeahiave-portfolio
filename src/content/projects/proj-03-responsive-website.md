---
title: "Responsive Website Experience (ProMarketa)"
tagline: "A responsive marketing site for ProMarketa that brings its data engineering, digital marketing, and ecommerce services into one clear brand experience."
description: "Designed and built a responsive agency website with a focused hero, service cards, company story, capability sections, and conversion-focused calls to action."
stats:
  - value: "3"
    label: "Service areas"
  - value: "6"
    label: "Homepage sections"
  - value: "1050 / 640"
    label: "CSS breakpoints"
tags:
  - "Web Design"
  - "Responsive UI"
  - "Next.js 15"
  - "React 19"
  - "Tailwind CSS 4"
  - "Framer Motion"
coverImage: "/images/projects/proj-03/about-growth-team.webp"
thumbnail: "/images/projects/proj-03/about-growth-team.webp"
websiteUrl: "https://promarketa.com"
order: 4
year: 2026
status: live
---

<div class="website-hero">
  <div class="website-hero-copy">
    <p class="website-eyebrow">WEB DESIGN · RESPONSIVE DEVELOPMENT</p>
    <h2>A connected digital home for a growth partner</h2>
    <p>ProMarketa brings data systems, digital marketing, and ecommerce together under one agency brand. The marketing site introduces that offer in a clear sequence, then adapts its layouts and content for smaller screens.</p>
    <div class="website-metrics">
      <div><strong>01</strong><span>Shared brand story</span></div>
      <div><strong>03</strong><span>Distinct service paths</span></div>
      <div><strong>↘</strong><span>Responsive layouts</span></div>
    </div>
  </div>
  <figure class="website-hero-image">
    <img src="/images/projects/proj-03/about-growth-team.webp" alt="The ProMarketa website's illustrated team artwork used in the About section." fetchpriority="high" />
    <figcaption>About section artwork from the ProMarketa site</figcaption>
  </figure>
</div>

## The brief

ProMarketa serves small and medium-sized businesses through three connected offers: marketing intelligence systems, digital agency services, and ecommerce solutions. The website needed to make that breadth understandable without presenting the offers as unrelated businesses.

The page moves from the main promise in the hero to service choices, then into company proof and supporting capabilities. A final call to action gives visitors a clear next step after learning how the services fit together.

## A visual tour

The service cards use a shared structure and distinct illustrations to help visitors scan the offer quickly. The artwork below is taken from the site itself; it is presented as website content rather than as a fabricated browser screenshot.

<div class="website-gallery">
  <figure class="website-gallery-card">
    <img src="/images/projects/proj-03/systems.webp" alt="Illustration for ProMarketa Systems showing data sources, a processing pipeline, a warehouse, and analytics." loading="lazy" width="1200" height="675" />
    <figcaption><strong>ProMarketa Systems</strong><span>Data engineering and marketing intelligence, represented through a pipeline-to-dashboard visual.</span></figcaption>
  </figure>
  <figure class="website-gallery-card">
    <img src="/images/projects/proj-03/digital-agency.webp" alt="Illustration for digital agency services combining a marketing megaphone and performance charts." loading="lazy" width="1200" height="675" />
    <figcaption><strong>Digital Agency</strong><span>Campaign management and audience growth paired with a compact performance dashboard.</span></figcaption>
  </figure>
  <figure class="website-gallery-card">
    <img src="/images/projects/proj-03/ecommerce.webp" alt="Illustration for ecommerce solutions with a storefront, product package, and order panel." loading="lazy" width="1200" height="675" />
    <figcaption><strong>Ecommerce Solutions</strong><span>Product sales and digital storefront support shown as a distinct but connected service path.</span></figcaption>
  </figure>
</div>

## Page structure and content

- **Hero:** A concise positioning statement, supporting copy, and clear paths into the services.
- **Services:** Three cards introduce Systems, Digital Agency, and Ecommerce. Each card pairs a visual with a short outcome, key points, and expandable details.
- **About:** A company story and team illustration sit alongside the vision, mission, and PRO values.
- **Capabilities:** Supporting sections explain the signals, systems, and workflows behind the offer.
- **Conversion:** A closing call to action keeps the next step visible after the service and capability details.

The layout is authored as reusable React components in the Next.js App Router. Shared service-card patterns keep the three offers consistent, while the copy and artwork give each one its own emphasis.

## Responsive behavior

Responsive rules are defined in the site's CSS rather than relying on the desktop composition to shrink unchanged. The services intro and cards switch to a single-column layout below 1050px; at 640px, spacing and card imagery are tightened for narrow screens. The About section also reflows its content and adjusts illustration sizing for mobile.

Motion uses Framer Motion's reduced-motion preference, and the CSS disables decorative animation when the visitor requests reduced motion. The result keeps the same service hierarchy and key actions available across desktop, tablet, and phone widths.

## Build notes

The site uses Next.js 15 and React 19, with Tailwind CSS 4 for utility styling and Framer Motion for small interactive details. The marketing homepage is assembled from focused components for the header, hero, services, social proof, feature grid, engine story, and final CTA. This separation keeps each section maintainable as the brand and service content evolve.

This work grew through several forms in the ProMarketa repository: an earlier custom WordPress theme, standalone HTML section explorations, and the current Next.js marketing site. The current page brings the strongest brand and service ideas into a component-based build, while the earlier work records how the site structure and visual direction developed.

The implementation lives in the ProMarketa repository. [View the ProMarketa website](https://promarketa.com).
