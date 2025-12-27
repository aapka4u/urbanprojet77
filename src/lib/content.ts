/**
 * Content Management System for URBAN PROJET 77
 * Loads markdown content from content/ directory
 */

import { readdirSync, readFileSync, existsSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = join(process.cwd(), 'content');

export interface ContentMeta {
  title: string;
  slug: string;
  description: string;
  keywords: string[];
  schema?: string;
  lastUpdated?: string;
  heroImage?: string;
  gallery?: string[];
  youtubeId?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  uploadDate?: string;
  duration?: string;
}

export interface ContentItem {
  meta: ContentMeta;
  content: string;
  rawContent: string;
}

/**
 * Get all content slugs from all directories
 */
export function getAllSlugs(): string[] {
  const slugs: string[] = [];

  const directories = ['services', 'locations', 'blog', 'pages', 'realisations'];

  for (const dir of directories) {
    const dirPath = join(CONTENT_DIR, dir);
    if (!existsSync(dirPath)) continue;

    const files = readdirSync(dirPath);
    for (const file of files) {
      if (file.endsWith('.md') && !file.startsWith('_')) {
        const fileContent = readFileSync(join(dirPath, file), 'utf-8');
        const { data } = matter(fileContent);
        if (data.slug) {
          slugs.push(data.slug);
        }
      }
    }
  }

  return slugs;
}

/**
 * Get content by slug
 */
export function getContentBySlug(slug: string): ContentItem | null {
  const directories = ['services', 'locations', 'blog', 'pages', 'realisations'];

  for (const dir of directories) {
    const dirPath = join(CONTENT_DIR, dir);
    if (!existsSync(dirPath)) continue;

    const files = readdirSync(dirPath);
    for (const file of files) {
      if (!file.endsWith('.md') || file.startsWith('_')) continue;

      const filePath = join(dirPath, file);
      const fileContent = readFileSync(filePath, 'utf-8');
      const { data, content } = matter(fileContent);

      if (data.slug === slug) {
        return {
          meta: {
            title: data.title || '',
            slug: data.slug || '',
            description: data.description || '',
            keywords: data.keywords || [],
            schema: data.schema,
            lastUpdated: data.lastUpdated,
            heroImage: data.heroImage,
            gallery: data.gallery || [],
            youtubeId: data.youtubeId,
            videoUrl: data.videoUrl,
            thumbnailUrl: data.thumbnailUrl,
            uploadDate: data.uploadDate,
            duration: data.duration,
          },
          content,
          rawContent: fileContent,
        };
      }
    }
  }

  return null;
}

/**
 * Get all content from a specific directory
 */
export function getContentFromDirectory(directory: string): ContentItem[] {
  const dirPath = join(CONTENT_DIR, directory);
  if (!existsSync(dirPath)) return [];

  const files = readdirSync(dirPath);
  const items: ContentItem[] = [];

  for (const file of files) {
    if (!file.endsWith('.md') || file.startsWith('_')) continue;

    const filePath = join(dirPath, file);
    const fileContent = readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    items.push({
      meta: {
        title: data.title || '',
        slug: data.slug || '',
        description: data.description || '',
        keywords: data.keywords || [],
        schema: data.schema,
        lastUpdated: data.lastUpdated,
        heroImage: data.heroImage,
        gallery: data.gallery || [],
        youtubeId: data.youtubeId,
        videoUrl: data.videoUrl,
        thumbnailUrl: data.thumbnailUrl,
        uploadDate: data.uploadDate,
        duration: data.duration,
      },
      content,
      rawContent: fileContent,
    });
  }

  return items;
}

/**
 * Get all services
 */
export function getAllServices(): ContentItem[] {
  return getContentFromDirectory('services');
}

/**
 * Get all location pages
 */
export function getAllLocations(): ContentItem[] {
  return getContentFromDirectory('locations');
}

/**
 * Get all blog posts
 */
export function getAllBlogPosts(): ContentItem[] {
  return getContentFromDirectory('blog');
}

/**
 * Get site metadata
 */
export function getSiteMetadata() {
  const metaPath = join(CONTENT_DIR, 'meta.json');
  if (!existsSync(metaPath)) {
    return null;
  }

  const content = readFileSync(metaPath, 'utf-8');
  return JSON.parse(content);
}
