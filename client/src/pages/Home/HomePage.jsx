import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Terminal, ArrowRight, Code, Database, Cpu, Globe, Server, MapPin, GraduationCap, Mail, Briefcase } from 'lucide-react';
import SplitText from '@/components/reactbits/SplitText';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import BlurText from '@/components/reactbits/BlurText';
import ClickSpark from '@/components/reactbits/ClickSpark';
import DecryptText from '@/components/DecryptText';
import useDocumentMetadata from '@/hooks/useDocumentMetadata';
import { useLanguage } from '@/context/LanguageContext';
import { animate, stagger, createScope } from 'animejs';

const TechIconsSection = ({ technologies, t }) => {
  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const scope = createScope({ root: sectionRef.current }).add(() => {
            animate('.tech-icon-item', {
              opacity: [0, 1],
              translateY: [40, 0],
              scale: [0.5, 1],
              delay: stagger(100, { start: 200 }),
              duration: 800,
              ease: 'outElastic(1, .6)',
            });
          });

          return () => scope.revert();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-4 md:px-6 max-w-7xl mx-auto border-t border-white/5">
      <div className="text-center mb-16">
        <h2 className="font-headline-md text-2xl text-on-surface mb-4">{t('home.coreTech')}</h2>
        <p className="font-body-md text-on-surface-variant">{t('home.coreTechSub')}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-8 md:gap-16">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="tech-icon-item flex flex-col items-center gap-3 cursor-pointer text-on-surface-variant hover:text-primary hover:scale-110 transition-all duration-300"
            style={{ opacity: 0 }}
          >
            {tech.icon}
            <span className="font-label-sm text-xs">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

const HomePage = () => {
  const { t } = useLanguage();
  useDocumentMetadata(t('nav.home'), 'Welcome to my professional tech portfolio detailing my scalable web systems and frontend architectures.');
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const localPreviews = {
      "SoleStyle-Shoe-Store-Website": "/project-previews/solestyle.webp?v=1.1",
      "SoleStyle": "/project-previews/solestyle.webp?v=1.1",
      "Car-Sale-Website": "/project-previews/cars.webp?v=1.1",
      "Movie-Website": "/project-previews/movie.webp?v=1.1",
      "NexaVerse-Website": "/project-previews/nexaverse.webp?v=1.1",
      "Shop-System": "/project-previews/shop.webp?v=1.1",
      "Vortex-Game-Store-Website": "/project-previews/vortex.webp?v=1.1"
    };

    const fallbackProjects = [
      {
        title: "SoleStyle-Shoe-Store-Website",
        description: "Müasir MERN Stack e-ticarət ayaqqabı mağazası platforması. Filterləmə, səbət, istifadəçi profili və dinamik interfeys.",
        tags: ["React / Node.js", "⭐ 5"],
        imgSrc: "/project-previews/solestyle.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/SoleStyle-Shoe-Store-Website"
      },
      {
        title: "Vortex-Game-Store-Website",
        description: "Oyunlar üçün rəqəmsal mağaza platforması. Oyun kataloqu, səbət və kiber interfeys.",
        tags: ["React / Tailwind", "⭐ 4"],
        imgSrc: "/project-previews/vortex.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/Vortex-Game-Store-Website"
      },
      {
        title: "Car-Sale-Website",
        description: "Avtomobil alqı-satqısı və icarəsi platforması. Marka, Model və Qiymət üzrə ətraflı süzgəc.",
        tags: ["JavaScript", "⭐ 3"],
        imgSrc: "/project-previews/cars.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/Car-Sale-Website"
      }
    ];

    fetch('https://api.github.com/users/NotGoodGaming6/repos?sort=updated&per_page=10')
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data
            .filter((repo) => !repo.fork)
            .slice(0, 3)
            .map((repo) => ({
              title: repo.name,
              description: repo.description || t('projects.noDesc'),
              tags: [repo.language || "HTML", `⭐ ${repo.stargazers_count}`],
              imgSrc: localPreviews[repo.name]
                ? localPreviews[repo.name]
                : (repo.homepage 
                    ? `https://api.microlink.io?url=${encodeURIComponent(repo.homepage)}&screenshot=true&embed=screenshot.url&screenshot.type=jpeg&screenshot.quality=70`
                    : `https://opengraph.githubassets.com/1/${repo.full_name}`),
              repoUrl: repo.html_url
            }));
          setFeaturedProjects(formatted);
        } else {
          setFeaturedProjects(fallbackProjects);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.warn('Using fallback projects due to GitHub API error:', err);
        setFeaturedProjects(fallbackProjects);
        setLoading(false);
      });
  }, [t]);

  const technologies = [
    { name: "JavaScript", icon: <i className="devicon-javascript-plain coloured text-5xl"></i> },
    { name: "React", icon: <i className="devicon-react-original coloured text-5xl"></i> },
    { name: "Node.js", icon: <i className="devicon-nodejs-plain coloured text-5xl"></i> },
    { name: "MongoDB", icon: <i className="devicon-mongodb-plain coloured text-5xl"></i> },
    { name: "Tailwind CSS", icon: <i className="devicon-tailwindcss-plain coloured text-5xl"></i> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <section className="min-h-[calc(100vh-80px)] flex items-center px-4 md:px-6 max-w-7xl mx-auto relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background -z-10 pointer-events-none"></div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full relative z-10 py-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="md:col-span-7 flex flex-col justify-center"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-ping"></span>
              <span className="font-label-sm text-sm text-primary uppercase tracking-widest font-bold">{t('home.systemOnline')}</span>
              <span className="text-white/20">•</span>
              <span className="font-label-sm text-xs bg-primary/10 text-primary px-2.5 py-0.5 rounded border border-primary/20">{t('home.openToWork')}</span>
            </motion.div>
            
            <h1 className="font-display-lg text-3xl sm:text-5xl md:text-6xl text-on-surface mb-4 leading-tight">
              <SplitText
                text={t('home.heroTitle')}
                delay={25}
                duration={0.6}
                ease="easeOut"
                splitBy="chars"
                from={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                to={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                threshold={0.1}
              />
              <span className="cursor-pulse"></span>
            </h1>

            <p className="font-headline-md text-lg sm:text-xl text-primary mb-6 font-bold flex flex-wrap items-center gap-2">
              <span>{t('home.name')}</span>
              <span className="text-primary/40">/</span>
              <span className="text-on-surface-variant font-normal text-base sm:text-lg">{t('home.role')}</span>
            </p>

            <div className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant mb-8 sm:mb-10 max-w-2xl border-l border-primary/40 pl-4 bg-primary/5 py-2 rounded-r-lg">
              <BlurText
                text={t('home.heroBio')}
                delay={30}
                duration={0.6}
                blur={12}
                splitBy="words"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <ClickSpark className="w-full sm:w-auto" sparkColor="var(--primary-color)" sparkCount={10} sparkSize={8}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                  <Link to="/projects" className="bg-primary text-background font-label-sm text-sm uppercase px-8 py-4 border border-transparent scan-line font-bold block rounded text-center shadow-[0_0_15px_var(--primary-glow-btn)]">
                    {t('home.viewWork')}
                  </Link>
                </motion.div>
              </ClickSpark>
              <ClickSpark className="w-full sm:w-auto" sparkColor="var(--primary-color)" sparkCount={6} sparkSize={6}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                  <Link to="/contact" className="border border-outline text-on-surface-variant font-label-sm text-sm uppercase px-8 py-4 hover:border-primary hover:text-primary transition-colors block text-center rounded">
                    {t('home.contactMe')}
                  </Link>
                </motion.div>
              </ClickSpark>
            </div>
          </motion.div>
          
          <div className="md:col-span-5 flex items-center justify-center relative">
            <motion.div 
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute w-72 h-72 rounded-full bg-primary/20 blur-3xl"
            ></motion.div>
            
            <SpotlightCard
              spotlightColor="var(--primary-glow-color)"
              spotlightSize={500}
              className="w-full max-w-md"
            >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
              className="relative w-full glass-panel p-8 rounded-2xl border border-primary/30 shadow-[0_0_40px_var(--primary-glow-color)] text-center flex flex-col items-center gap-6"
            >
              <div className="relative w-60 h-60 sm:w-64 sm:h-64 rounded-full p-2 bg-gradient-to-tr from-primary via-white/20 to-primary/40 shadow-[0_0_30px_var(--primary-glow-color)]">
                <img 
                  src="/ProfilePicture.webp" 
                  alt="Elvin Nəbiyev"
                  width="256"
                  height="256"
                  fetchPriority="high"
                  decoding="async"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop";
                  }}
                  className="w-full h-full object-cover object-top rounded-full border-2 border-[var(--app-bg)]"
                />
                <span className="absolute bottom-3 right-3 w-6 h-6 bg-green-500 border-2 border-[var(--app-bg)] rounded-full shadow-[0_0_12px_#22c55e]" title={t('home.openToWork')}></span>
              </div>

              <div>
                <h3 className="font-display-lg text-2xl text-on-surface">{t('home.name')}</h3>
                <p className="font-label-sm text-xs text-primary uppercase tracking-wider font-bold mt-0.5">{t('home.role')}</p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2 w-full">
                <a 
                  href="https://github.com/NotGoodGaming6" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-3 bg-white/5 hover:bg-primary/20 hover:text-primary rounded-lg border border-white/10 transition-colors font-label-sm text-xs uppercase flex items-center justify-center gap-2 font-bold"
                >
                  GitHub
                </a>
                <Link 
                  to="/contact" 
                  className="flex-1 py-2.5 px-3 bg-primary/10 hover:bg-primary text-primary hover:text-background rounded-lg border border-primary/30 transition-colors font-label-sm text-xs uppercase flex items-center justify-center gap-2 font-bold"
                >
                  <Mail className="w-4 h-4" /> {t('home.contactMe')}
                </Link>
              </div>
            </motion.div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-16">
          <h2 className="font-headline-md text-2xl text-on-surface flex items-center gap-4">
            <Terminal className="text-primary" />
            {t('home.featuredProjects')}
          </h2>
          <Link to="/projects" className="font-label-sm text-sm text-primary uppercase hover:underline flex items-center gap-2">
            {t('home.viewAll')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-surface-container-low border border-white/5 rounded-lg p-6 flex flex-col gap-4 animate-pulse">
                <div className="aspect-video bg-white/5 rounded w-full"></div>
                <div className="h-6 bg-white/10 rounded w-2/3"></div>
                <div className="h-4 bg-white/5 rounded w-full"></div>
                <div className="flex gap-2 mt-4">
                  <div className="h-6 bg-white/10 rounded w-16"></div>
                  <div className="h-6 bg-white/10 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <motion.a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 150, damping: 12 }}
                key={project.title}
                className="glass-panel p-6 rounded-lg glow-hover transition-all duration-300 group flex flex-col h-full cursor-pointer"
              >
                <div className="aspect-video bg-surface-container-highest rounded mb-6 relative overflow-hidden">
                  <img 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" 
                    alt={project.title}
                    src={project.imgSrc}
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-50"></div>
                </div>
                <h3 className="font-headline-md text-xl text-on-surface mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="font-body-md text-sm text-on-surface-variant mb-6 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-primary/10 text-primary font-label-sm text-xs px-3 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </section>

      <TechIconsSection technologies={technologies} t={t} />

      <section className="py-24 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="glass-panel rounded-xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5"></div>
          <div className="relative z-10">
            <h2 className="font-headline-md text-2xl text-on-surface mb-6">{t('home.readyBoxTitle')}</h2>
            <p className="font-body-md text-on-surface-variant mb-10 max-w-lg mx-auto">
              {t('home.readyBoxSub')}
            </p>
            <Link to="/contact" className="bg-primary text-background font-label-sm text-sm uppercase px-10 py-5 scan-line font-bold rounded inline-block">
              {t('home.initiateContact')}
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default HomePage;
