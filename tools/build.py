#!/usr/bin/env python3
"""Builds build/index.html (or docs/ app with --pwa) from src/. Usage: python3 tools/build.py [--pwa]"""
import pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
src = R / 'src'
pwa = '--pwa' in sys.argv
html = (src / 'shell.html').read_text()
js = '\n'.join((src / f).read_text() for f in ['core.js', 'engine.js', 'loc.js', 'theme.js', 'plan.js', 'voice.js', 'ui.js', 'i18n.js', 'boot.js'])
html = html.replace('/*CSS*/', (src / 'style.css').read_text()).replace('/*JS*/', js).replace('<!--NAV-->', '')
html = html.replace('<!--PWA-->', '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">' if pwa else '')
out = R / ('docs' if pwa else 'build'); out.mkdir(exist_ok=True)
(out / 'index.html').write_text(html)
print(out / 'index.html', len(html))
