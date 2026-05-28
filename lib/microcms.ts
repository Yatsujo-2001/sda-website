import { createClient } from "microcms-js-sdk";

export const client = createClient({
  serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN!,
  apiKey: process.env.MICROCMS_API_KEY!,
});

export type Work = {
  id: string;
  title: string;
  description?: string;
  category?: string;
  location?: string;
  area?: string;
  duration?: string;
  year?: string;
  thumbnail?: { url: string; width: number; height: number };
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type NewsItem = {
  id: string;
  title: string;
  body?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export async function getWorks(limit = 100): Promise<Work[]> {
  const res = await client.getList<Work>({
    endpoint: "works",
    queries: { limit, orders: "-publishedAt" },
  });
  return res.contents;
}

export async function getWork(id: string): Promise<Work> {
  return client.getListDetail<Work>({ endpoint: "works", contentId: id });
}

export async function getNews(limit = 100): Promise<NewsItem[]> {
  const res = await client.getList<NewsItem>({
    endpoint: "news",
    queries: { limit, orders: "-publishedAt" },
  });
  return res.contents;
}

export async function getNewsItem(id: string): Promise<NewsItem> {
  return client.getListDetail<NewsItem>({ endpoint: "news", contentId: id });
}
