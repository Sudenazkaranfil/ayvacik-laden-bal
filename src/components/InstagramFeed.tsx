'use client';

import { useEffect, useState } from 'react';

interface Post {
  id: string;
  permalink: string;
  image: string;
  caption: string;
}

type RawPost = {
  id?: string;
  permalink?: string;
  mediaType?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  caption?: string;
  prunedCaption?: string;
  sizes?: { small?: { mediaUrl?: string }; medium?: { mediaUrl?: string } };
};

const FEED_ID = process.env.NEXT_PUBLIC_BEHOLD_FEED_ID;

/** Behold.so JSON akışı (eski dizi biçimi ve yeni { posts } biçimi desteklenir). */
export function parseBehold(json: unknown, limit = 6): Post[] {
  const list: RawPost[] = Array.isArray(json) ? json : ((json as { posts?: RawPost[] })?.posts ?? []);
  return list
    .map((p) => ({
      id: String(p.id ?? p.permalink ?? ''),
      permalink: p.permalink ?? '',
      image: p.sizes?.medium?.mediaUrl ?? p.sizes?.small?.mediaUrl ?? (p.mediaType === 'VIDEO' ? p.thumbnailUrl : p.mediaUrl) ?? '',
      caption: (p.prunedCaption ?? p.caption ?? '').slice(0, 140),
    }))
    .filter((p) => p.id && p.image && p.permalink.startsWith('https://'))
    .slice(0, limit);
}

/**
 * Son Instagram paylaşımları. Akış kimliği yoksa, istek başarısızsa veya
 * akış boşsa hiçbir şey göstermez (bölüm başlığı dahil).
 */
export function InstagramFeed() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (!FEED_ID) return;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    fetch(`https://feeds.behold.so/${encodeURIComponent(FEED_ID)}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) => setPosts(parseBehold(j)))
      .catch(() => setPosts([]))
      .finally(() => clearTimeout(t));
    return () => ctrl.abort();
  }, []);

  if (!posts.length) return null;
  return (
    <div className="mt-6" data-testid="instagram-feed">
      <h3 className="mb-2 text-[1.75rem]">Son paylaşımlar</h3>
      <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
        {posts.map((p) => (
          <li key={p.id}>
            <a href={p.permalink} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl">
              <img
                src={p.image}
                alt={p.caption || 'Instagram paylaşımı'}
                loading="lazy"
                width={400}
                height={400}
                className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
