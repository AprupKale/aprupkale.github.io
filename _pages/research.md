---
layout: page
title: research
permalink: /research/
nav: true
nav_order: 1
---

<style>
  .research-compact section + section {
    margin-top: 0.8rem;
    padding-top: 0.8rem;
    border-top: 1px solid var(--global-divider-color, #ddd);
  }
  .research-compact h2 {
    margin: 0 0 0.25rem;
    font-size: 1.15rem;
    font-weight: 600;
  }
  .research-compact p {
    margin: 0;
    line-height: 1.4;
  }
  .research-compact .tags {
    margin-top: 0.2rem;
    font-size: 0.9rem;
    font-style: italic;
  }
</style>

My current research focus is in quantum algorithms. I previously also worked on fair division and programming language implementation.

<div class="research-compact">
  {% for item in site.data.research %}
    <section>
      <h2>{{ item.title | escape }}</h2>
      <p>{{ item.description | escape }}</p>
      <p class="tags">{{ item.tags | join: " · " | escape }}</p>
    </section>
  {% endfor %}
</div>
