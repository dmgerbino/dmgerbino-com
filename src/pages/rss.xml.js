import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { reportFeed } from '../data/home';

export async function GET(context) {
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).map((post) => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.pubDate,
    link: `/writing/${post.id}`,
  }));

  // Research editions belong in the feed for the same reason essays do:
  // a published report is the thing a subscriber is subscribed for.
  const reports = (await getCollection('research', ({ data }) => !data.draft)).map((report) => ({
    title: `${report.data.title} — ${report.data.edition}`,
    description: report.data.description,
    pubDate: report.data.pubDate,
    link: `/research/${report.id}`,
    categories: ['Research'],
  }));

  // Reports published on GitHub Pages, so this feed covers everything
  // David publishes, not only what lives on this domain.
  const external = reportFeed.map((r) => ({
    title: r.title,
    description: r.description,
    pubDate: new Date(`${r.pubDate}T12:00:00Z`),
    link: r.link,
    categories: ['Reports'],
  }));

  const items = [...posts, ...reports, ...external].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'David Gerbino',
    description:
      'Fintech data reports, research and apps: bank and credit union failures, charters, earnings, the U.S. economy, DMARC, GEO and SEO, built with AI.',
    site: context.site,
    items,
  });
}
