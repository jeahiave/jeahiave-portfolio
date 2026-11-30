---
title: "ProMarketa Systems: Reproducible Marketing Intelligence"
tagline: "A reproducible synthetic marketing-data pipeline with chronological evaluation, explainable churn scoring, and ten data-backed 4K analytics figures."
description: "Generates configurable synthetic interactions, transforms them with Polars, compares LightGBM and XGBoost on chronological validation data, evaluates on an untouched test period, and archives verified artifacts with GitHub Actions."
stats:
  - value: "1M"
    label: "Default generated rows"
  - value: "0.685"
    label: "Untouched test ROC-AUC"
  - value: "10 × 4K"
    label: "Data-backed portfolio figures"
tags:
  - "Python"
  - "Polars"
  - "Seaborn"
  - "Matplotlib"
  - "LightGBM"
  - "XGBoost"
  - "SHAP"
  - "GitHub Actions"
thumbnail: "/images/projects/proj-01/promarketa-thumbnail.png"
repoUrl: "https://github.com/jeahiave/ProMarketa-Systems"
order: 2
year: 2026
status: live
---

<div class="promarketa-hero">
  <div class="promarketa-hero-copy">
    <p class="promarketa-eyebrow">DATA ENGINEERING · APPLIED MACHINE LEARNING</p>
    <h2>From synthetic interactions to testable marketing intelligence</h2>
    <p>ProMarketa demonstrates a reproducible data workflow: generate messy customer snapshots, engineer acquisition metrics, compare churn models without time leakage, and deliver portfolio-ready analysis.</p>
    <div class="promarketa-stat-grid">
      <div><span class="promarketa-stat-icon">📦</span><strong>1M</strong><small>configurable default rows</small></div>
      <div><span class="promarketa-stat-icon">🎯</span><strong>0.685</strong><small>churn ROC-AUC on held-out dates</small></div>
      <div><span class="promarketa-stat-icon">🖼️</span><strong>10 × 4K</strong><small>Python-rendered analytics figures</small></div>
    </div>
  </div>
  <figure class="promarketa-hero-art">
    <img src="/images/projects/proj-01/promarketa-thumbnail.png" alt="Illustration of marketing channels flowing through data processing and customer analytics into revenue insights." fetchpriority="high" />
    <figcaption>Decorative concept illustration · charts below are generated directly from project data.</figcaption>
  </figure>
</div>

## The project

Marketing analysis depends on consistent definitions and trustworthy evaluation. This project builds a Python pipeline around synthetic e-commerce and advertising interactions. It deliberately includes incomplete satisfaction scores, inconsistent locations, sentinel ages, and formatted purchase values so the transformation stage has concrete cleaning work to do.

The data is synthetic. It provides a repeatable engineering and modeling exercise, not evidence about real customers or campaign performance.

## Pipeline and model design

1. **Generate** configurable customer interaction snapshots with a fixed seed and complete 90-day outcome window.
2. **Transform** Parquet data with Polars, normalize fields, compute CTR, ROAS, a descriptive CLV proxy, and rule-based customer segments.
3. **Train and compare** LightGBM and XGBoost churn classifiers using chronological train and validation dates. Select on validation ROC-AUC, then score the later untouched test period once.
4. **Predict future revenue** with a LightGBM regressor and compare its error with a train-median baseline.
5. **Explain and archive** the churn model with SHAP, write a run manifest and checksums, and archive pipeline outputs through GitHub Actions and rclone.

The default generator is configured for one million rows. The current checked-in evaluation run contains 50,000 scored rows, including 7,619 rows in its untouched chronological test partition.

## Evaluation snapshot

The current synthetic run selected LightGBM on validation ROC-AUC. Its later test period has a ROC-AUC of **0.685**, average precision of **0.511**, Brier score of **0.183**, and a churn prevalence of **29.9%**. These are pipeline evaluation results, not evidence of production-ready predictive performance.

The future-revenue regressor reached **$128.25 MAE**, compared with **$132.34** for the train-median baseline. That improvement is modest. The target is synthetic 90-day future revenue, not realized lifetime value.

The ROC, precision–recall, calibration, SHAP, and risk-versus-value figures below use test rows scored by a model fitted only on earlier train and validation dates. The full-data model output is retained for deployment-style scoring and is not used as an independent evaluation set.

## Analytics gallery

