import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout, NOT_FOUND_HANDLE } from './components/layout/Layout';
import { Preloader } from './components/layout/Preloader';
import { LangProvider, useLang } from './hooks/useLang';
import Home from './pages/Home';

/* Le premier écran est chargé d'emblée ; le reste est découpé en chunks
   pour ne pas faire tomber tout le bundle sur la page d'accueil. */
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Blog = lazy(() => import('./pages/Blog'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Rendu de secours pendant le chargement d'un chunk de page. */
function PageFallback() {
  const { t } = useLang();
  return (
    <div
      className="grid min-h-[100svh] place-items-center bg-ink"
      role="status"
      aria-live="polite"
    >
      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.24em] text-white/40">
        {t({ fr: 'Chargement…', en: 'Loading…' })}
      </span>
    </div>
  );
}

/* `Layout` est la route racine : il reste monté pendant la navigation,
   ce qui permet aux transitions de page de fonctionner. */
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      {
        path: '/about',
        element: (
          <Suspense fallback={<PageFallback />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: '/services',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Services />
          </Suspense>
        ),
      },
      {
        path: '/projects',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Projects />
          </Suspense>
        ),
      },
      {
        path: '/projects/:slug',
        element: (
          <Suspense fallback={<PageFallback />}>
            <ProjectDetail />
          </Suspense>
        ),
      },
      {
        path: '/contact',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: '/services/:slug',
        element: (
          <Suspense fallback={<PageFallback />}>
            <ServiceDetail />
          </Suspense>
        ),
      },
      {
        path: '/blog',
        element: (
          <Suspense fallback={<PageFallback />}>
            <Blog />
          </Suspense>
        ),
      },
      {
        path: '*',
        handle: NOT_FOUND_HANDLE,
        element: (
          <Suspense fallback={<PageFallback />}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
]);

function App() {
  return (
    <LangProvider>
      <Preloader />
      <RouterProvider router={router} />
    </LangProvider>
  );
}

export default App;
