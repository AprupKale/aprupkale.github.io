---
layout: page
title: teaching
permalink: /teaching/
nav: true
nav_order: 3
---

I have taught (and continue teaching) courses in introductory Computer Science, Algorithm Design, and Machine Learning and Artificial Intelligence as an undergraduate part-time TA.

{% for course in site.data.teaching %}
### {{ course.code }} · {{ course.title }}

_{{ course.term }}_

{{ course.description }}

{% endfor %}
