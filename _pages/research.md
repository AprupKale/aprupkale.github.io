---
layout: page
title: research
permalink: /research/
nav: true
nav_order: 1
---

My current research focus is in quantum algorithms. I previously also worked on fair division and programming language implementation.

{% for item in site.data.research %}
### {{ item.title }}

**{{ item.status }}**

{{ item.description }}

_{{ item.tags | join: " · " }}_

{% endfor %}
