---
layout: archive
title: "CV"
excerpt: "Curriculum Vitae of Jiong Wang — Ph.D. Candidate at Fudan University & Shanghai AI Laboratory."
permalink: /cv/
show_title: false
redirect_from:
  - /resume
  - /resume/
---

{% include base_path %}
{% include cv-pdf-url.html %}
{% assign home = site.data.home %}

<div class="er-cv">
  <header class="er-cv__hero-card">
    <div class="er-cv__hero-main">
      <img class="er-cv__avatar" src="{{ base_path }}/images/{{ site.author.avatar }}" alt="Portrait of {{ site.name }}" width="82" height="82" decoding="async">
      <div class="er-cv__identity">
        <div class="er-cv__title-row">
          <h1 class="er-cv__name">{{ site.name }}</h1>
          <span class="er-status-pill er-status-pill--compact er-no-print">
            <span class="er-status-pill__dot" aria-hidden="true"></span>
            <span>Expected Ph.D. 2027</span>
          </span>
        </div>
        <p class="er-cv__subtitle">Ph.D. Candidate · Fudan University &amp; Shanghai AI Laboratory</p>
        <p class="er-cv__contact">
          <span>{{ site.author.location }}</span>
          <span aria-hidden="true">·</span>
          {% if site.author.personal_email and site.author.personal_email != "" %}
            <a href="mailto:{{ site.author.personal_email }}">{{ site.author.personal_email }}</a>
            <span aria-hidden="true">·</span>
          {% endif %}
          <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
          <span aria-hidden="true">·</span>
          <a href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener">github.com/{{ site.author.github }}</a>
        </p>
      </div>
    </div>

    <div class="er-cv__actions er-no-print">
      {% if cv_pdf_url != "" %}
        <a class="er-btn er-btn--primary" href="{{ cv_pdf_url | prepend: base_path }}" target="_blank" rel="noopener">
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3v10m0 0l-3.5-3.5M10 13l3.5-3.5M4 16.5h12"></path></svg>
          Download PDF
        </a>
      {% endif %}
      <button type="button" class="er-btn {% if cv_pdf_url != '' %}er-btn--ghost{% else %}er-btn--primary{% endif %}" onclick="window.print()">
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7V3h10v4M5 14H3.5A1.5 1.5 0 0 1 2 12.5v-4A1.5 1.5 0 0 1 3.5 7h13A1.5 1.5 0 0 1 18 8.5v4a1.5 1.5 0 0 1-1.5 1.5H15m-10-3h10v6H5v-6z"></path></svg>
        Print / Save PDF
      </button>
    </div>
  </header>

  <nav class="er-cv__toc er-no-print" aria-label="CV sections">
    <a href="#cv-focus">Research Focus</a>
    <a href="#cv-education">Education</a>
    <a href="#cv-experience">Experience</a>
    <a href="#cv-publications">Publications</a>
    <a href="#cv-service">Service &amp; Teaching</a>
  </nav>

  <section class="er-cv__section" aria-labelledby="cv-focus">
    <h2 id="cv-focus" class="er-cv__section-title">Research &amp; Engineering Focus</h2>
    <div class="er-domain-grid">
      <div class="er-domain-card">
        <span class="er-domain-card__tag">01 · Agents</span>
        <h3>Agentic Systems &amp; RAG</h3>
        <p>Knowledge orchestration, literature &amp; experience RAG, self-evolving multi-agent loops, L4 scientific paper reproduction.</p>
      </div>
      <div class="er-domain-card">
        <span class="er-domain-card__tag">02 · MLLMs</span>
        <h3>Multimodal Foundation Models</h3>
        <p>2D + 3D instruction-tuning datasets, modality-extensible LLM frameworks, and unified evaluation suites.</p>
      </div>
      <div class="er-domain-card">
        <span class="er-domain-card__tag">03 · Vision</span>
        <h3>Real-World 3D Perception</h3>
        <p>Synchronized multi-view capture, semi-automated annotation &amp; error detection, WSOL, and low-level HDR vision.</p>
      </div>
      <div class="er-domain-card">
        <span class="er-domain-card__tag">04 · Impact</span>
        <h3>AI4Science &amp; Open Data</h3>
        <p>Large-scale open datasets &amp; benchmarks (11M+ frames, 2.46M papers, 5+ PB climate workflows) with public code &amp; weights.</p>
      </div>
    </div>
  </section>

  <section class="er-cv__section" aria-labelledby="cv-education">
    <h2 id="cv-education" class="er-cv__section-title">Education</h2>
    <div class="er-timeline-cards">
      <article class="er-timeline-card">
        <p class="er-timeline__period">2023 – Expected 2027</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>Ph.D. Candidate</h3>
              <p class="er-timeline__org">Fudan University &amp; Shanghai AI Laboratory</p>
            </div>
            <div class="er-logo-group" aria-label="Affiliated institutions">
              <span class="er-logo-chip"><img class="er-logo-img--square" src="{{ base_path }}/images/institutions/fudan.svg" width="24" height="24" alt="Fudan University logo" decoding="async"></span>
              <span class="er-logo-chip"><img class="er-logo-img--shlab" src="{{ base_path }}/images/institutions/shanghai-ai-lab.webp" width="128" height="16" alt="Shanghai AI Laboratory logo" decoding="async"></span>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Advising:</strong> Prof. Tao Chen; mentored by <a href="http://leibai.site/" target="_blank" rel="noopener">Dr. Lei Bai</a></p>
        </div>
      </article>

      <article class="er-timeline-card">
        <p class="er-timeline__period">2021 – 2023</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>M.Phil. in Computer and Information Engineering</h3>
              <p class="er-timeline__org">The Chinese University of Hong Kong, Shenzhen</p>
            </div>
            <div class="er-logo-group">
              <span class="er-logo-chip"><img src="{{ base_path }}/images/institutions/cuhk-shenzhen.png" width="136" height="20" alt="CUHK-Shenzhen logo" loading="lazy" decoding="async"></span>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Advisors:</strong> Prof. David Zhang Dapeng and Prof. Ruimao Zhang</p>
        </div>
      </article>

      <article class="er-timeline-card">
        <p class="er-timeline__period">2015 – 2020</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>B.S. in Electronic Engineering</h3>
              <p class="er-timeline__org">The Chinese University of Hong Kong</p>
            </div>
            <div class="er-logo-group">
              <span class="er-logo-chip"><img src="{{ base_path }}/images/institutions/cuhk.jpg" width="132" height="23" alt="CUHK logo" loading="lazy" decoding="async"></span>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Advisor:</strong> <a href="http://www.ee.cuhk.edu.hk/~hsli/" target="_blank" rel="noopener">Prof. Hongsheng Li</a></p>
        </div>
      </article>
    </div>
  </section>

  <section class="er-cv__section" aria-labelledby="cv-experience">
    <h2 id="cv-experience" class="er-cv__section-title">Research &amp; Industry Experience</h2>
    <div class="er-timeline-cards">
      <article class="er-timeline-card">
        <p class="er-timeline__period">2023 – Present</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>Research Intern</h3>
              <p class="er-timeline__org">Shanghai AI Laboratory</p>
            </div>
            <div class="er-logo-group">
              <span class="er-logo-chip"><img class="er-logo-img--shlab" src="{{ base_path }}/images/institutions/shanghai-ai-lab.webp" width="128" height="16" alt="Shanghai AI Laboratory logo" loading="lazy" decoding="async"></span>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Focus:</strong> Scientific knowledge orchestration, literature &amp; experience RAG, self-evolving multi-agent systems (EarthLink, Agents-K1), and multimodal foundation models (LAMM)</p>
          <p class="er-timeline__detail"><strong>Advisor:</strong> <a href="http://leibai.site/" target="_blank" rel="noopener">Dr. Lei Bai</a></p>
        </div>
      </article>

      <article class="er-timeline-card">
        <p class="er-timeline__period">2022 – 2023</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>Research Intern</h3>
              <p class="er-timeline__org">Turing Lab, Tencent Group</p>
            </div>
            <div class="er-logo-group">
              <span class="er-logo-chip"><img src="{{ base_path }}/images/institutions/tencent.png" width="88" height="26" alt="Tencent logo" loading="lazy" decoding="async"></span>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Focus:</strong> Real-world 3D human motion perception and large-scale multi-view benchmarking (FreeMan)</p>
          <p class="er-timeline__detail"><strong>Advisor:</strong> <a href="https://scholar.google.com/citations?user=gMbAGbMAAAAJ" target="_blank" rel="noopener">Dr. Junle Wang</a></p>
        </div>
      </article>

      <article class="er-timeline-card">
        <p class="er-timeline__period">2020 – 2021</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>Computer Vision Researcher</h3>
              <p class="er-timeline__org">Tetras.ai, SenseTime Group</p>
            </div>
            <div class="er-logo-group">
              <span class="er-logo-chip"><img src="{{ base_path }}/images/institutions/sensetime.png" width="96" height="27" alt="SenseTime logo" loading="lazy" decoding="async"></span>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Focus:</strong> Low-level vision and computational photography algorithms</p>
          <p class="er-timeline__detail"><strong>Advisors:</strong> <a href="https://sites.google.com/view/dongqingzou/" target="_blank" rel="noopener">Dr. Dongqing Zou</a> and <a href="https://zhangyulb.github.io/" target="_blank" rel="noopener">Dr. Yu Zhang</a></p>
        </div>
      </article>

      <article class="er-timeline-card">
        <p class="er-timeline__period">2018 – 2020</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>Research Intern</h3>
              <p class="er-timeline__org">SenseTime Research</p>
            </div>
            <div class="er-logo-group">
              <span class="er-logo-chip"><img src="{{ base_path }}/images/institutions/sensetime.png" width="96" height="27" alt="SenseTime logo" loading="lazy" decoding="async"></span>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Focus:</strong> Model compression and RL-based exposure bracketing for HDR imaging (EBSNet)</p>
          <p class="er-timeline__detail"><strong>Advisor:</strong> <a href="https://sites.google.com/view/dongqingzou/" target="_blank" rel="noopener">Dr. Dongqing Zou</a></p>
        </div>
      </article>

      <article class="er-timeline-card">
        <p class="er-timeline__period">Summer 2018</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>Undergraduate Research Assistant</h3>
              <p class="er-timeline__org">The Chinese University of Hong Kong</p>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Focus:</strong> Algorithm research and deep model training · <strong>Advisor:</strong> <a href="http://www.ee.cuhk.edu.hk/~hsli/" target="_blank" rel="noopener">Prof. Hongsheng Li</a></p>
        </div>
      </article>

      <article class="er-timeline-card">
        <p class="er-timeline__period">Summer 2017</p>
        <div class="er-timeline__body">
          <div class="er-timeline__top">
            <div>
              <h3>Undergraduate Research Assistant</h3>
              <p class="er-timeline__org">The Chinese University of Hong Kong</p>
            </div>
          </div>
          <p class="er-timeline__detail"><strong>Focus:</strong> Voice activity detection · <strong>Advisor:</strong> <a href="https://www.ee.cuhk.edu.hk/~tanlee/" target="_blank" rel="noopener">Prof. Tan Lee</a></p>
        </div>
      </article>
    </div>
  </section>

  <section class="er-cv__section" aria-labelledby="cv-publications">
    <div class="er-cv__section-head">
      <h2 id="cv-publications" class="er-cv__section-title">Publications</h2>
      <a class="er-section__more er-no-print" href="{{ '/research/' | prepend: base_path }}">Filter &amp; BibTeX archive &rarr;</a>
    </div>
    {% assign cv_publications = site.publications | sort: "date" | reverse %}
    <ol class="er-cv__pub-panel">
      {% for publication in cv_publications %}
        {% if publication.year %}{% assign pub_year = publication.year %}{% else %}{% assign pub_year = publication.date | date: "%Y" %}{% endif %}
        <li class="er-cv__pub-item">
          <span class="er-cv__pub-year">{{ pub_year }}</span>
          <div class="er-cv__pub-body">
            <h3><a href="{{ publication.url | prepend: base_path }}">{{ publication.title }}</a></h3>
            {% if publication.authors %}
              <p class="er-cv__pub-authors">{% include author-list.html authors=publication.authors %}</p>
            {% endif %}
            <p class="er-cv__pub-meta">
              <span class="er-venue-badge{% if publication.venue contains 'CVPR' or publication.venue contains 'NeurIPS' or publication.venue contains 'ECCV' %} er-venue-badge--accent{% endif %}">{{ publication.venue }}</span>
              {% if publication.links %}
                {% for link in publication.links limit:4 %}
                  <a href="{{ link.url }}" target="_blank" rel="noopener">{{ link.label }}</a>
                {% endfor %}
              {% endif %}
            </p>
          </div>
        </li>
      {% endfor %}
    </ol>
  </section>

  <section class="er-cv__section er-cv__two-col" aria-labelledby="cv-service">
    <div class="er-surface-panel er-cv-mini-panel">
      <h2 id="cv-service" class="er-panel-title">Academic Service</h2>
      <ul class="er-clean-list">
        {% for item in home.service %}
          <li>{{ item }}</li>
        {% endfor %}
      </ul>
    </div>

    <div class="er-surface-panel er-cv-mini-panel">
      <h2 id="cv-teaching" class="er-panel-title">Teaching</h2>
      {% assign cv_teaching = site.teaching | sort: "date" | reverse %}
      <ul class="er-clean-list">
        {% for course in cv_teaching %}
          <li>
            <strong>{{ course.title }}</strong> ({{ course.date | date: "%Y" }})<br>
            <span class="er-muted">{{ course.type }} · {{ course.venue }}</span>
          </li>
        {% endfor %}
      </ul>
    </div>
  </section>
</div>
