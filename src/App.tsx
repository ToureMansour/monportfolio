import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout, NOT_FOUND_HANDLE } from './components/layout/Layout';
import { Preloader } from './components/layout/Preloader';
import { site } from './data/site';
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
      className="grid min-h-[62svh] place-items-center bg-paper px-6"
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-56 text-center">
        <motion.img
          src={site.logo}
          alt=""
          aria-hidden
          className="mx-auto size-14 object-contain"
          initial={{ opacity: 0.6, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
        />
        <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">
          {site.shortName}
        </p>
        <p className="mt-2 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-muted">
          {t({ fr: 'Préparation de la page', en: 'Preparing page' })}
        </p>
        <div className="mt-5 h-px overflow-hidden bg-line">
          <motion.div
            aria-hidden
            className="h-full origin-left bg-accent"
            animate={{ scaleX: [0, 0.82, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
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
