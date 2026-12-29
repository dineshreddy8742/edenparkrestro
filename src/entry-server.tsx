import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { Page } from './seo/site';

export { PAGES, SITE } from './seo/site';
export { structuredData } from './seo/structuredData';
export { llmsText } from './seo/llms';

/** Used by scripts/prerender.mjs to write each page as ready-made HTML. */
export const render = (page: Page) => renderToString(<App page={page} />);
