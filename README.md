# Jiwoon Oh — Data Science & Data Engineering

I use data to answer business questions. I am based in South Korea and open to remote data science and data engineering roles.

**Site:** https://jiwoon-oh.github.io/portfolio/ · **Email:** [jiwoonds@gmail.com](mailto:jiwoonds@gmail.com)

## Projects

Each study links its findings to code, validation results and limitations.

<table>
<tr>
<td width="240" valign="middle"><a href="https://jiwoon-oh.github.io/portfolio/projects/power-demand/"><img width="220" src="assets/thumbs/power-demand.webp" alt="Hourly prediction rows inserted on first run and replay"></a></td>
<td valign="middle">

> Can one failed operating day be recovered without duplicating forecasts?

**Replaying a Day-Ahead Power Forecast** · Airflow, PostgreSQL and dbt on AWS. Processed 730 days and verified a duplicate-free one-day replay.<br>
[Case study](https://jiwoon-oh.github.io/portfolio/projects/power-demand/) · [Code](https://github.com/jiwoon-oh/power-demand)

</td>
</tr>
<tr>
<td width="240" valign="middle"><a href="https://github.com/jiwoon-oh/lol-project"><img width="220" src="assets/thumbs/lol.webp" alt="Retro computer, handheld console, joystick and cassette tapes under pink and blue light"></a></td>
<td valign="middle">

> Across 55 held-out games, the opponent’s actual pick appeared in the top five on 63.5% of pick turns. The baseline reached 41.6%.

**Esports Draft Recommendation** · *Predictive · Simulation* — Hierarchical Elastic Net/Ridge GLM, LightGBM Ranking, Monte Carlo Simulation, Time-Split Validation<br>
[Case study](https://jiwoon-oh.github.io/portfolio/projects/lol-draft/) · [Code](https://github.com/jiwoon-oh/lol-project)

</td>
</tr>
<tr>
<td width="240" valign="middle"><a href="https://github.com/jiwoon-oh/dunnhumby-campaign-response"><img width="220" src="assets/thumbs/campaign.webp" alt="Shopper putting bread into a grocery cart"></a></td>
<td valign="middle">

> How does a retailer’s choice of campaign recipients affect what we can infer about spending?

**Campaign Response Heterogeneity** · *Panel · Fixed effects* — Two-way Fixed Effects, Clustered SE, Lead-Effect Testing, BH-FDR<br>
[Case study](https://jiwoon-oh.github.io/portfolio/projects/dunnhumby-customer/case2/) · [Code](https://github.com/jiwoon-oh/dunnhumby-campaign-response)

</td>
</tr>
<tr>
<td width="240" valign="middle"><a href="https://github.com/jiwoon-oh/seoul-closure-risk"><img width="220" src="assets/thumbs/seoul.webp" alt="Seoul shopping street lined with shop signs"></a></td>
<td valign="middle">

> If support follows a net-decline ranking, does it rank risk, or size?

**Seoul Closure Risk** · *Observational · Matching* — Propensity Score Matching, Stratified ATT, Cluster Bootstrap, Gradient Boosting  
[Case study](https://jiwoon-oh.github.io/portfolio/projects/seoul-closure-risk/) · [Code](https://github.com/jiwoon-oh/seoul-closure-risk)

</td>
</tr>
<tr>
<td width="240" valign="middle"><a href="https://github.com/jiwoon-oh/dunnhumby-revenue-concentration"><img width="220" src="assets/thumbs/revenue.webp" alt="Fruit display with price signs in a grocery store"></a></td>
<td valign="middle">

> Is revenue growth coming from the heavy spenders everyone watches?

**Revenue Concentration** · *Descriptive · Predictive* — Lorenz/Gini, Wilcoxon/Mann-Whitney, Bootstrap CI, Logistic vs RF/SHAP  
[Case study](https://jiwoon-oh.github.io/portfolio/projects/dunnhumby-customer/case1/) · [Code](https://github.com/jiwoon-oh/dunnhumby-revenue-concentration)

</td>
</tr>
<tr>
<td width="240" valign="middle"><a href="https://github.com/jiwoon-oh/fastfood-promotion-ab-test"><img width="220" src="assets/thumbs/fastfood.webp" alt="Burger and fries on a plate beside a glass of beer"></a></td>
<td valign="middle">

> Three promotions ran side by side. Can the data name a winner, or only a loser?

**Fast-Food Promotion Comparison** · *Group comparison* — ANOVA, Tukey HSD, Levene/Shapiro, Effect Size  
[Case study](https://jiwoon-oh.github.io/portfolio/projects/ab-test-fastfood/) · [Code](https://github.com/jiwoon-oh/fastfood-promotion-ab-test)

</td>
</tr>
</table>

## About this repository

The site is plain HTML and CSS (`index.html`, `projects/`, `assets/`), with one short script (`assets/motion.js`) for the number count-up on the case studies and the project image preview on the landing page.
