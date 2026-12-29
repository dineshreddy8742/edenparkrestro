import React from 'react';
import { flushSync } from 'react-dom';
import ReactDOM from 'react-dom/client';
import App from './App';
import { fromOldHash, pageFromPath } from './seo/site';
import './index.css';

// Old links such as /#menu go straight to the page's own address.
const startPage = () => {
  const old = window.location.pathname === '/' ? fromOldHash(window.location.hash.toLowerCase()) : null;
  return pageFromPath(old ? old.split('#')[0] : window.location.pathname);
};

// Swap the ready-made HTML for the live page in one step, before the page scrolls to a section.
const root = ReactDOM.createRoot(document.getElementById('root')!);
flushSync(() => root.render(
  <React.StrictMode>
    <App page={startPage()} />
  </React.StrictMode>
));
