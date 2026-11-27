import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, ExternalLink, X, CheckCircle2, Layers, Info, Star } from 'lucide-react';
import DecryptText from '@/components/DecryptText';
import TiltedCard from '@/components/reactbits/TiltedCard';
import useDocumentMetadata from '@/hooks/useDocumentMetadata';
import { useLanguage } from '@/context/LanguageContext';

const projectDetailsMapping = {
  "SoleStyle-Shoe-Store-Website": {
    features: {
      AZ: [
        "Tam responsiv MERN Stack e-ticarət platforması",
        "İstifadəçi qeydiyyatı & JWT autentifikasiyası",
        "Dinamik Səbət və Sevimlilər (Cart & Wishlist) idarəetməsi",
        "Məhsul süzgəcləri və Kateqoriya strukturu"
      ],
      EN: [
        "Full responsive MERN Stack e-commerce platform",
        "User Registration & JWT Authentication",
        "Dynamic Cart & Wishlist management system",
        "Product Filtering & Category organization"
      ],
      RU: [
        "Полнофункциональная MERN Stack e-commerce платформа",
        "Регистрация пользователей и JWT аутентификация",
        "Динамическая корзина и список избранного",
        "Фильтрация товаров и структура категорий"
      ]
    },
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"]
  },
  "Vortex-Game-Store-Website": {
    features: {
      AZ: [
        "Oyun mağazası interfeysi və kiber dizayn",
        "Dinamik slider və Populyar oyun süzgəcləri",
        "Xüsusi endirimli kodlar və kupon sistemi",
        "Sürətli səhifə keçidləri və animasiyalar"
      ],
      EN: [
        "Gaming store storefront with cyber aesthetic",
        "Dynamic slider & Popular game filters",
        "Special discount codes & coupon system",
        "Fast page transitions & smooth animations"
      ],
      RU: [
        "Игровой магазин с кибер-эстетикой",
        "Динамический слайдер и фильтрация популярных игр",
        "Система промокодов и скидочных купонов",
        "Быстрые переходы и анимация страниц"
      ]
    },
    stack: ["React", "Tailwind CSS", "Framer Motion", "JavaScript", "REST API"]
  },
  "Car-Sale-Website": {
    features: {
      AZ: [
        "Avtomobil alqı-satqısı və icarəsi platforması",
        "Marka, Model və Qiymət üzrə ətraflı süzgəc",
        "Brendlər kataloqu və avtomobil spesifikasiyaları",
        "Təmiz UI/UX və mobil uyğunluq"
      ],
      EN: [
        "Car sale and rental management showcase",
        "Detailed filtering by Make, Model, and Price",
        "Brand catalogue & technical specifications",
        "Clean UI/UX and full mobile responsiveness"
      ],
      RU: [
        "Платформа купли-продажи и аренды автомобилей",
        "Детальная фильтрация по марке, модели и цене",
        "Каталог брендов и спецификации авто",
        "Чистый UI/UX и мобильная адаптивность"
      ]
    },
    stack: ["React", "CSS3", "JavaScript", "HTML5", "Responsive Web Design"]
  },
  "Movie-Website": {
    features: {
      AZ: [
        "StreamLab kinoteatr və film izləmə platforması",
        "Treyler baxışı və IMDb reytinq inteqrasiyası",
        "Top filmlər və janr üzrə kateqoriyalar",
        "Qaranlıq kiber interfeys dizaynı"
      ],
      EN: [
        "StreamLab movie streaming interface",
        "Trailer preview & IMDb ratings integration",
        "Top hits showcase & genre categories",
        "Dark cybernetic aesthetic design"
      ],
      RU: [
        "Платформа онлайн-кинотеатра StreamLab",
        "Просмотр трейлеров и интеграция рейтинга IMDb",
        "Категории по жанрам и популярные фильмы",
        "Темный кибернетический интерфейс"
      ]
    },
    stack: ["React", "Tailwind CSS", "JavaScript", "Media Player Integration"]
  },
  "Shop-System": {
    features: {
      AZ: [
        "Elektronika və texnologiya mağazası",
        "Qiymət diapazonu süzgəci və canlı axtarış",
        "Dinamik səbət və məhsul kartları",
        "İstifadəçi dostu panel dizaynı"
      ],
      EN: [
        "Electronics & Tech Store dashboard",
        "Price range filter & instant live search",
        "Dynamic cart & product card system",
        "User-friendly minimalist dashboard design"
      ],
      RU: [
        "Магазин электроники и техники",
        "Фильтр диапазона цен и мгновенный поиск",
        "Динамическая корзина и карточки товаров",
        "Удобный интерфейс панели управления"
      ]
    },
    stack: ["React", "JavaScript", "Tailwind CSS", "State Management"]
  },
  "NexaVerse-Website": {
    features: {
      AZ: [
        "Futuristik kiber grid portali və açılış səhifəsi",
        "Heksaqonal düymələr və animasiyalı UI effekti",
        "Xidmətlər, Qalereya və Haqqımızda bölmələri",
        "Yüksək performanslı responsive dizayn"
      ],
      EN: [
        "Futuristic cyber grid portal & landing page",
        "Hexagonal menu grid & animated UI elements",
        "Services, Gallery & About section breakdown",
        "High performance responsive web layout"
      ],
      RU: [
        "Футуристический кибер-портал и лендинг",
        "Гексагональная сетка меню и интерактивный UI",
        "Разделы Услуг, Галереи и Информации",
        "Высокопроизводительная адаптивная верстка"
      ]
    },
    stack: ["HTML5", "CSS3", "JavaScript", "Cyber Grid FX"]
  }
};

