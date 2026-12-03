import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { stripHtml } from "@/lib/html";

export const CARD_NEWS_PAGE_SIZE = 9;

// Cache only the compact public payload, never administrator/session data.
export const getCardNewsList = unstable_cache(async (skip: number) => {
  const [posts, total] = await Promise.all([
    prisma.cardNews.findMany({
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      skip, take: CARD_NEWS_PAGE_SIZE,
      select: { id: true, slug: true, title: true, thumbnail: true, content: true, createdAt: true },
    }),
    prisma.cardNews.count(),
  ]);
  const cards = posts.map(({ content, createdAt, ...post }) => ({
    ...post, excerpt: stripHtml(content).slice(0, 160), createdAt: createdAt.toISOString(),
  }));
  return { cards, total, hasMore: skip + cards.length < total };
}, ["public-card-news-list"], { revalidate: 300, tags: ["public-content"] });
