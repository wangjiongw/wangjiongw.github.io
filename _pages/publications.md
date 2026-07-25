---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% include base_path %}

{% if site.author.googlescholar %}
  <p class="page__lead">Selected publications, datasets, benchmarks, and project links. Full citation history is available on <a href="{{ site.author.googlescholar }}">Google Scholar</a>.</p>
{% else %}
  <p class="page__lead">Selected publications, datasets, benchmarks, and project links.</p>
{% endif %}

<section class="publication-archive" aria-labelledby="publications-heading">
  <h2 id="publications-heading">Publications</h2>
  {% assign all_publications = site.publications | sort: "date" | reverse %}
  {% assign current_year = "" %}
  {% for publication in all_publications %}
    {% assign publication_year = publication.date | date: "%Y" %}
    {% if publication_year != current_year %}
      {% assign current_year = publication_year %}
      <h3 class="research-year">{{ current_year }}</h3>
    {% endif %}
    {% include publication-card.html publication=publication %}
  {% endfor %}
</section>
