---
layout: archive
title: "Research"
excerpt: "Complete research archive — peer-reviewed papers, preprints, open benchmarks, and BibTeX citations."
permalink: /research/
show_title: false
redirect_from:
  - /publications/
  - /publications
  - /projects/
  - /projects
---

{% include base_path %}

<section class="er-archive-head" aria-labelledby="research-page-title">
  <div class="er-archive-head__row">
    <div>
      <p class="er-eyebrow">Complete Archive</p>
      <h1 id="research-page-title" class="er-page-header__title">Research</h1>
    </div>
    {% if site.author.googlescholar %}
      <a class="er-btn er-btn--ghost" href="{{ site.author.googlescholar }}" target="_blank" rel="noopener">
        Google Scholar
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5"></path></svg>
      </a>
    {% endif %}
  </div>

  <p class="er-page-header__lead">
    All {{ site.publications.size }} peer-reviewed papers and preprints across agentic systems, multimodal foundation models, and real-world perception, with complete author lists and one-click BibTeX.
  </p>

  <div class="er-filter-bar" role="toolbar" aria-label="Filter research papers" data-filter-group="publications">
    <button type="button" class="er-filter-btn is-active" data-filter="all">All ({{ site.publications.size }})</button>
    <button type="button" class="er-filter-btn" data-filter="core">First &amp; Core Author</button>
    <button type="button" class="er-filter-btn" data-filter="agents">Agentic Systems</button>
    <button type="button" class="er-filter-btn" data-filter="multimodal">Multimodal AI</button>
    <button type="button" class="er-filter-btn" data-filter="perception">3D &amp; Vision</button>
  </div>
</section>

<div class="er-pub-archive" data-filter-target="publications">
  {% assign all_publications = site.publications | sort: "date" | reverse %}
  {% assign current_year = "" %}
  {% for publication in all_publications %}
    {% if publication.year %}{% assign pub_year = publication.year | append: "" %}{% else %}{% assign pub_year = publication.date | date: "%Y" %}{% endif %}
    {% if pub_year != current_year %}
      {% unless forloop.first %}</div></section>{% endunless %}
      {% assign current_year = pub_year %}
      <section class="er-year-group" data-year-group="{{ current_year }}">
        <h2 class="er-year-group__heading">{{ current_year }}</h2>
        <div class="er-pub-panel">
    {% endif %}
    {% include publication-card.html publication=publication show_role=true %}
    {% if forloop.last %}</div></section>{% endif %}
  {% endfor %}
</div>
