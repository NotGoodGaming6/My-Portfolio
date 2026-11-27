import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import ScrollToTop from '@/components/ScrollToTop';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const AboutPage = lazy(() => import('@/pages/About/AboutPage'));
const ProjectsPage = lazy(() => import('@/pages/Projects/ProjectsPage'));
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'));
const BlogPage = lazy(() => import('@/pages/Blog/BlogPage'));
const BlogPostPage = lazy(() => import('@/pages/Blog/BlogPostPage'));

const PageLoader = () => (
  <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-8 animate-pulse" aria-busy="true" aria-label="Loading page">
    <div className="space-y-4 max-w-2xl">
      <div className="h-4 w-32 bg-white/10 rounded" />
      <div className="h-12 w-3/4 bg-white/10 rounded" />
      <div className="h-5 w-full bg-white/5 rounded" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1, 2, 3].map((item) => (
        <div key={item} className="h-56 bg-surface-container-low border border-white/5 rounded-xl p-6 space-y-4">
          <div className="h-28 bg-white/5 rounded-lg" />
          <div className="h-5 w-2/3 bg-white/10 rounded" />
          <div className="h-4 w-full bg-white/5 rounded" />
        </div>
      ))}
    </div>
  </div>
);

const NotFoundPage = () => (
  <section className="min-h-[calc(100dvh-160px)] max-w-3xl mx-auto px-4 md:px-6 py-24 flex flex-col items-start justify-center gap-6">
    <span className="font-code-snippet text-sm text-primary">404</span>
    <h1 className="font-display-lg text-3xl sm:text-5xl text-on-surface tracking-tight">
      Səhifə tapılmadı
    </h1>
    <p className="font-body-md text-on-surface-variant max-w-[55ch] leading-relaxed">
      Axtardığınız ünvan mövcud deyil və ya köçürülüb. Ana səhifəyə qayıdaraq davam edə bilərsiniz.
    </p>
    <Link
      to="/"
      className="px-6 py-3 bg-primary text-background font-label-sm text-xs uppercase font-bold rounded transition-transform active:scale-[0.98]"
    >
      Ana Səhifəyə qayıt
    </Link>
  </section>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
