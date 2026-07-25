---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
show_title: false
---

{% include base_path %}

<section class="publication-archive" aria-labelledby="publications-heading">
  <header class="publication-archive__heading">
    <h1 id="publications-heading">Selected Publications</h1>
    {% if site.author.googlescholar %}
      <span aria-hidden="true">|</span>
      <a href="{{ site.author.googlescholar }}">Full List</a>
    {% endif %}
  </header>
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
