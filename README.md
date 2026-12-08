# Xiangkun Jia · Academic Homepage

A clean academic website built with Jekyll, local CSS, and a small JavaScript enhancement layer.

## Start here

请先阅读 [中文部署与维护说明](DEPLOY.md)。

- Homepage: profile, research directions, selected publications, academic services, honors, and contact.
- Publications: the complete list, with client-side search and research-topic filters.
- Paper data: `_data/publications.yml`.
- Visual styles: `assets/css/site.css`.

## Build

```bash
bundle install
bundle exec jekyll build --strict_front_matter
python3 scripts/check_site.py _site
```

Use Ruby 3.3. The included GitHub Actions workflow builds and publishes the site after Pages is configured to use GitHub Actions.

The original AcadHomepage template was influenced by Minimal Mistakes and academicpages. Original license notices and bundled third-party asset licenses are retained. The redesigned pages use local CSS and JavaScript and do not load the legacy theme assets.
