---
title: "Digital Engagement Analytics for Agribusiness Growth"
tagline: "Social media marketing analysis for Ghana's perishable-crop farmers on a structured synthetic benchmark (694 observations across 96 customer profiles). Instagram led in purchases and spend, Facebook in trust, and X (Twitter) in awareness. Brand relationship and sentiment predicted customer value (LightGBM R² = 0.829), with no significant rural–urban engagement gap (p = 0.971)."
description: >-
  Can social media help Ghanaian vegetable farmers sell direct and skip the middleman? Using a 694-record synthetic agribusiness benchmark across four platforms, this study evaluates what drives purchases, trust, and revenue, and prioritizes actions for farmers, NGOs, and investors.
tags: [Python, XGBoost, LightGBM, SHAP, scikit-learn]
stats:
  - { value: "694", label: "observations" }
  - { value: "96", label: "customer profiles" }
  - { value: "15.1%", label: "high-potential records" }
  - { value: "GHS 1.29M", label: "projected monthly revenue" }
coverImage: "/images/projects/proj-00/agribus-analytics-thumbnail-wide.webp"
repoUrl: "https://github.com/jeahiave/DSA-Portfolio"
order: 1
year: 2026
status: live
---

## 1. The Business Problem

Why do Ghanaian vegetable farmers lose out to middlemen, and can social media change that? Perishable-crop farmers in Ghana often sell at low farm-gate prices because their produce spoils quickly, and buyers know it. Social media offers a route to sell direct, yet quantitative evidence on which channels convert attention into margin has been sparse.

A tomato farmer who harvests on Monday faces spoilage by Thursday. Without cold storage, transport to Accra, or direct buyer relationships, the farmer accepts the price offered at the gate. The same produce sells in urban markets at a much higher margin, leaving the grower with thin returns and little capital to reinvest.

A farmer with a smartphone can photograph a harvest, post availability, take pre-orders, and sell straight to households, restaurants, and small retailers before crops leave the field. Isolated cases show it works, but scaling adoption requires data:

- Farmers cannot risk scarce marketing budgets without knowing which channels convert.
- Government and NGOs need measurable evidence before funding digital-skills programs.
- Investors need structured estimates of segment value and retention risk.

To evaluate these questions systematically, I analyzed **694 validated observations representing 96 unique customer profiles** across four social media platforms, cleaned from 2,548 raw records in a synthetic agribusiness benchmark modeled on Ghana's perishable-crop sector. The analysis answers three questions:

1. How engaged are agribusiness customers on social media, and where do drop-offs occur?
2. Which engagement signals correlate with purchases, trust, and customer value?
3. What actions should farmers, NGOs, and investors prioritize, and in what sequence?

The result is a reproducible decision framework linking data cleaning, statistical testing, and predictive modeling to channel strategy.

## 2. The Technical Approach

### 2.1 Imputation Strategy

After deduplication and structural cleaning, the dataset carried **750 missing cells**. Rather than applying a single fill rule across mixed distributions, I used a type-specific imputation ladder:

| Column type | Columns | Strategy | Why |
|---|---|---|---|
| Identifier | `cust_id` | Drop row | Non-analytical; a missing ID cannot be recovered safely |
| Categorical | `gender`, `location`, `platform` | Mode | Preserves valid category labels |
| Demographics | `age` | Median | Resistant to skew at distribution tails |
| Highly skewed counts | `followers` | Median | Prevents extreme follower counts from distorting averages |
| Continuous engagement | `eng_rate`, `ad_click_rate`, `brand_time_week` | **MICE** (IterativeImputer + LinearRegression) | Estimates missing values from correlated engagement features |
| Binary behavior | `ugc_shares`, `promo_sens`, `brand_switch` | Mode | Preserves the `{0, 1}` domain |
| Ordinal attitude (1–10) | `trust`, `satisfaction`, `loyalty`, `nps`, `influencer` | Median | Preserves discrete integer ranks |
| Business outcomes | `avg_spend_ghs`, `monthly_purchases` | **RandomForestRegressor** | Captures nonlinear feature relationships beyond simple averages |

Both model-based strategies (MICE and Random Forest) were validated by comparing kernel density estimates of the observed non-missing distributions against the imputed distributions to ensure imputation did not introduce artificial peaks or bias.

![Validation: raw vs. Random Forest-imputed outcome distributions](/images/projects/proj-00/preprocessing/rf-imputation-validation.png)

![Validation: MICE imputation of engagement rate](/images/projects/proj-00/preprocessing/engagement-rate-imputation.png)

![Validation: full raw vs. cleaned distribution comparison](/images/projects/proj-00/preprocessing/raw-vs-cleaned-distributions.png)

![Validation: attitude and behavior score imputation](/images/projects/proj-00/preprocessing/attitude-imputation-validation.png)

Post-imputation, a skewness audit across all numeric variables confirmed that every feature sat within the normalized band (`|skew| < 0.5`).