const ProjectsPage = () => {
  const { t, language } = useLanguage();
  useDocumentMetadata(t('nav.projects'), 'Browse my real-time GitHub repositories, open-source projects, and systems architecture platforms.');
  
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
        description: "Tam responsiv MERN Stack e-ticarət platforması. İstifadəçi qeydiyyatı, JWT autentifikasiyası, səbət və istək siyahısı.",
        category: "Web",
        tags: ["React / Node.js"],
        stars: 5,
        imgSrc: "/project-previews/solestyle.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/SoleStyle-Shoe-Store-Website",
        liveUrl: "https://solestyle.vercel.app",
        features: projectDetailsMapping["SoleStyle-Shoe-Store-Website"].features[language] || projectDetailsMapping["SoleStyle-Shoe-Store-Website"].features.AZ,
        stack: projectDetailsMapping["SoleStyle-Shoe-Store-Website"].stack
      },
      {
        title: "Vortex-Game-Store-Website",
        description: "Oyun mağazası interfeysi və kiber dizayn. Dinamik slider, populyar oyun süzgəcləri və kupon sistemi.",
        category: "Web",
        tags: ["React"],
        stars: 4,
        imgSrc: "/project-previews/vortex.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/Vortex-Game-Store-Website",
        liveUrl: null,
        features: projectDetailsMapping["Vortex-Game-Store-Website"].features[language] || projectDetailsMapping["Vortex-Game-Store-Website"].features.AZ,
        stack: projectDetailsMapping["Vortex-Game-Store-Website"].stack
      },
      {
        title: "Car-Sale-Website",
        description: "Avtomobil alqı-satqısı və icarəsi platforması. Marka, Model və Qiymət üzrə ətraflı süzgəc.",
        category: "Web",
        tags: ["JavaScript"],
        stars: 3,
        imgSrc: "/project-previews/cars.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/Car-Sale-Website",
        liveUrl: null,
        features: projectDetailsMapping["Car-Sale-Website"].features[language] || projectDetailsMapping["Car-Sale-Website"].features.AZ,
        stack: projectDetailsMapping["Car-Sale-Website"].stack
      },
      {
        title: "Movie-Website",
        description: "StreamLab kinoteatr və film izləmə platforması. Treyler baxışı və IMDb reytinq inteqrasiyası.",
        category: "Web",
        tags: ["React"],
        stars: 3,
        imgSrc: "/project-previews/movie.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/Movie-Website",
        liveUrl: null,
        features: projectDetailsMapping["Movie-Website"].features[language] || projectDetailsMapping["Movie-Website"].features.AZ,
        stack: projectDetailsMapping["Movie-Website"].stack
      },
      {
        title: "NexaVerse-Website",
        description: "Texnologiya və innovasiya yönümlü müasir interfeysli landing page və veb platforma.",
        category: "Web",
        tags: ["JavaScript"],
        stars: 2,
        imgSrc: "/project-previews/nexaverse.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/NexaVerse-Website",
        liveUrl: null,
        features: ["Müasir proqram təminatı arxitekturası", "Kodun optimallaşdırılması", "Mobil uyğunluq"],
        stack: ["React", "Tailwind CSS", "JavaScript"]
      },
      {
        title: "Shop-System",
        description: "Elektronika və texnologiya mağazası. Qiymət diapazonu süzgəci və canlı axtarış.",
        category: "Web",
        tags: ["JavaScript"],
        stars: 2,
        imgSrc: "/project-previews/shop.webp?v=1.1",
        repoUrl: "https://github.com/NotGoodGaming6/Shop-System",
        liveUrl: null,
        features: projectDetailsMapping["Shop-System"] ? (projectDetailsMapping["Shop-System"].features[language] || projectDetailsMapping["Shop-System"].features.AZ) : ["Dinamik səbət və məhsul kartları"],
        stack: ["React", "JavaScript", "CSS3"]
      }
    ];

    fetch('https://api.github.com/users/NotGoodGaming6/repos?sort=updated&per_page=15')
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data
            .filter((repo) => !repo.fork)
            .map((repo) => {
              const lang = repo.language ? repo.language.toLowerCase() : '';
              let cat = "Web";
              if (["go", "rust", "python", "c++", "c", "dockerfile"].includes(lang)) {
                cat = "System Architecture";
              }
              const details = projectDetailsMapping[repo.name] || {
                features: {
                  AZ: ["Müasir proqram təminatı arxitekturası", "Kodun optimallaşdırılması və təmiz arxitektura", "Mobil və masaüstü cihazlara tam uyğunluq"],
                  EN: ["Modern software architecture & design pattern", "Clean code standards & performance optimization", "Full mobile and desktop responsiveness"],
                  RU: ["Современная архитектура программного обеспечения", "Стандарты чистого кода и оптимизация производительности", "Полная адаптивность для мобильных и ПК устройств"]
                },
                stack: [repo.language || "JavaScript", "HTML5", "CSS3", "Git"]
              };

              return {
                title: repo.name,
                description: repo.description || t('projects.noDesc'),
                category: cat,
                tags: [repo.language || "HTML"],
                stars: repo.stargazers_count ?? 0,
                imgSrc: localPreviews[repo.name]
                  ? localPreviews[repo.name]
                  : (repo.homepage 
                      ? `https://api.microlink.io?url=${encodeURIComponent(repo.homepage)}&screenshot=true&embed=screenshot.url&screenshot.type=jpeg&screenshot.quality=70`
                      : `https://opengraph.githubassets.com/1/${repo.full_name}`),
                repoUrl: repo.html_url,
                liveUrl: repo.homepage || null,
                features: details.features[language] || details.features.AZ,
                stack: details.stack
              };
            });
          setProjects(formatted);
        } else {
          setProjects(fallbackProjects);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.warn('Using fallback projects due to GitHub API error:', err);
        setProjects(fallbackProjects);
        setLoading(false);
      });
  }, [t, language]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 md:px-6 py-12"
    >
      <header className="mb-12 border-b border-white/5 pb-8">
        <h1 className="font-display-lg text-4xl md:text-5xl text-on-surface tracking-tight mb-4">
          <DecryptText text={t('projects.title')} speed={40} />
        </h1>
        <p className="font-body-md text-on-surface-variant max-w-[65ch] text-sm md:text-base leading-relaxed">
          {language === 'AZ' 
            ? 'Open-source repozitoriyalarım, veb platformalarım və arxitektura həllərim.'
            : (language === 'RU' 
                ? 'Мои опенсорс репозитории, веб-платформы и архитектурные решения.' 
                : 'Explore my open-source repositories, full-stack web applications, and technical architectures.')}
        </p>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-surface-container-low border border-white/5 rounded-lg p-6 flex flex-col gap-4 animate-pulse">
              <div className="aspect-video bg-white/5 rounded w-full"></div>
              <div className="h-6 bg-white/10 rounded w-2/3"></div>
              <div className="h-4 bg-white/5 rounded w-full"></div>
              <div className="h-4 bg-white/5 rounded w-5/6"></div>
              <div className="flex gap-2">
                <div className="h-6 bg-white/10 rounded w-16"></div>
                <div className="h-6 bg-white/10 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <TiltedCard key={project.title} maxTilt={8} scale={1.03} className="h-full">
              <motion.article
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-surface-container-low/90 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden group hover:border-primary/50 transition-all duration-300 flex flex-col h-full shadow-[0_12px_30px_-14px_rgba(0,0,0,0.4)] relative"
              >
                <div 
                  onClick={() => setSelectedProject(project)}
                  className="h-52 w-full aspect-video overflow-hidden relative cursor-pointer"
                >
                  <img 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
                    alt={project.title} 
                    src={project.imgSrc}
                    width="800"
                    height="450"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent opacity-80"></div>
                  {index === 0 && (
                    <span className="absolute top-3 left-3 bg-primary text-background font-label-sm text-[10px] uppercase font-bold px-2.5 py-1 rounded shadow">
                      FEATURED
                    </span>
                  )}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/80 backdrop-blur-md text-primary px-2.5 py-1 rounded font-label-sm text-[10px] uppercase flex items-center gap-1 border border-primary/30">
                    <Info className="w-3 h-3" /> {t('projects.details')}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow relative">
                  <h3 
                    onClick={() => setSelectedProject(project)}
                    className="font-headline-md text-xl text-on-surface mb-3 group-hover:text-primary transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant flex-grow mb-6 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="font-label-sm text-[10px] uppercase bg-primary/10 text-primary px-2.5 py-1 rounded border border-primary/20">
                        {tag}
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1 font-label-sm text-[10px] bg-white/5 text-on-surface-variant px-2 py-1 rounded border border-white/10 tabular-nums">
                      <Star className="w-3 h-3 text-primary" />
                      {project.stars}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-1.5 font-label-sm text-xs text-primary hover:underline uppercase tracking-wider font-bold"
                    >
                      <Info className="w-3.5 h-3.5" /> {t('projects.details')}
                    </button>

                    <div className="flex items-center gap-4">
                      {project.repoUrl && (
                        <a href={project.repoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-label-sm text-xs text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider" title="GitHub Repository">
                          <Code className="w-4 h-4" /> {t('projects.repo')}
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-label-sm text-xs text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider" title="Live Website">
                          <ExternalLink className="w-4 h-4" /> {t('projects.live')}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
              </TiltedCard>
          ))}
          </AnimatePresence>
        </section>
      )}

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full bg-background border border-primary/25 rounded-2xl overflow-hidden shadow-2xl text-on-surface max-h-[90vh] flex flex-col"
            >
              <div className="relative h-60 w-full shrink-0 overflow-hidden">
                <img 
                  src={selectedProject.imgSrc} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t('projects.close')}
                  className="absolute top-4 right-4 bg-background/80 hover:bg-primary hover:text-background text-on-surface p-2 rounded-full backdrop-blur-md border border-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <div className="flex items-center gap-2 mb-1">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="font-label-sm text-[11px] uppercase bg-primary/20 border border-primary/30 text-primary px-2 py-0.5 rounded backdrop-blur-sm font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-display-lg text-2xl md:text-3xl text-on-surface">{selectedProject.title}</h2>
                </div>
              </div>

              <div className="p-6 overflow-y-auto space-y-6 flex-grow">
                <div>
                  <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <h4 className="font-headline-md text-sm uppercase text-primary tracking-wider flex items-center gap-2 mb-3 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {t('projects.featuresTitle')}
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {selectedProject.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-on-surface/90 bg-white/5 p-2.5 rounded border border-white/5">
                        <span className="text-primary font-bold">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <h4 className="font-headline-md text-sm uppercase text-primary tracking-wider flex items-center gap-2 mb-3 font-bold">
                    <Layers className="w-4 h-4 text-primary" /> {t('projects.techStackTitle')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span key={tech} className="bg-primary/10 border border-primary/20 text-primary font-label-sm text-xs px-3 py-1.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-white/10 bg-white/5 flex items-center justify-between gap-4 shrink-0">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded border border-white/10 text-on-surface-variant hover:text-primary font-label-sm text-xs uppercase tracking-wider transition-colors"
                >
                  {t('projects.close')}
                </button>

                <div className="flex gap-3">
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-on-surface font-label-sm text-xs uppercase tracking-wider flex items-center gap-2 transition-colors border border-white/10"
                    >
                      <Code className="w-4 h-4" /> {t('projects.repo')}
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded bg-primary hover:bg-primary/90 text-background font-label-sm text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors shadow-[0_0_15px_var(--primary-glow-color)]"
                    >
                      <ExternalLink className="w-4 h-4" /> {t('projects.live')}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectsPage;
