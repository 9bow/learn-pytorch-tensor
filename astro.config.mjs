// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  markdown: {
    processor: unified({
      gfm: true,
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  site: 'https://9bow.github.io',
  base: '/learn-pytorch-tensor',
  integrations: [
    starlight({
      head: [
        {
          tag: 'script',
          attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-X19JLB6X29' },
        },
        {
          tag: 'script',
          content: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-X19JLB6X29');`,
        },
      ],
      title: 'PyTorch Tensor 완전 정복',
      defaultLocale: 'root',
      locales: {
        root: { label: '한국어', lang: 'ko' },
      },
      sidebar: [
        { label: '01. 텐서의 이해', items: [{ autogenerate: { directory: '01-understanding-tensors' } }] },
        { label: '02. 텐서 생성', items: [{ autogenerate: { directory: '02-creating-tensors' } }] },
        { label: '03. 텐서 속성과 데이터 타입', items: [{ autogenerate: { directory: '03-attributes-and-dtypes' } }] },
        { label: '04. 인덱싱과 슬라이싱', items: [{ autogenerate: { directory: '04-indexing-and-slicing' } }] },
        { label: '05. 텐서 연산', items: [{ autogenerate: { directory: '05-tensor-operations' } }] },
        { label: '06. 텐서 변환과 조작', items: [{ autogenerate: { directory: '06-reshaping-and-manipulation' } }] },
        { label: '07. 브로드캐스팅', items: [{ autogenerate: { directory: '07-broadcasting' } }] },
        { label: '08. Autograd와 GPU', items: [{ autogenerate: { directory: '08-autograd-and-gpu' } }] },
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/9bow/learn-pytorch-tensor',
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
