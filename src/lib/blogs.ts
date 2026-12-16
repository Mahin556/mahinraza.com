import * as fs from 'node:fs';
import * as path from 'node:path';
import {
  FALLBACK_BLOG_POSTS,
  PORTFOLIO_CONFIG,
  type ExternalBlogPost,
} from '../data/portfolio';

/**
 * Loads latest blog articles at build time:
 * 1. Checks sibling ../blogs.mahinraza.com/dist/search-index.json (or any sibling blog* folder) if present locally.
 * 2. Tries fetching https://blogs.mahinraza.com/search-index.json during online CI builds.
 * 3. Falls back cleanly to FALLBACK_BLOG_POSTS so builds always succeed offline or in sandboxes.
 */
export async function loadLatestBlogs(limit = 6): Promise<ExternalBlogPost[]> {
  // 1. Try local sibling blog build index if available
  try {
    const parentDir = path.resolve(process.cwd(), '..');
    const candidateIndexes = [
      path.join(parentDir, 'blogs.mahinraza.com', 'dist', 'search-index.json'),
      ...fs
        .readdirSync(parentDir, { withFileTypes: true })
        .filter((d) => d.isDirectory() && d.name.startsWith('blog'))
        .map((d) => path.join(parentDir, d.name, 'dist', 'search-index.json')),
    ];
    const siblingIndex = candidateIndexes.find((p) => fs.existsSync(p));
    if (siblingIndex) {
      const raw = fs.readFileSync(siblingIndex, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(0, limit) as ExternalBlogPost[];
      }
    }
  } catch {
    // Ignore and continue to remote/fallback
  }

  // 2. Try remote live blog search index with short timeout
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${PORTFOLIO_CONFIG.blogUrl}/search-index.json`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data.slice(0, limit) as ExternalBlogPost[];
      }
    }
  } catch {
    // Offline or sandboxed build — use baked-in fallback posts
  }

  return FALLBACK_BLOG_POSTS.slice(0, limit);
}