![Outlier detection and distribution skewness assessment](/images/projects/proj-00/preprocessing/outlier-skewness.png)

### 2.2 Feature Engineering

Raw engagement counts are difficult to compare directly: one account may hold 40,000 followers with low interaction while another has 400 followers and strong repeat activity. To standardize comparisons, relevant metrics were scaled to `[0, 1]` and combined into composite indices.

**Composite scores:**

- **`Digital_Engagement_Score`**: mean of scaled engagement rate, ad click rate, brand time, and UGC shares.
- **`Cust_Value_Score`**: sum of scaled monthly purchases and average spend.
- **`Brand_Rel_Score`**: mean of scaled trust, satisfaction, loyalty, and NPS.

**Segmentation axes:**

- `Eng_Segment`: terciles of engagement rate (Low / Medium / High).
- `Value_Segment`: median split of customer value (Standard / High-Value).
- `Influencer_Tier`: bins on influencer score (Micro / Mid-Tier / Macro).

**Behavioral pathway features:**

- `Eng_Efficiency = eng_rate / (brand_time_week + 1)`: attention quality per unit of time spent.
- `Ugc_Effectiveness = ugc_shares * trust`: tests whether word-of-mouth concentrates among high-trust buyers.
- `Eng_Trust_Conversion = trust / (brand_time_week + 1)`: how efficiently attention converts into brand affinity.
- `Click_Purchase_Efficiency = monthly_purchases / (ad_click_rate + 1)`: how reliably ad clicks convert into transactions.
- `Loyalty_Resilience = loyalty * (1 - brand_switch)`: composite retention indicator combining loyalty with non-switching status.

**Business outcome projections:**

- `Growth_Potential = 0.6 * value + 0.2 * loyalty + 0.2 * influencer`
- `Profit_Potential = value * scaled_trust`

Intercorrelation checks confirmed that the primary composite scores captured distinct variance rather than redundant signals.

![Composite scores and their intercorrelations](/images/projects/proj-00/eda/composite-scores.png)

![Correlation matrix of agribusiness social media engagement metrics](/images/projects/proj-00/eda/correlation-matrix.png)

### 2.3 Modeling and Leakage Audit

Three targets were evaluated across regression and classification families, with explicit auditing for feature leakage and synthetic separability.

**Target 1 — Customer Value Score (regression).** Any feature derived directly from purchases or spend was excluded from the predictor matrix. Models were trained strictly on customer sentiment and brand relationship features:

| Model | R² | RMSE |
|---|---|---|
| **LightGBM Regressor** | **0.829** | **1.023** |
| Random Forest Regressor | 0.801 | 1.105 |
| XGBoost Regressor | 0.766 | 1.197 |

![Relationship between brand relationship score and customer value](/images/projects/proj-00/modeling/brand-rel-vs-value.png)

![Distribution of target variables](/images/projects/proj-00/modeling/target-distributions.png)

**Target 2 — Brand Switch (binary churn classification).** In the initial notebook experiment, the classifier was trained on `Loyalty_Resilience`, `Brand_Rel_Score`, and `Eng_Trust_Conversion`, where XGBoost reached 100% accuracy and Logistic Regression reached 94.96%. Auditing the feature definitions revealed **direct target leakage**: `Loyalty_Resilience = loyalty * (1 - brand_switch)` embeds the `brand_switch` target inside the feature formula. The 100% XGBoost score is therefore a direct consequence of target leakage combined with synthetic data separability. Before any production deployment, `Loyalty_Resilience` must be removed from the predictor set and the churn classifier retrained strictly on pre-churn behavioral and sentiment signals.

**Target 3 — Value Segment (High-Value vs. Standard).** A Random Forest classifier achieved 97.56% accuracy and 1.00 ROC-AUC on this benchmark. Because `Value_Segment` is constructed deterministically from spend and purchase thresholds on synthetic records, near-perfect separability reflects clean synthetic class boundaries rather than real-world predictive certainty; out-of-time validation on live transaction logs is required before operational use.

![Top drivers of high-value customer prediction](/images/projects/proj-00/modeling/feature-importance.png)

Across the non-leaked demographic and engagement features, **followers, digital engagement, and age** accounted for roughly 60% of split importance, followed by brand relationship scores, while gender, location, and platform contributed minimally.

![ROC curve — baseline model](/images/projects/proj-00/modeling/roc-baseline.png)

To inspect individual feature contributions in the notebook workflow, SHAP values were computed on the fitted churn classifier. In the benchmark plots below, `Loyalty_Resilience` dominates precisely because of the leaked formula noted above, demonstrating how SHAP diagnostics surface feature-engineering leakage alongside customer-level risk explanations.

![SHAP summary: feature impact on brand switch](/images/projects/proj-00/modeling/shap-brand-switch.png)

![SHAP force plot: a single high-risk customer](/images/projects/proj-00/modeling/shap-high-risk.png)

## 3. The Business Outcome

### 3.1 Platform Performance

Ranked by composite performance across engagement, conversion, spend, and trust:

