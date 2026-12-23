import { defineConfig } from 'astro/config';

// Julkaisuosoite: aseta SITE_URL (esim. https://www.oma-osoite.fi).
// Netlify asettaa URL-muuttujan automaattisesti. Ilman osoitetta sivusto toimii,
// mutta canonical-linkki, sivukartta ja jakokuvan absoluuttinen osoite jäävät pois.
const site = process.env.SITE_URL || process.env.URL || undefined;

export default defineConfig({
  site,
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
