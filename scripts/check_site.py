#!/usr/bin/env python3
"""Validate built pages, local assets, fragments, headings and ARIA references.

Usage: python3 scripts/check_site.py [_site] [baseurl]
This check uses only the Python standard library. External URLs are not crawled.
"""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlparse
import sys


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
        self.ids = []
        self.aria = []
        self.h1 = 0
        self.papers = 0

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if 'id' in attributes:
            self.ids.append(attributes['id'])
        if tag == 'h1':
            self.h1 += 1
        if tag == 'article' and 'publication' in attributes.get('class', '').split():
            self.papers += 1
        for key in ('href', 'src'):
            if attributes.get(key) is not None:
                self.refs.append(attributes[key])
        for key in ('aria-controls', 'aria-labelledby'):
            self.aria.extend(attributes.get(key, '').split())


def main():
    root = Path(sys.argv[1] if len(sys.argv) > 1 else '_site').resolve()
    baseurl = (sys.argv[2] if len(sys.argv) > 2 else '').rstrip('/')
    cache = {}
    errors = []
    count = 0

    def parse(path):
        if path not in cache:
            page = Page()
            page.feed(path.read_text(encoding='utf-8'))
            cache[path] = page
        return cache[path]

    for relative in ('index.html', 'publications/index.html', '404.html'):
        path = root / relative
        if not path.exists():
            errors.append(f'Missing page: {relative}')
            continue
        page = parse(path)
        duplicates = [key for key, n in Counter(page.ids).items() if n > 1]
        if duplicates:
            errors.append(f'{relative}: duplicate IDs: {duplicates}')
        if page.h1 != 1:
            errors.append(f'{relative}: expected one h1, got {page.h1}')
        for target in page.aria:
            if target not in page.ids:
                errors.append(f'{relative}: missing ARIA target: {target}')
        for ref in page.refs:
            if not ref.strip():
                errors.append(f'{relative}: empty URL')
                continue
            if urlparse(ref).scheme or ref.startswith('//'):
                continue
            url = urlparse(urljoin(baseurl + '/' + relative, ref))
            url_path = unquote(url.path)
            if baseurl:
                if not url_path.startswith(baseurl + '/'):
                    errors.append(f'{relative}: URL omits baseurl: {ref}')
                    continue
                url_path = url_path[len(baseurl):]
            destination = root / url_path.lstrip('/')
            if destination.is_dir():
                destination /= 'index.html'
            if not destination.exists():
                errors.append(f'{relative}: missing target: {ref}')
            elif url.fragment and destination.suffix == '.html':
                if unquote(url.fragment) not in parse(destination).ids:
                    errors.append(f'{relative}: missing fragment: {ref}')
            count += 1
        print(f'{relative}: {page.papers} publication entries')

    if errors:
        print('\n'.join(errors), file=sys.stderr)
        return 1
    print(f'PASS: {count} internal links/assets/fragments; headings, IDs and ARIA targets.')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