| Platform | Aggregate score | Engagement | Ad CTR | Monthly purchases | Avg spend (GHS) | Trust |
|---|---|---|---|---|---|---|
| **Instagram** | **0.792** | 4.08 | 2.96 | 5.47 | 1,179 | 5.67 |
| Facebook | 0.625 | 5.00 | 2.00 | 5.29 | 1,079 | 6.18 |
| Twitter | 0.583 | 5.47 | 3.03 | 5.32 | 963 | 4.33 |
| LinkedIn | 0.500 | 4.51 | 2.81 | 4.64 | 1,024 | 5.23 |

No single platform leads every metric. Twitter leads in raw engagement and click-through rate, Facebook leads in trust, and Instagram leads in monthly purchases and average spend. Weighted by commercial outcomes, **Instagram** delivers the strongest conversion from attention to revenue.

![Platform performance across engagement and purchase metrics](/images/projects/proj-00/eda/platform-performance.png)

![Follower count by social media platform](/images/projects/proj-00/eda/follower-analysis.png)

### 3.2 Urban vs. Rural Behavior

Five metrics were tested for statistically significant differences between urban and rural observations:

| Metric | Rural | Urban | p-value | Significant? |
|---|---|---|---|---|
| Engagement rate | 4.72 | 4.71 | 0.971 | No |
| Ad click rate | 2.73 | 2.59 | 0.199 | No |
| Monthly purchases | 5.27 | 4.75 | 0.005 | **Yes** |
| Avg spend (GHS) | 1,032 | 1,076 | 0.263 | No |
| Trust score | 5.92 | 4.76 | 0.000 | **Yes** |

Engagement rates are virtually identical across locations, yet rural observations exhibit significantly higher trust (`p < 0.001`) and purchase frequency (`p = 0.005`). An urban-only campaign strategy would miss a high-trust audience segment.

![Urban vs rural digital behavior — five metrics with p-values](/images/projects/proj-00/eda/urban-vs-rural.png)

Channel distribution also diverges by geography: rural observations concentrate on LinkedIn (50.8%), whereas urban observations spread more evenly, with Twitter at 21.5% compared to 11.1% in rural areas.

![Platform preference by location](/images/projects/proj-00/eda/platform-by-location.png)

### 3.3 Customer Segmentation

Three segmentation axes were evaluated across the 694 observations:

**Engagement** (equal thirds):

- High: 33% (actively engaging with content)
- Medium: 34%
- Low: 34% (dormant or minimal interaction)

**Value** (median split): 50.4% Standard, 49.6% High-Value. The high-value half averages **6.60 purchases/month** and **GHS 1,355 spend**, compared with 3.51 purchases and GHS 754 in the standard tier.

**Influencer tier**: 33% Micro, 31% Mid-Tier, 36% Macro.

![Customer segmentation across engagement, value, and influencer tiers](/images/projects/proj-00/eda/segmentation.png)

**High-potential observations**, defined as the top 25% on both growth and profitability potential, represent **105 of the 694 records (15.1%)**, with a combined projected monthly revenue contribution of **GHS 1,291,567** across the modeled cohort.

![Business outcomes: growth and profitability potential](/images/projects/proj-00/eda/business-outcomes.png)

### 3.4 Recommendations

1. **Prioritize Instagram for direct conversion**, pairing it with Twitter for top-of-funnel reach, Facebook for trust-building, and LinkedIn for rural reach.
2. **Audit and isolate pre-churn signals.** Across the 694 records, **370 observations** carried churn flags. After removing the leaked `Loyalty_Resilience` feature, retention outreach should prioritize accounts with declining trust, satisfaction, and engagement trends.
3. **Target the top 15.1% potential segment with engagement campaigns.** A simulated 15% engagement lift on the high-potential segment projects a conservative **GHS 131.58 uplift per record** under partial pass-through assumptions.
4. **Tailor messaging by geography.** Engagement levels match between urban and rural groups, while trust and purchase frequency differ significantly, warranting distinct regional creative and channel mixes.

## 4. Engineering Notes

- **Pipeline notebook:** `notebooks/Enhancing_Digital_Engagement_for_Agribusiness_Growth.ipynb` covers ingestion, cleaning, validation, imputation, feature engineering, modeling, and SHAP diagnostics.
- **Reproducibility:** `RANDOM_SEED = 42` throughout; dependencies pinned in `environment.yml`, `pyproject.toml`, and `uv.lock`.
- **Data abstraction:** Loading logic lives in `src/data/load_data.py` rather than hardcoded local paths.
- **Structured outputs:** Artifacts are separated into `01-data-preprocessing-and-validation/`, `02-exploratory-data-analysis/`, and `03-modeling-and-predictions/`.
- **Known limitations:** The dataset is synthetic, and Target 2 (`Loyalty_Resilience`) demonstrated target leakage in the initial benchmark run. Production deployment requires real historical logs, strict pre-target feature isolation, and out-of-time evaluation.
