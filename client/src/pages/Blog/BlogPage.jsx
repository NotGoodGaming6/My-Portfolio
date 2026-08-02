import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Terminal } from 'lucide-react';
import useDocumentMetadata from '@/hooks/useDocumentMetadata';
import { useLanguage } from '@/context/LanguageContext';
import { formatPostDate } from '@/utils/formatDate';

const BlogPage = () => {
  const { t, language } = useLanguage();
  useDocumentMetadata(t('nav.blog'), 'Read technical articles, MERN stack guides, and software engineering workflows.');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/posts.json')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setPosts(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-[calc(100vh-80px)]"
    >
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <header className="mb-16 mt-8">
          <h1 className="font-display-lg text-4xl md:text-6xl text-primary mb-4 flex items-center gap-3">
            &gt; {t('blog.header')}<span className="cursor-pulse"></span>
          </h1>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2].map((n) => (
              <div key={n} className="bg-surface-container-low border border-white/5 rounded-lg p-6 flex flex-col gap-4 animate-pulse">
                <div className="aspect-video bg-white/5 rounded w-full"></div>
                <div className="h-6 bg-white/10 rounded w-2/3"></div>
                <div className="h-4 bg-white/5 rounded w-full"></div>
                <div className="flex gap-4">
                  <div className="h-4 bg-white/5 rounded w-16"></div>
                  <div className="h-4 bg-white/5 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <motion.article
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 150, damping: 12 }}
                key={post.slug}
                className="bg-surface-container-low border border-white/5 rounded-lg overflow-hidden group hover:border-primary/50 transition-all duration-300 flex flex-col h-full hover:shadow-[0_0_15px_var(--primary-glow-color)]"
              >
                <div className="aspect-video w-full overflow-hidden relative">
                  <img 
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500" 
                    alt={language === 'AZ' ? post.title : post.titleEN} 
                    src={post.cover}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-on-surface-variant mb-3 font-code-snippet">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {formatPostDate(post.date, language)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {post.readTime} {t('blog.readTime')}
                    </span>
                  </div>
                  
                  <h2 className="font-headline-md text-xl text-on-surface mb-3 group-hover:text-primary transition-colors">
                    {language === 'AZ' ? post.title : (language === 'RU' ? post.titleRU : post.titleEN)}
                  </h2>
                  
                  <p className="font-body-md text-sm text-on-surface-variant line-clamp-3 mb-6">
                    {language === 'AZ' ? post.summary : (language === 'RU' ? post.summaryRU : post.summaryEN)}
                  </p>
                  
                  <Link 
                    to={`/blog/${post.slug}`} 
                    className="mt-auto inline-flex items-center gap-2 text-primary font-label-sm text-xs uppercase tracking-wider hover:underline"
                  >
                    <Terminal className="w-4 h-4" /> {language === 'AZ' ? 'Məqaləni oxu' : (language === 'RU' ? 'Читать статью' : 'Read Article')}
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </main>
    </motion.div>
  );
};

export default BlogPage;
