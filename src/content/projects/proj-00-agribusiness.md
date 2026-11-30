---
title: "Digital Engagement Analytics for Agribusiness Growth"
tagline: "Can smartphones turn farmers into direct sellers, and can we prove this at scale? Some farmers already sell harvests to households, restaurants, and small retailers before crops leave the field, but a real proof of profitabilty is missing. Without it, farmers can't risk their thin profit  margins, government can't back digital-skills programs, and investors hold back, so middlemen keep winning. I analyzed 694 clean observations from 96 customers across four platforms, Which signals drive purchases, trust, and revenue? What should each stakeholder do, and in what order?"
description: >-
  Can digital technology turn farmers into direct sellers and curb the pricing power of middlemen? A few farmers already sell directly to households, restaurants, and small retailers via social media before crops leave the field — but profitability data is missing, and so are measurable strategies. Which signals drive purchases, trust, and revenue? What should each stakeholder do, and in what order?
tags: [Python, XGBoost, SHAP, scikit-learn]
stats:
  - { value: "694", label: "observations" }
  - { value: "96", label: "customers" }
  - { value: "15.1%", label: "high-potential segment" }
  - { value: "GHS 1.29M", label: "projected monthly revenue" }
coverImage: "/images/projects/proj-00/agribus-analytics-thumbnail-wide.png"
repoUrl: "https://github.com/jeahiave/DSA-Portfolio"
order: 1
year: 2026
status: live
---

# 1. The Business Problem

A tomato farmer in Ghana harvests on Monday. By Thursday, if the tomatoes haven't sold, they're rotting in the crate. That three-day window decides everything, and the middleman at the farm gate knows it. He names a price, and the farmer takes it — because he can't store the crop, can't get it to Accra himself, and doesn't know anyone who'd buy it directly. Those same tomatoes then sell in the city for several times what the farmer was paid. He never sees that margin, and he starts next season with the same thin return and nothing to reinvest.

What bothers me is that a way out already exists. A farmer with a phone can photograph the harvest, post it, take pre-orders, and sell straight to households, restaurants, and small retailers before the crop even leaves the field. We've seen it work in isolated cases. What we haven't seen, to my knowledge, is proof that it works at scale — and that missing proof has real consequences. Farmers can't afford to gamble on digital marketing when their margins are this thin. Governments and NGOs can't justify funding digital-skills programs without evidence. Investors can't size the opportunity. So the middleman keeps winning, simply because nobody has put numbers on the alternative.

That's the gap I set out to close. I analyzed **694 clean observations from 96 customers across four social platforms**, after cutting out a large share of duplicated records that would have quietly distorted every result. I wanted to answer three things:

1. How engaged are agribusiness customers on social media today — and what holds them back?
2. Which engagement signals actually move purchases, trust, and revenue?
3. What should farmers, government, and investors do about it, and in what order?

The result isn't a report that sits on a shelf. It's a **decision framework** with the numbers behind it: who should do what, on which platform, and in what sequence. That's the kind of work I want to do for your team — taking messy, real-world data and turning it into decisions people can act on.

# 2. The Technical Approach

## 2.1 Imputation Strategy

The cleaned dataset still carried **750 missing cells**. A single strategy would have been wrong for most of them. I used a laddered approach:

| Column type | Columns | Strategy | Why |
|---|---|---|---|
| Identifier | `cust_id` | Drop row | Non-analytical; a missing ID can't be recovered |
| Categorical | `gender`, `location`, `platform` | Mode | Preserves valid values only |
| Demographics | `age` | Median | Robust to age skew at the ends |
| Highly skewed counts | `followers` | Median | Mean would be dragged by outliers |
| Continuous engagement | `eng_rate`, `ad_click_rate`, `brand_time_week` | **MICE** (IterativeImputer + LinearRegression) | Predicts each missing value from correlated features |
| Binary behavior | `ugc_shares`, `promo_sens`, `brand_switch` | Mode | Preserves {0, 1} domain |
| Ordinal attitude (1–10) | `trust`, `satisfaction`, `loyalty`, `nps`, `influencer` | Median | Preserves rank without non-integer scores |
| Business outcomes | `avg_spend_ghs`, `monthly_purchases` | **RandomForestRegressor** | Uses all other features; predicts realistic values, not just averages |

The two model-based imputations (MICE and Random Forest) were validated by comparing KDE plots of the original non-missing distribution against the imputed distribution. If the curves diverged, the imputation was introducing bias — if they tracked closely, the imputation was sound.

![Validation: raw vs. Random Forest-imputed outcome distributions](/images/projects/proj-00/preprocessing/rf-imputation-validation.png)

![Validation: MICE imputation of engagement rate](/images/projects/proj-00/preprocessing/engagement-rate-imputation.png)