<div class="promarketa-gallery">
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/01_marketing_acquisition_funnel.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Paid acquisition returns vary by channel">
      <img src="/images/projects/proj-01/analytics/01_marketing_acquisition_funnel.png" alt="Paid acquisition returns vary by channel. Aggregate revenue divided by campaign spend; conversion rate and engineered segment mix are shown alongside." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Paid acquisition returns vary by channel</strong><span>Aggregate revenue divided by campaign spend; conversion rate and engineered segment mix are shown alongside.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/01_marketing_acquisition_funnel.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/02_model_diagnostics.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Churn ranking on the untouched test period">
      <img src="/images/projects/proj-01/analytics/02_model_diagnostics.png" alt="Churn ranking on the untouched test period. ROC, precision–recall, and calibration curves use predictions from a model fitted before the test dates." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Churn ranking on the untouched test period</strong><span>ROC, precision–recall, and calibration curves use predictions from a model fitted before the test dates.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/02_model_diagnostics.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/03_shap_explainability.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Historical purchases dominate global churn explanations">
      <img src="/images/projects/proj-01/analytics/03_shap_explainability.png" alt="Historical purchases dominate global churn explanations. Mean absolute SHAP impact and held-out feature effects from the train-plus-validation champion model." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Historical purchases dominate global churn explanations</strong><span>Mean absolute SHAP impact and held-out feature effects from the train-plus-validation champion model.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/03_shap_explainability.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/04_strategic_targeting_matrix.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Predicted churn risk against predicted future revenue">
      <img src="/images/projects/proj-01/analytics/04_strategic_targeting_matrix.png" alt="Predicted churn risk against predicted future revenue. Each point is an untouched test row; dashed lines show illustrative thresholds, not tested intervention policy." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Predicted churn risk against predicted future revenue</strong><span>Each point is an untouched test row; dashed lines show illustrative thresholds, not tested intervention policy.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/04_strategic_targeting_matrix.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/05_channel_economics.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Channel economics and acquisition quality">
      <img src="/images/projects/proj-01/analytics/05_channel_economics.png" alt="Channel economics and acquisition quality. Paid-media ROAS is total channel revenue divided by total spend; bubble size reflects row count." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Channel economics and acquisition quality</strong><span>Paid-media ROAS is total channel revenue divided by total spend; bubble size reflects row count.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/05_channel_economics.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/06_cohort_trends.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Outcome rates across interaction-month cohorts">
      <img src="/images/projects/proj-01/analytics/06_cohort_trends.png" alt="Outcome rates across interaction-month cohorts. Monthly conversion, synthetic 90-day churn, and mean synthetic future revenue." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Outcome rates across interaction-month cohorts</strong><span>Monthly conversion, synthetic 90-day churn, and mean synthetic future revenue.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/06_cohort_trends.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/07_customer_value.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Purchase values and CLV-proxy concentration">
      <img src="/images/projects/proj-01/analytics/07_customer_value.png" alt="Purchase values and CLV-proxy concentration. The CLV proxy is descriptive and should not be confused with the model’s future-revenue target." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Purchase values and CLV-proxy concentration</strong><span>The CLV proxy is descriptive and should not be confused with the model’s future-revenue target.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/07_customer_value.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/08_audience_device_mix.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Conversion varies across channel and device">
      <img src="/images/projects/proj-01/analytics/08_audience_device_mix.png" alt="Conversion varies across channel and device. Cell values are the synthetic conversion rate for each acquisition-source and device group." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Conversion varies across channel and device</strong><span>Cell values are the synthetic conversion rate for each acquisition-source and device group.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/08_audience_device_mix.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/09_behavioral_risk_profile.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Synthetic churn rates across behavior bands">
      <img src="/images/projects/proj-01/analytics/09_behavioral_risk_profile.png" alt="Synthetic churn rates across behavior bands. Observed synthetic outcome rates by session duration and historical purchase band." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Synthetic churn rates across behavior bands</strong><span>Observed synthetic outcome rates by session duration and historical purchase band.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/09_behavioral_risk_profile.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
  <figure class="promarketa-chart-card">
    <a href="/images/projects/proj-01/analytics/10_model_scorecard.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-resolution 4K chart: Chronological validation and untouched test scorecard">
      <img src="/images/projects/proj-01/analytics/10_model_scorecard.png" alt="Chronological validation and untouched test scorecard. Candidate selection uses validation dates; final churn and revenue metrics use the later untouched test partition." loading="lazy" width="3840" height="2160" />
    </a>
    <figcaption><strong>Chronological validation and untouched test scorecard</strong><span>Candidate selection uses validation dates; final churn and revenue metrics use the later untouched test partition.</span><a class="promarketa-fullsize" href="/images/projects/proj-01/analytics/10_model_scorecard.png" target="_blank" rel="noopener noreferrer">Open full 4K image ↗</a></figcaption>
  </figure>
</div>

## Reproduce the run

From the repository root, install the locked environment and run the pipeline stages in order:

```bash
uv sync
uv run python 01_generate_data.py --rows 1000000 --seed 42
uv run python 02_transform_data.py
uv run python 03_train_models.py
uv run python write_run_manifest.py
uv run python generate_portfolio_assets.py
```

The generated outputs include Parquet datasets, both deployment models, chronological test predictions, the matching pre-test churn model, model metrics, a checksummed run manifest, and the 4K charts in `assets/`. The portfolio artwork is decorative and separate from data-rendered charts.

## Limitations and next steps

- Every row and outcome is generated synthetically; marketing economics and behavior distributions are illustrative assumptions.
- The CLV proxy is a descriptive feature. The regressor target is synthetic future 90-day revenue.
- Saved deployment score columns are in-sample because deployment models refit on all available generated rows. The separate chronological test predictions power the evaluation visuals.
- The revenue model only slightly improves on a simple median baseline. Better target design and more informative synthetic data would be needed before promoting it as a useful forecast.
- Real campaign attribution, intervention lift, uncertainty intervals, and drift monitoring would be the next additions for a business-facing system.
