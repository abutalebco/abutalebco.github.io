import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-|-$/g, '');
}

const [title = 'A new title', description = 'A new description'] = process.argv.slice(2);
const slug = createSlug(title);
const currentDate = new Date().toISOString().replace(/\.\d+/, '');

// JSON strings are valid YAML, so a title with a colon or quotes doesn't break the frontmatter
const frontmatter = `---
title: ${JSON.stringify(title)}
pubDate: ${currentDate}
description: ${JSON.stringify(description)}
slug: ${slug}
published: false
---

## Subtitle
Content goes here...
`;

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'src', 'content', 'notes');
const filepath = join(dir, `${slug}.mdx`);

if (existsSync(filepath)) {
  console.log('The draft note already exists, please use it');
} else {
  await mkdir(dir, { recursive: true });
  await writeFile(filepath, frontmatter);
  console.log(
    [
      `Created new post: ${slug}.mdx`,
      `Path: ${filepath}`,
      `Slug: ${slug}`,
      'Published: false (change to true when ready)',
    ].join('\n'),
  );
}