![Validation: full raw vs. cleaned distribution comparison](/images/projects/proj-00/preprocessing/raw-vs-cleaned-distributions.png)

![Validation: attitude and behavior score imputation](/images/projects/proj-00/preprocessing/attitude-imputation-validation.png)

Post-imputation, I ran a full skewness audit across all numeric features. Every variable landed in the "normalized" band (|skew| < 0.5).

![Outlier detection and distribution skewness assessment](/images/projects/proj-00/preprocessing/outlier-skewness.png)

## 2.2 Feature Engineering

Raw engagement numbers are not directly comparable — one customer has 40,000 followers and low engagement, another has 400 and high engagement. To build a coherent picture, I scaled the relevant metrics to a 0–1 range and composed them into interpretive scores.

**Composite scores:**

- **`Digital_Engagement_Score`** — mean of scaled engagement rate, ad click rate, brand time, and UGC shares
- **`Cust_Value_Score`** — sum of scaled monthly purchases and average spend
- **`Brand_Rel_Score`** — mean of scaled trust, satisfaction, loyalty, and NPS

**Segmentation:**

- `Eng_Segment` — terciles of engagement rate (Low / Medium / High)
- `Value_Segment` — median split of customer value (Standard / High-Value)
- `Influencer_Tier` — bins on influencer score (Micro / Mid-Tier / Macro)

**Behavioral pathway features:**

- `Eng_Efficiency` = engagement rate ÷ (brand time + 1) — attention quality per minute spent
- `Ugc_Effectiveness` = UGC shares × trust score — does word-of-mouth land on trusted customers
- `Eng_Trust_Conversion` = trust ÷ (brand time + 1) — how efficiently attention becomes affinity
- `Click_Purchase_Efficiency` = purchases ÷ (ad CTR + 1) — how smoothly clicks convert to revenue
- `Loyalty_Resilience` = loyalty × (1 − brand switch) — durable loyalty, penalized by churn risk

**Business outcome projections:**

- `Growth_Potential` = 0.6 × value + 0.2 × loyalty + 0.2 × influencer
- `Profit_Potential` = value × scaled trust

The composite scores were validated by checking their intercorrelations. If they were highly correlated, they'd be measuring the same thing. They weren't:

![Composite scores and their intercorrelations](/images/projects/proj-00/eda/composite-scores.png)

![Correlation matrix of agribusiness social media engagement metrics](/images/projects/proj-00/eda/correlation-matrix.png)

## 2.3 Modeling

Three targets, three model families, one discipline: **never leak the target into the features**.

**Target 1 — Customer Value Score (regression).** I deliberately excluded any feature derived from purchases or spend, since those are components of the target. The valid feature set was customer sentiment and brand relationship.

| Model | R² | RMSE |
|---|---|---|
| **LightGBM Regressor** | **0.829** | **1.023** |
| Random Forest Regressor | 0.801 | 1.105 |
| XGBoost Regressor | 0.766 | 1.197 |

![Relationship between brand relationship score and customer value](/images/projects/proj-00/modeling/brand-rel-vs-value.png)

![Distribution of target variables](/images/projects/proj-00/modeling/target-distributions.png)

**Target 2 — Brand Switch (binary churn classification).** Trained on `Loyalty_Resilience`, `Brand_Rel_Score`, and `Eng_Trust_Conversion`. XGBoost hit 100% accuracy — a red flag I noted rather than celebrated. On a synthetic dataset with three strongly engineered features, that's overfitting, not a real model. Logistic Regression gave the honest baseline: 94.96% accuracy.

**Target 3 — Value Segment (High-Value vs. Standard).** The baseline Random Forest hit 97.56% accuracy with ROC AUC 1.00. The top ten features by importance:

![Top drivers of high-value customer prediction](/images/projects/proj-00/modeling/feature-importance.png)

The finding is unambiguous: **followers, digital engagement, and age** account for roughly 60% of predictive importance. `Brand_Rel_Score` and `Loyalty_Resilience` carry the next tier. Gender, location, and platform are minor — a signal in itself that those aren't the levers that matter.

![ROC curve — baseline model](/images/projects/proj-00/modeling/roc-baseline.png)

To move from prediction to explanation, I ran SHAP analysis on the churn model.

![SHAP summary: feature impact on brand switch](/images/projects/proj-00/modeling/shap-brand-switch.png)

![SHAP force plot: a single high-risk customer](/images/projects/proj-00/modeling/shap-high-risk.png)

The force plot is the useful artifact here — for any individual customer, it shows exactly which features are pushing the model toward "will churn" and by how much. That's the piece that turns a black box into a call-this-customer-today list.

---

# 3. The Business Outcome

## 3.1 Platform Performance

Ranked by aggregate performance across engagement, conversion, spend, and trust:

