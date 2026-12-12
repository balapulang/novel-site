import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Translated Novel',
      components: {
        PageTitle: './src/components/ChapterHeader.astro',
      },
      sidebar: [
        {
          label: 'Information',
          items: [
            { label: 'Synopsis & Index', slug: 'index' },
          ],
        },
        {
          label: 'Chapters',
          autogenerate: { directory: 'chapters' },
        },
      ],
    }),
  ],
});
