import type { MetadataRoute } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import { SITE_CONFIG } from '@/lib/site-config';
import { examsData } from '@/lib/data/exams';
import { collegesData } from '@/lib/data/colleges';

export const dynamic = 'force-static';

const PAGE_FILE_NAMES = new Set(['page.tsx', 'page.ts', 'page.jsx', 'page.js']);
const IGNORED_SEGMENTS = new Set(['api', 'crm', 'login']);

function isRedirectOnlyPage(filePath: string): boolean {
  try {
    const source = fs.readFileSync(filePath, 'utf8');
    return source.length < 500 && /\bredirect\s*\(/.test(source);
  } catch {
    return false;
  }
}

function getRouteMeta(route: string): Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'> {
  if (route === '/') return { changeFrequency: 'weekly', priority: 1.0 };
  if (route === '/education' || route.startsWith('/education/')) {
    return { changeFrequency: 'weekly', priority: 0.9 };
  }
  if (
    route === '/after-10th' ||
    route === '/after-inter' ||
    route === '/after-degree' ||
    route === '/colleges' ||
    route === '/exams' ||
    route === '/contact'
  ) {
    return { changeFrequency: 'weekly', priority: 0.8 };
  }
  if (
    route.startsWith('/colleges/') ||
    route.startsWith('/exams/') ||
    route === '/scholarships' ||
    route === '/government-jobs' ||
    route === '/resources' ||
    route.startsWith('/career-guidance') ||
    route === '/about'
  ) {
    return { changeFrequency: 'monthly', priority: 0.7 };
  }
  if (route === '/careers') return { changeFrequency: 'monthly', priority: 0.5 };
  if (route === '/privacy' || route === '/terms') {
    return { changeFrequency: 'yearly', priority: 0.3 };
  }
  return { changeFrequency: 'monthly', priority: 0.6 };
}

function discoverStaticRoutes(appDir: string): Array<{ route: string; lastModified: Date }> {
  const discovered: Array<{ route: string; lastModified: Date }> = [];

  function walk(currentDir: string, segments: string[]) {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(currentDir, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        if (IGNORED_SEGMENTS.has(entry.name)) continue;
        // Skip dynamic folders (handled from data exports below) and private folders
        if (entry.name.startsWith('[') || entry.name.startsWith('_')) continue;
        // Route groups like (marketing) don't add a URL segment
        const nextSegments = entry.name.startsWith('(') && entry.name.endsWith(')')
          ? segments
          : [...segments, entry.name];
        walk(fullPath, nextSegments);
      } else if (entry.isFile() && PAGE_FILE_NAMES.has(entry.name)) {
        if (isRedirectOnlyPage(fullPath)) continue;
        const route = segments.length === 0 ? '/' : `/${segments.join('/')}`;
        const stat = fs.statSync(fullPath);
        discovered.push({ route, lastModified: stat.mtime });
      }
    }
  }

  walk(appDir, []);
  return discovered;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const appDir = path.join(process.cwd(), 'app');
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const now = new Date();
  const routeMap = new Map<string, Date>();

  // 1. Auto-discover every public static page under app/
  for (const { route, lastModified } of discoverStaticRoutes(appDir)) {
    routeMap.set(route, lastModified);
  }

  // 2. Auto-include all dynamic coaching course pages
  for (const course of SITE_CONFIG.courses) {
    routeMap.set(`/education/${course.id}`, now);
  }

  // 3. Auto-include all dynamic exam detail pages
  for (const exam of examsData) {
    routeMap.set(`/exams/${exam.slug}`, now);
  }

  // 4. Auto-include all dynamic college detail pages
  for (const college of collegesData) {
    routeMap.set(`/colleges/${college.slug}`, now);
  }

  return Array.from(routeMap.entries())
    .sort(([a], [b]) => {
      if (a === '/') return -1;
      if (b === '/') return 1;
      return a.localeCompare(b);
    })
    .map(([route, lastModified]) => ({
      url: route === '/' ? `${baseUrl}/` : `${baseUrl}${route}`,
      lastModified,
      ...getRouteMeta(route),
    }));
}