| Platform | Aggregate score | Engagement | Ad CTR | Monthly purchases | Avg spend (GHS) | Trust |
|---|---|---|---|---|---|---|
| **Instagram** | **0.792** | 4.08 | 2.96 | 5.47 | 1,179 | 5.67 |
| Facebook | 0.625 | 5.00 | 2.00 | 5.29 | 1,079 | 6.18 |
| Twitter | 0.583 | 5.47 | 3.03 | 5.32 | 963 | 4.33 |
| LinkedIn | 0.500 | 4.51 | 2.81 | 4.64 | 1,024 | 5.23 |

The nuance: **no single platform wins on every metric**. Twitter wins raw engagement and click-through. Facebook wins trust. Instagram wins purchases and spend. But when you weight outcomes — which is what the business cares about — **Instagram is the platform that converts attention into money**.

![Platform performance across engagement and purchase metrics](/images/projects/proj-00/eda/platform-performance.png)

![Follower count by social media platform](/images/projects/proj-00/eda/follower-analysis.png)

## 3.2 Urban vs. Rural

I tested five metrics for statistically significant differences between urban and rural customers.

| Metric | Rural | Urban | p-value | Significant? |
|---|---|---|---|---|
| Engagement rate | 4.72 | 4.71 | 0.971 | No |
| Ad click rate | 2.73 | 2.59 | 0.199 | No |
| Monthly purchases | 5.27 | 4.75 | 0.005 | **Yes** |
| Avg spend (GHS) | 1,032 | 1,076 | 0.263 | No |
| Trust score | 5.92 | 4.76 | 0.000 | **Yes** |

The intuition "urban customers engage more" is not supported. Rural customers **trust more and purchase more** from the same platforms. This is a strategic finding: if the brand assumed urban-first marketing, they were leaving rural trust on the table.

![Urban vs rural digital behavior — five metrics with p-values](/images/projects/proj-00/eda/urban-vs-rural.png)

Platform preference also flips by location. Rural customers cluster heavily on LinkedIn (50.8%). Urban customers are more distributed, with Twitter at 21.5% versus 11.1% for rural.

![Platform preference by location](/images/projects/proj-00/eda/platform-by-location.png)

## 3.3 Customer Segmentation

Three segmentation axes were computed:

**Engagement** (equal thirds):

- High: 33% — actively engaging with content
- Medium: 34%
- Low: 34% — a third of the customer base is effectively dormant

**Value** (median split): 50.4% Standard, 49.6% High-Value. The high-value half averages **6.60 purchases/month** and **GHS 1,355 spend**, versus 3.51 purchases and GHS 754 for the standard half.

**Influencer tier**: 33% Micro, 31% Mid-Tier, 36% Macro. Roughly a third of customers have outsize reach.

![Customer segmentation across engagement, value, and influencer tiers](/images/projects/proj-00/eda/segmentation.png)

**High-potential customers** — defined as top 25% on both growth and profitability potential — represent **105 customers (15.1%)**. Their projected monthly revenue contribution is **GHS 1,291,567**. Every marketing decision should ask: does this help or hurt the 105?

![Business outcomes: growth and profitability potential](/images/projects/proj-00/eda/business-outcomes.png)

## 3.4 Recommendations

1. **Shift spend toward Instagram**, which produces the highest purchase frequency and average spend. Keep Twitter for top-of-funnel reach and Facebook for trust-building. Treat LinkedIn as a rural-reach channel, not a general one.

2. **Build a retention playbook around the 370 churn-flagged customers.** The SHAP force plot makes each one's risk explainable. `Loyalty_Resilience` is the top signal — low-resilience customers should be the first call.

3. **Activate the top 15% potential segment with an engagement-first campaign.** A simulated 15% engagement boost on the high-potential segment projects a **GHS 131.58 uplift per customer**. That's conservative — the model only captures a partial pass-through from engagement to value.

4. **Stop treating urban and rural as one audience.** Their engagement is identical; their trust and purchase behavior is not. Different message architecture per region.

---

# 4. Engineering Notes

- **Full pipeline in one notebook** (`notebooks/Enhancing_Digital_Engagement_for_Agribusiness_Growth.ipynb`), structured as: load → clean → validate → impute → engineer → model → interpret.
- **Reproducibility:** `RANDOM_SEED = 42` throughout; dependencies pinned in `environment.yml`, `pyproject.toml`, and `uv.lock`.
- **Data loading** is abstracted into `src/data/load_data.py` so the notebook is not hard-coded to a local path.
- **Outputs are organized by phase** (`01-data-preprocessing-and-validation/`, `02-exploratory-data-analysis/`, `03-modeling-and-predictions/`) so the notebook reads like a report, not a scratchpad.
- **Known limitation:** the churn and value-segment classifiers hit suspiciously high accuracy on this synthetic dataset. The honest baseline is Logistic Regression at ~95%. Real production deployment would require a held-out dataset with genuine class imbalance.
