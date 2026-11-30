---
title: "Four ETL Pipelines"
tagline: "Four API pipelines progress from basic snapshots to market-data validation and revision-aware event loading, with dated charts generated from source records."
description: "A practical data engineering portfolio showing data ingestion, validation, relational loading, idempotency, migrations, run history, freshness monitoring, and analysis with Python, Seaborn, and Matplotlib."
stats:
  - value: "4"
    label: "ETL pipelines"
  - value: "2"
    label: "Database backends"
  - value: "30h"
    label: "Freshness window"
tags:
  - "Python"
  - "Pandas"
  - "Seaborn"
  - "Matplotlib"
  - "SQLAlchemy"
  - "SQLite"
  - "PostgreSQL"
  - "GitHub Actions"
coverImage: "/images/projects/proj-02/etl-pipelines-thumbnail.png"
thumbnail: "/images/projects/proj-02/etl-pipelines-thumbnail.png"
repoUrl: "https://github.com/jeahiave/DSA-Portfolio/tree/main/proj-01-basic-to-advanced-data-eng-ETL-pipelines"
order: 3
year: 2026
status: live
---

<div class="etl-hero">
  <div class="etl-hero-copy">
    <p class="etl-eyebrow">DATA ENGINEERING · ETL · ANALYTICS</p>
    <h2>Four real data sources, four distinct loading problems</h2>
    <p>This portfolio case study moves from flattening a small mock API response to refreshing financial data and safely merging a rolling earthquake feed. Each pipeline validates its records before loading them into a typed relational table.</p>
    <div class="etl-stat-grid">
      <div><strong>04</strong><small>separate pipelines</small></div>
      <div><strong>SQLite + Postgres</strong><small>supported databases</small></div>
      <div><strong>30 hours</strong><small>scheduled freshness check</small></div>
    </div>
  </div>
  <figure class="etl-hero-art">
    <img src="/images/projects/proj-02/etl-pipelines-thumbnail.png" alt="Illustration of employee, university, earthquake, and market data flowing through extract, transform, and load stages into a database and analytics." fetchpriority="high" />
    <figcaption>Generated concept art for the project card. The analysis charts below are plotted from captured source data.</figcaption>
  </figure>
</div>

## Pipeline overview

<figure class="etl-flow-figure">
  <a href="/images/projects/proj-02/etl-flow-overview.png" target="_blank" rel="noopener noreferrer" aria-label="Open the full ETL pipeline flow diagram">
    <img src="/images/projects/proj-02/etl-flow-overview.png" alt="Four ETL lanes ordered from market history to employee records. Each lane shows its source, validation and transformation, load behavior, and relational output. Shared operations include retries, logs, migrations, run history, and freshness checks." loading="lazy" />
  </a>
  <figcaption><strong>One ETL pattern, four source-specific decisions.</strong><span>The lanes are ordered by technical scope. Snapshot replacement fits reference and market windows; the earthquake stream needs revision-aware upserts.</span></figcaption>
</figure>

## Priority and technical depth

The examples are ordered from the broadest operational workflow to the simplest first ETL exercise. The sequence highlights increasingly specific data-engineering choices: source freshness and market validation, then idempotent event history, key design for reference data, and nested JSON flattening.

| Priority | Pipeline | Main engineering challenge | Load behavior |
|---|---|---|---|
| 1 | Apple stock update | Validate OHLC values and reject stale market history | Refresh configured window |
| 2 | Global earthquake feed | Keep overlapping event windows idempotent and accept only newer revisions | Upsert by USGS event ID |
| 3 | Global education directory | Normalize list fields and derive a stable directory key | Replace snapshot |
| 4 | Daily employee records | Flatten nested JSON and validate required values | Replace snapshot |

## 1. Apple stock update

The broadest of the four examples combines an external market-data client, freshness checks, OHLC range validation, a relational snapshot, a calculated summary, and a chart. The ticker, period, and interval are configurable. The current figure shows one month of daily AAPL history and trading volume; it is descriptive market data, not investment guidance.

<figure class="etl-chart">
  <a href="/images/projects/proj-02/market-price-volume.png" target="_blank" rel="noopener noreferrer" aria-label="Open the full AAPL price and volume visualization">
    <img src="/images/projects/proj-02/market-price-volume.png" alt="AAPL daily closing price line and trading volume bars for 21 sessions from September 21 to October 19, 2026. The close ended at 342.94 dollars, up 1.2 percent across the displayed period." loading="lazy" />
  </a>
  <figcaption><strong>Price movement and volume across 21 sessions</strong><span>Yahoo Finance snapshot fetched October 20, 2026. The displayed window ends October 19. Values change when the chart is regenerated.</span></figcaption>
