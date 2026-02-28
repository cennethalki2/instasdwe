export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
};

export const posts: BlogPost[] = Array.from({ length: 24 }).map((_, index) => ({
  slug: `instagram-download-guide-${index + 1}`,
  title: `Instagram Download Guide #${index + 1}`,
  excerpt: "Tips to safely download reels, videos, and photos while respecting creator rights."
}));
