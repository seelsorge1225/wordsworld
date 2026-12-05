const siteOrigin = (import.meta.env.SITE_URL ?? 'https://example.org').replace(/\/$/, '');
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const siteUrl = `${siteOrigin}${basePath}`;

export const site = {
  name: 'WORDSWORLD',
  title: 'WordsWorld-世界とあなたに物語を',
  description: '峰の小説サイト',
  url: siteUrl,
  author: {
    name: '峰',
    bio: '牧師。小説も書く',
    email: 'kyrie.eleison.net@gmail.com',
  },
  locale: 'ja',
  locales: ['ja', 'zh-cn', 'en'] as const,
  writingPageSize: 8,
  tagIndexThreshold: 1,
  license: {
    name: '無断転載禁止',
    url: '',
  },
  social: [
    { label: 'GitHub', href: 'https://github.com/Liyuk/astro-fourfold' },
  ] as Array<{ label: string; href: string }>,
  features: {
    search: true,
    favorites: true,
    theme: true,
    rss: true,
    share: true,
    tips: false,
    newsletter: false,
    comments: false,
  },
} as const;

export type Locale = (typeof site.locales)[number];
