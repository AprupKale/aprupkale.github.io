---
layout: page
title: misc
permalink: /misc/
nav: true
nav_order: 4
---

Talks, awards, and professional service that complement my research and teaching.

{% for section in site.data.misc %}
## {{ section.title }}

{% for item in section.items %}
{% if item.title %}**{{ item.title }}**{% else %}**{{ item.role }} · {{ item.venue }}**{% endif %}

{% if item.title %}{% if item.venue %}{{ item.venue }}{% elsif item.issuer %}{{ item.issuer }}{% endif %}<br>
{% endif %}_{% if item.date %}{{ item.date }}{% else %}{{ item.year }}{% endif %}_

{% if item.linkHref %}[{{ item.linkLabel }}]({{ item.linkHref }}){% endif %}

{% endfor %}
{% endfor %}
