import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';

const site = 'https://willian95.github.io';

export default defineConfig({
  site,
  output: 'static',
  integrations: [{
    name: 'portfolio-sitemap',
    hooks: {
      'astro:build:done': async ({ pages, dir }) => {
        const entries = pages
          .map(({ pathname }) => new URL(pathname, site))
          .filter(({ pathname }) => !/^\/(404|500)(\/|\.html)?$/.test(pathname))
          .map(({ href }) => href.replaceAll('&', '&amp;').replaceAll("'", '&apos;'))
          .sort()
          .map((url) => `  <url><loc>${url}</loc></url>`);
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...entries,
          '</urlset>',
          '',
        ].join('\n');

        await Promise.all([
          writeFile(new URL('sitemap.xml', dir), sitemap),
          writeFile(new URL('robots.txt', dir), `User-agent: *\nDisallow:\nSitemap: ${site}/sitemap.xml\n`),
        ]);
      },
    },
  }],
});
