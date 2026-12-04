import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export { routes, headHtml } from './seo/siteMeta.js';

const basename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

/** Renders one route to an HTML string for build-time prerendering. */
export const render = (pathname) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={`${basename}${pathname}`} basename={basename || '/'}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
