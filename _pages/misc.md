---
layout: page
title: misc
permalink: /misc/
nav: true
nav_order: 4
---

<style>
  .misc-compact section + section {
    margin-top: 1.4rem;
  }
  .misc-compact h2 {
    margin: 0 0 0.5rem;
    padding-bottom: 0.3rem;
    font-size: 1.3rem;
    font-weight: 600;
    border-bottom: 1px solid var(--global-divider-color, #ddd);
  }
  .misc-compact ul {
    margin: 0;
    padding-left: 1.3rem;
  }
  .misc-compact li {
    margin-bottom: 0.5rem;
    line-height: 1.4;
  }
  .misc-compact .item-details {
    display: block;
    font-size: 0.9rem;
  }
  .misc-compact .reviewing-list {
    padding-left: 0;
    list-style: none;
  }
</style>

Talks, awards, and professional service that complement my research and teaching.

<div class="misc-compact">
  {% for section in site.data.misc %}
    <section>
      <h2>{{ section.title | escape }}</h2>

      {% if section.title == "Reviewing Duties" %}
        {% assign roles = section.items | group_by: "role" %}
        <ul class="reviewing-list">
          {% for role in roles %}
            <li>
              <strong>{{ role.name | escape }}:</strong>
              {{ role.items | map: "venue" | join: ", " | escape }}
            </li>
          {% endfor %}
        </ul>
      {% else %}
        <ul>
          {% for item in section.items %}
            <li>
              <strong>{{ item.title | escape }}</strong>
              <span class="item-details">
                {{ item.venue | default: item.issuer | escape }}
                · {{ item.date | default: item.year | escape }}
                {% if item.linkHref %}
                  · <a href="{{ item.linkHref | escape }}">{{ item.linkLabel | default: "Link" | escape }}</a>
                {% endif %}
              </span>
            </li>
          {% endfor %}
        </ul>
      {% endif %}
    </section>
  {% endfor %}
</div>