</figure>

## 2. Global earthquake feed

The earthquake pipeline reads the USGS all-week GeoJSON feed, filters events above the configured magnitude threshold, and validates event IDs, coordinates, depth, magnitude, and revision timestamps. Its rolling input window overlaps on repeat runs, so it upserts by USGS event ID and updates a stored row only when the incoming revision is newer.

<figure class="etl-chart">
  <a href="/images/projects/proj-02/earthquake-event-map.png" target="_blank" rel="noopener noreferrer" aria-label="Open the full USGS earthquake event visualization">
    <img src="/images/projects/proj-02/earthquake-event-map.png" alt="Longitude and latitude scatter plot of 210 USGS earthquake events above magnitude 3 in the all-week feed. Color and point size represent magnitude." loading="lazy" />
  </a>
  <figcaption><strong>Qualifying events in the all-week feed</strong><span>Each point represents a unique USGS event ID; color and point size encode magnitude. Feed captured October 20, 2026. The event window changes over time.</span></figcaption>
</figure>

## 3. Global education directory

The education pipeline turns list-valued website and domain fields into text, drops entries without a website, and creates a stable key from country code, name, and website. It then refreshes the directory snapshot, so repeated source rows do not create duplicate institutions.

<figure class="etl-chart">
  <a href="/images/projects/proj-02/university-directory-domains.png" target="_blank" rel="noopener noreferrer" aria-label="Open the full university website domain distribution">
    <img src="/images/projects/proj-02/university-directory-domains.png" alt="Horizontal bar chart showing the most frequent website domain suffixes in the transformed United Kingdom university directory; ac.uk is the most common." loading="lazy" />
  </a>
  <figcaption><strong>Website domains after list normalization</strong><span>193 United Kingdom source rows produced 193 validated unique rows in this capture. Bars count transformed domain entries, so a listing with multiple domains contributes more than one entry. Hipo source snapshot captured October 20, 2026.</span></figcaption>
</figure>

## 4. Daily employee records

The first pipeline fetches JSONPlaceholder's mock user directory, flattens nested address and company properties into columns, checks required values and coordinate ranges, then transactionally replaces the `employee_records` snapshot. It is a compact example of the full extract, transform, and load cycle.

<figure class="etl-chart">
  <a href="/images/projects/proj-02/employee-profile-geography.png" target="_blank" rel="noopener noreferrer" aria-label="Open the full mock employee profile coordinate plot">
    <img src="/images/projects/proj-02/employee-profile-geography.png" alt="Scatter plot of the ten JSONPlaceholder mock profiles by longitude and latitude, with generated city names shown beside each point." loading="lazy" />
  </a>
  <figcaption><strong>Nested address fields, flattened and checked</strong><span>The plotted coordinates and city names belong to JSONPlaceholder's mock profiles; they do not represent real employees or locations.</span></figcaption>
</figure>

## Shared operational design

The pipelines share configuration, bounded request retries and timeouts, structured JSON logs, versioned SQL migrations, per-run history, and a freshness monitor. SQLite is the local default and PostgreSQL is supported for shared storage. The three reference or windowed feeds use snapshot replacement; the earthquake feed preserves event history with revision-aware upserts.

GitHub Actions runs offline tests for transformations, validation rules, migration behavior, run history, and earthquake insert, update, and skip handling. Those tests do not call the external APIs.

The charts in this page were generated with Seaborn and Matplotlib from dated API captures. Refresh them from the repository root with:

```bash
.venv/bin/python generate_portfolio_visualizations.py
```

## Run the pipelines

Use Python 3.10 or newer. From the repository root, create the environment, install dependencies, and configure the optional `.env` file:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
cp .env.example .env
```

Run individual jobs with the repository wrapper:

```bash
scripts/run_pipeline.sh employee_records
scripts/run_pipeline.sh global_education
scripts/run_pipeline.sh global_earthquake
scripts/run_pipeline.sh stock_update
```

Run the freshness monitor with `.venv/bin/python scripts/check_freshness.py --max-age-hours 30`. It exits unsuccessfully when a job is missing, stale, or most recently failed, so a scheduler can use its result for monitoring.

## Limitations

These are learning projects, not production services. JSONPlaceholder employee records are mock data. The stock summary describes only the selected market-data window. The live university and earthquake feeds change over time, so the figures on this page are dated snapshots. A deployed system would also need managed credentials, alert routing, and a documented recovery process.
