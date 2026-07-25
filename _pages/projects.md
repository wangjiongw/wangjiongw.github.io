---
layout: archive
title: "Projects"
permalink: /projects/
author_profile: true
---

{% include base_path %}

<p class="page__lead">Research artifacts spanning AI4Earth agents, multimodal foundation models, and real-world perception datasets. Each card prioritizes what exists, what I contributed, and where to try or inspect it.</p>

<div class="project-archive">
  {% assign ordered_projects = site.projects | sort: "date" | reverse %}
  {% for project in ordered_projects %}
    {% include project-card.html project=project %}
  {% endfor %}
</div>
