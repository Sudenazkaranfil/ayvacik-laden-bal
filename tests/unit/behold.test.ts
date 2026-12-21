import { describe, expect, it } from 'vitest';
import { parseBehold } from '@/components/InstagramFeed';

describe('parseBehold', () => {
  it('yeni { posts } biçimi', () => {
    const r = parseBehold({
      posts: [
        { id: '1', permalink: 'https://instagram.com/p/1', mediaType: 'IMAGE', mediaUrl: 'a.jpg', sizes: { medium: { mediaUrl: 'm.webp' } }, caption: 'Hasat' },
        { id: '2', permalink: 'https://instagram.com/p/2', mediaType: 'VIDEO', mediaUrl: 'v.mp4', thumbnailUrl: 't.jpg' },
      ],
    });
    expect(r.map((p) => p.image)).toEqual(['m.webp', 't.jpg']);
  });
  it('eski dizi biçimi ve hatalı kayıtlar elenir', () => {
    expect(parseBehold([{ id: '1', permalink: 'javascript:alert(1)', mediaUrl: 'x.jpg' }, { id: '2' }])).toEqual([]);
  });
  it('boş / beklenmeyen yanıt', () => {
    expect(parseBehold(null)).toEqual([]);
    expect(parseBehold({ error: 'x' })).toEqual([]);
  });
});
