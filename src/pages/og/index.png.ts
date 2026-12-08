import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
import satori from 'satori';
import sharp from 'sharp';

import { SITE_DESCRIPTION, SITE_TITLE } from '@/consts';

const font = await readFile('public/fonts/IBMPlexMono-Regular.woff2');

export const GET: APIRoute = async () => {
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          padding: 80,
          background: '#e6effb',
          color: '#142033',
          fontFamily: 'IBM Plex Mono',
        },
        children: [
          { type: 'div', props: { style: { fontSize: 64, lineHeight: 1.25 }, children: SITE_DESCRIPTION } },
          { type: 'div', props: { style: { fontSize: 28, color: '#526077' }, children: SITE_TITLE } },
        ],
      },
    },
    { width: 1200, height: 630, fonts: [{ name: 'IBM Plex Mono', data: font }] },
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
