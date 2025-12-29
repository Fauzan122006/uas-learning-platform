import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');

export function getAllMaterials() {
  try {
    const fileNames = fs.readdirSync(contentDirectory);
    
    const allMaterialsData = fileNames
      .filter(fileName => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
      .map(fileName => {
        const slug = fileName.replace(/\.(md|mdx)$/, '');
        const fullPath = path.join(contentDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data } = matter(fileContents);

        return {
          slug,
          title: data.title || slug,
          category: data.category || 'Umum',
          description: data.description || '',
          order: data.order || 999,
          ...data
        };
      });

    return allMaterialsData.sort((a, b) => a.order - b.order);
  } catch (error) {
    console.error('Error reading materials:', error);
    return [];
  }
}

export function getMaterialBySlug(slug) {
  try {
    const fullPath = path.join(contentDirectory, `${slug}.md`);
    let fileContents;
    
    try {
      fileContents = fs.readFileSync(fullPath, 'utf8');
    } catch {
      const mdxPath = path.join(contentDirectory, `${slug}.mdx`);
      fileContents = fs.readFileSync(mdxPath, 'utf8');
    }

    const { data, content } = matter(fileContents);

    return {
      slug,
      content,
      title: data.title || slug,
      category: data.category || 'Umum',
      description: data.description || '',
      order: data.order || 999,
      ...data
    };
  } catch (error) {
    console.error(`Error reading material ${slug}:`, error);
    return null;
  }
}

export function getAllSlugs() {
  try {
    const fileNames = fs.readdirSync(contentDirectory);
    return fileNames
      .filter(fileName => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
      .map(fileName => fileName.replace(/\.(md|mdx)$/, ''));
  } catch (error) {
    console.error('Error reading slugs:', error);
    return [];
  }
}
