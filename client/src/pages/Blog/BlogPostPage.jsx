import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { marked } from 'marked';
import useDocumentMetadata from '@/hooks/useDocumentMetadata';
import { useLanguage } from '@/context/LanguageContext';
import { formatPostDate } from '@/utils/formatDate';

const BlogPostPage = () => {
  const { slug } = useParams();
  const { t, language } = useLanguage();
  const [postData, setPostData] = useState(null);
  const [contentHtml, setContentHtml] = useState('');
  const [loading, setLoading] = useState(true);

  useDocumentMetadata(postData ? (language === 'AZ' ? postData.title : (language === 'RU' ? postData.titleRU : postData.titleEN)) : t('nav.blog'), 'Technical Article details.');

  useEffect(() => {
    // 1. Fetch metadata
    fetch('/posts.json')
      .then((res) => res.json())
      .then((posts) => {
        const found = posts.find((p) => p.slug === slug);
        if (found) {
          setPostData(found);
          
          let mdFile = `/posts/${slug}.md`;
          if (language === 'EN') mdFile = `/posts/${slug}-en.md`;
          if (language === 'RU') mdFile = `/posts/${slug}-ru.md`;
          
          fetch(mdFile)
            .then((res) => {
              if (!res.ok && language !== 'AZ') {
                // If localized MD doesn't exist, fallback to default AZ MD
                return fetch(`/posts/${slug}.md`);
              }
              return res;
            })
            .then((res) => res.text())
            .then((text) => {
              // Convert Markdown to HTML
              setContentHtml(marked.parse(text));
              setLoading(false);
            })
            .catch((err) => {
              console.error(err);
              setLoading(false);
            });
        } else {
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [slug, language]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-16 space-y-6 animate-pulse min-h-[calc(100dvh-80px)]" aria-busy="true">
        <div className="h-4 w-24 bg-white/10 rounded" />
        <div className="h-10 w-3/4 bg-white/10 rounded" />
        <div className="aspect-video w-full bg-white/5 rounded-xl" />
        <div className="space-y-3 pt-4">
          <div className="h-4 w-full bg-white/5 rounded" />
          <div className="h-4 w-5/6 bg-white/5 rounded" />
          <div className="h-4 w-4/6 bg-white/5 rounded" />
        </div>
      </div>
    );
  }

  if (!postData) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl text-red-400 mb-6">Məqalə tapılmadı / Article not found</h1>
        <Link to="/blog" className="text-primary hover:underline flex items-center gap-2 justify-center">
          <ArrowLeft className="w-4 h-4" /> {t('blog.back')}
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full min-h-[calc(100dvh-80px)]"
    >
      <article className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-label-sm text-xs uppercase tracking-wider hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" /> {t('blog.back')}
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-6 text-xs text-on-surface-variant mb-4 font-code-snippet">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              {formatPostDate(postData.date, language)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {postData.readTime} {t('blog.readTime')}
            </span>
          </div>

          <h1 className="font-display-lg text-3xl md:text-5xl text-on-surface mb-6 leading-tight">
            {language === 'AZ' ? postData.title : (language === 'RU' ? postData.titleRU : postData.titleEN)}
          </h1>

          <div className="aspect-video w-full rounded-xl overflow-hidden border border-white/5 shadow-2xl">
            <img src={postData.cover} alt={postData.title} className="w-full h-full object-cover" />
          </div>
        </header>

        <div 
          className="max-w-none font-body-md text-on-surface space-y-6 leading-relaxed markdown-body"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </article>
    </motion.div>
  );
};

export default BlogPostPage;
