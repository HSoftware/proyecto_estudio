import rss from "@astrojs/rss";

import { getCollection } from "astro:content";

export async function GET(context) {
  const posts = await getCollection("tips");
  return rss({
    title: "AstroTips - RSS Feed",
    description: "Latest tips and tricks about Astro",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      link: `/tips/${post.id}/`,
      content: post.body,
    })),
  });
}
