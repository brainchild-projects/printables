import { JSX } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import classNames from 'classnames';
import BaseStyle from './BaseStyle.js';
import PrintablesAppBar from './PrintablesAppBar.js';
import ScrollToTop from './ScrollToTop.js';
import {
  allLinks, basePath, mainLinks, mathLinks, miscLinks,
} from '../lib/linkMap.js';
import styleIt from './styleIt.js';

const styles = styleIt(() => ({
  main: {
    backgroundSize: 'cover',
    padding: '76px 0 0',
  },
}));

const linkMap = {
  allLinks, miscLinks, mainLinks, mathLinks,
};

function AppWrapper(): JSX.Element {
  const classes = styles();
  const routes: Array<JSX.Element> = Array.from(allLinks.entries())
    .map(([path, link]) => {
      if (path === '/') {
        return <Route path={path} key={path} element={<link.loader linkMap={linkMap} />} />;
      }
      return <Route path={path} key={path} element={<link.loader />} />;
    });
  return (
    <Router basename={basePath}>
      <ScrollToTop />
      <BaseStyle />
      <PrintablesAppBar linkMap={linkMap} />
      <main className={classNames(
        classes.main,
        'print-ignore',
        'print-auto-max-width',
        'AppWrapper',
      )}
      >
        <Routes>{routes}</Routes>
      </main>
    </Router>
  );
}

export default AppWrapper;
