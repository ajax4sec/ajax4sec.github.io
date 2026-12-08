---
layout: default
permalink: /
title: ''
description: Xiangkun Jia is an Associate Professor at ISCAS, working on program analysis, fuzzing, patch analysis, and software supply chain security.
redirect_from:
  - /about/
  - /about.html
---
<div class="container">
  <section class="hero" id="about-me" aria-labelledby="profile-name">
    <div class="hero-copy">
      <p class="eyebrow">Software security &amp; engineering</p>
      <h1 id="profile-name">Xiangkun Jia <span lang="zh-CN">贾相堃</span></h1>
      <p class="hero-role">Associate Professor</p>
      <p class="hero-affiliation">Institute of Software, Chinese Academy of Sciences</p>
      <p class="hero-intro">I study how to understand software behavior, discover vulnerabilities, and assess security risks through <strong>program analysis</strong>, <strong>fuzzing</strong>, and <strong>patch and software supply chain analysis</strong>. My work is supported by NSFC, CAS, and industry partners including Huawei and Ant Group.</p> 
      <p class="hero-bio">I obtained my B.E. degree in Information Security from Harbin Institute of Technology (HIT) in 2012. During college, I was transferred to Feng Chia University (Taiwan) in 2010. I obtained my Ph.D. degree from the TCA lab at <a href="http://english.is.cas.cn/"> Institute of Software Chinese Academy of Sciences (ISCAS) </a> in 2012-2018, was co-advised by Professor <a href="https://people.ucas.ac.cn/~purui"> Purui Su </a> and Professor <a href="https://casad.cas.cn/ysxx2022/ysmd/xxjs/201911/t20191121_4724697.html"> Dengguo Feng </a>. After, I worked as a Postdoc at the Software Systems Security lab headed by Professor <a href="https://faculty.ist.psu.edu/wu/">Dinghao Wu</a> in The Pennsylvania State University (PSU) in 2018-2019.</p>
      <div class="profile-links" aria-label="Profile links">
        <!-- <a class="button button-primary" href="mailto:{{ site.author.email }}">Email me <span aria-hidden="true">↗</span></a> -->
        <a class="text-link" href="{{ '/publications/' | relative_url }}">Publications <span aria-hidden="true">→</span></a>
        {% if site.author.github and site.author.github != '' %}<a class="text-link" href="https://github.com/{{ site.author.github }}">GitHub <span aria-hidden="true">↗</span></a>{% endif %}
        {% if site.author.googlescholar and site.author.googlescholar != '' %}<a class="text-link" href="{{ site.author.googlescholar }}">Google Scholar <span aria-hidden="true">↗</span></a>{% endif %}
        {% if site.author.dblp and site.author.dblp != '' %}<a class="text-link" href="{{ site.author.dblp }}">DBLP <span aria-hidden="true">↗</span></a>{% endif %}
        {% if site.author.cv and site.author.cv != '' %}<a class="text-link" href="{{ site.author.cv | relative_url }}">CV <span aria-hidden="true">↗</span></a>{% endif %}
      </div>
    </div>
    <figure class="hero-photo">
      <img src="{{ site.author.avatar | relative_url }}" alt="Portrait of Xiangkun Jia" width="916" height="1176" fetchpriority="high">
      <figcaption>{{ site.author.location }}</figcaption>
    </figure>
  </section>

  <!-- <details class="background-details">
    <summary>Academic background &amp; affiliations <span class="details-hint">Education, experience, and memberships</span></summary>
    <div class="background-content">
      <p>I received my Ph.D. from the TCA lab at ISCAS, where I studied from 2012 to 2018, advised by <a href="https://people.ucas.ac.cn/~purui">Prof. Purui Su</a> and <a href="https://casad.cas.cn/ysxx2022/ysmd/xxjs/201911/t20191121_4724697.html">Prof. Dengguo Feng</a>. From 2018 to 2019, I was a postdoctoral researcher in the Software Systems Security Lab at The Pennsylvania State University, working with <a href="https://faculty.ist.psu.edu/wu/">Prof. Dinghao Wu</a>.</p>
      <p>I received my B.E. in Information Security from Harbin Institute of Technology in 2012 and studied at Feng Chia University in Taiwan in 2010. I am a CCF Senior Member and a member of CAAI, ACM, and IEEE.</p>
    </div>
  </details> -->

  <section class="content-section research-section" id="research" aria-labelledby="research-title">
    <div class="section-heading">
      <h2 id="research-title">Research directions</h2>
      <!-- <p>Understanding software. Improving security.</p> -->
    </div>
    <div class="research-grid">
      {% for area in site.data.research %}
      <article class="research-area">
        <span class="research-number" aria-hidden="true">{{ area.number }}</span>
        <h3>{{ area.title }}</h3>
        <p>{{ area.description }}</p>
        <a href="{{ '/publications/' | relative_url }}?topic={{ area.topic }}">Related work <span aria-hidden="true">→</span><span class="visually-hidden"> in {{ area.title }}</span></a>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="content-section" id="publications" aria-labelledby="selected-title">
    <span class="legacy-anchor" id="-publications" aria-hidden="true"></span>
    <div class="section-heading">
      <div><h2 id="selected-title">Selected publications</h2>
      <!-- <p>Representative work across my research interests.</p>-->
      </div> 
      <a class="text-link section-action" href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">→</span></a>
    </div>
    <div class="publication-list">
      {% assign selected_papers = site.data.publications | where: 'selected', true %}
      {% for paper in selected_papers %}{% include publication.html paper=paper %}{% endfor %}
    </div>
    <p class="author-note"><sup>*</sup> Corresponding author.</p>
  </section>

  {% if site.data.news.size > 0 %}
  <section class="content-section news-section" id="news" aria-labelledby="news-title">
    <div class="section-heading"><h2 id="news-title">News</h2></div>
    <ul class="news-list">
      {% assign news_items = site.data.news | sort: 'date' | reverse %}
      {% for item in news_items limit: 5 %}
      <li><time datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: '%b %Y' }}</time><span>{% if item.url and item.url != '' %}<a href="{{ item.url }}">{{ item.text | escape }}</a>{% else %}{{ item.text | escape }}{% endif %}</span></li>
      {% endfor %}
    </ul>
  </section>
  {% endif %}

  <section class="content-section services-section" id="academic-services" aria-labelledby="services-title">
    <span class="legacy-anchor" id="-academic-services" aria-hidden="true"></span>
    <div class="section-heading"><h2 id="services-title">Academic services</h2></div>
    <div class="service-row">
      <h3>Program committees</h3>
      <div>
        <ul class="committee-list">
          <li><strong>ACM CCS</strong><span>2026, 2025, 2024, 2019</span></li>
          <li><strong>USENIX Security</strong><span>2027, 2026, 2024</span></li>
          <li><strong>NDSS</strong><span>2027, 2026</span></li>
          <li><strong>FC</strong><span>2026, 2025</span></li>
          <li><strong>ACNS</strong><span>2026, 2023</span></li>
          <li><strong>RAID</strong><span>2026, 2017</span></li>
          <li><strong>AsiaCCS</strong><span>2025, 2021</span></li>
          <li><strong>FUZZING</strong><span>2025</span></li>
          <li><strong>ASE</strong><span>2024</span></li>
          <li><strong>SANER</strong><span>2024</span></li>
        </ul>
        <p class="service-note">ACM CCS 2025 Top Reviewer</p>
      </div>
    </div>
    <div class="service-row"><h3>Editorial service</h3><p>Youth Editor, <em>Chinese Journal of Network and Information Security</em> and <em>Journal of Cybersecurity</em>.</p></div>
    <div class="service-row"><h3>Journal reviewing</h3><p>IEEE TIFS, IEEE TDSC, IEEE TNSM, ACM TOSEM, IEEE TSE, Elsevier IST, Elsevier JSS, <em>Chinese Journal of Computers</em>, <em>Journal of Software</em>, and <em>Chinese Journal of Electronics</em>.</p></div>
    <!-- <div class="service-row"><h3>Earlier service</h3><details class="inline-details"><summary>Sub-reviewer &amp; student PC</summary><p>SecureComm 2023; ACNS 2023; AsiaCCS 2021; ICICS 2021, 2020; CCS 2019; CNS 2019; IEEE S&amp;P 2018; CSET 2017; RAID 2017; VARA 2017; CODASPY 2016.</p></details></div> -->
  </section>

  <section class="content-section honors-section" id="honors" aria-labelledby="honors-title">
    <span class="legacy-anchor" id="-honors-and-awards" aria-hidden="true"></span>
    <div class="section-heading"><h2 id="honors-title">Honors &amp; awards</h2></div>
    <ul class="honors-list">
      <li><span>Distinguished Young Scholars of ISCAS</span><span class="honor-kind">Research support</span></li>
      <li><span>Youth Innovation Promotion Association, CAS</span><span class="honor-kind">Research support</span></li>
      <li><span>Outstanding Young Scholars of ISCAS</span><span class="honor-kind">Research support</span></li>
      <li><span>First Prize, “LongJianBei” RHG AUTOPWN</span><span class="honor-kind">Competition</span></li>
      <li><span>First Prize, “ZongHengBei” RHG AUTOPWN</span><span class="honor-kind">Competition</span></li>
      <li><span>Third Prize, BCTF AUTOPWN, founded by Baidu</span><span class="honor-kind">Competition</span></li>
      <li><span>Internet Security Scholarship, China Internet Development Foundation</span><span class="honor-kind">Personal Honor</span></li>
      <li><span>National Scholarship</span><span class="honor-kind">Personal Honor</span></li>
      <li><span>Excellent Graduate of Heilongjiang Province, China</span><span class="honor-kind">Personal Honor</span></li>
    </ul>
  </section>

  <!-- <section class="contact-section" id="contact" aria-labelledby="contact-title">
    <div><p class="eyebrow">Get in touch</p><h2 id="contact-title">Contact</h2><p>Institute of Software, Chinese Academy of Sciences<br>{{ site.author.location }}</p></div>
    <a class="contact-email" href="mailto:{{ site.author.email }}">{{ site.author.email }} <span aria-hidden="true">↗</span></a>
  </section> -->
</div>
