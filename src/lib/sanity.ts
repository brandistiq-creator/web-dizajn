import { createClient } from '@sanity/client';

export const sanityClient = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID || '6qln5kfw',
  dataset: import.meta.env.SANITY_DATASET || 'production',
  apiVersion: '2025-02-19',
  useCdn: false,
  perspective: 'published',
});

export async function getSiteSettings() {
  try { return await sanityClient.fetch(`*[_id == "siteSettings"][0]`); }
  catch (error) { console.error('Sanity site settings fetch failed:', error); return null; }
}

export async function getServices() {
  try { return await sanityClient.fetch(`*[_type == "service" && isPublished != false] | order(_createdAt asc) { _id, title, "slug": slug.current, shortDescription, startingPrice, isFeatured }`); }
  catch (error) { console.error('Sanity services fetch failed:', error); return []; }
}

export async function getProjects() {
  try { return await sanityClient.fetch(`*[_type == "project" && isPublished != false] | order(publishedAt desc) { _id, title, "slug": slug.current, clientType, summary, websiteUrl, "imageUrl": coverImage.asset->url, "galleryUrls": gallery[].asset->url }`); }
  catch (error) { console.error('Sanity projects fetch failed:', error); return []; }
}

export async function getPosts() {
  try { return await sanityClient.fetch(`*[_type == "post" && isPublished == true] | order(publishedAt desc) { _id, title, "slug": slug.current, excerpt, category, publishedAt, "imageUrl": coverImage.asset->url, seoTitle, seoDescription }`); }
  catch (error) { console.error('Sanity posts fetch failed:', error); return []; }
}
