---
layout: page
title: teaching
permalink: /teaching/
nav: true
nav_order: 3
---

<style>
  .teaching-compact section + section {
    margin-top: 0.7rem;
    padding-top: 0.7rem;
    border-top: 1px solid var(--global-divider-color, #ddd);
  }
  .teaching-compact h2 {
    margin: 0 0 0.15rem;
    font-size: 1.1rem;
    font-weight: 600;
    line-height: 1.4;
  }
  .teaching-compact .term {
    display: block;
    font-size: 0.9rem;
    font-style: italic;
  }
  .teaching-compact p {
    margin: 0.2rem 0 0;
    line-height: 1.4;
  }
</style>

I have taught courses in introductory Computer Science, Algorithm Design, and Machine Learning and Artificial Intelligence as an undergraduate part-time TA.

<div class="teaching-compact">
  {% for course in site.data.teaching %}
    <section>
      <h2>{{ course.code | escape }} · {{ course.title | escape }}</h2>
      <span class="term">{{ course.term | escape }}</span>
      <p>{{ course.description | escape }}</p>
    </section>
  {% endfor %}
</div>
