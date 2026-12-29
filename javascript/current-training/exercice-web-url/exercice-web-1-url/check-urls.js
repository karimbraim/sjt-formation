import { resolve } from "node:dns";

const BASE_URL = 'https://example.com/blog/2026/article.html';

const relativeUrls = [
  'image.png',
  '/image.png',
  '../image.png',
  '?page=2',
  '#comments',
];

// Affichez chaque URL relative et son URL résolue.
// Indice : new URL(relative, BASE_URL).href

for(const relativeUrl of relativeUrls) {

    const resolvedUrl = new URL(relativeUrl, BASE_URL).href
    console.log( relativeUrl, resolvedUrl);
};

