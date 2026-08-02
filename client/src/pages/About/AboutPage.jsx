import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, History, Globe, Database, Cloud, Award } from 'lucide-react';
import DecryptText from '@/components/DecryptText';
import GradientText from '@/components/reactbits/GradientText';
import ScrollReveal from '@/components/reactbits/ScrollReveal';
import useDocumentMetadata from '@/hooks/useDocumentMetadata';
import { useLanguage } from '@/context/LanguageContext';

const AboutPage = () => {
  const { t } = useLanguage();
  useDocumentMetadata(t('nav.about'), 'Get to know my software engineering execution history, milestones, and core backend/frontend competencies.');

  const skills = [
    {
      category: t('about.frontend'),
      icon: <Globe className="w-6 h-6 text-primary" />,
      tags: [
        { name: "HTML5", icon: "devicon-html5-plain coloured" },
        { name: "CSS3", icon: "devicon-css3-plain coloured" },
        { name: "JavaScript", icon: "devicon-javascript-plain coloured" },
        { name: "React", icon: "devicon-react-original coloured" },
        { name: "Tailwind", icon: "devicon-tailwindcss-plain coloured" }
      ],
      colspan: "md:col-span-2"
    },
    {
      category: t('about.backend'),
      icon: <Database className="w-6 h-6 text-primary" />,
      list: [
        { name: "Node.js", icon: "devicon-nodejs-plain" },
        { name: "Express.js", icon: "devicon-express-original" }
      ],
      colspan: "md:col-span-1"
    },
    {
      category: t('about.infrastructure'),
      icon: <Cloud className="w-6 h-6 text-primary" />,
      list: [
        { name: "MongoDB", icon: "devicon-mongodb-plain" },
        { name: "GitHub / Git", icon: "devicon-git-plain" },
        { name: "Google Antigravity", icon: "devicon-google-plain" },
        { name: "Google Stitch", icon: "devicon-google-plain" }
      ],
      colspan: "md:col-span-1"
    },
  ];

  const milestones = t('about.milestones');
  const certificates = t('about.certificates');

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <header className="mb-24 text-center md:text-left mt-8">
          <h1 className="font-display-lg text-4xl md:text-6xl mb-4">
            &gt; <GradientText
              text={t('about.whoami')}
              colors={['#00daf3', '#00ff88', '#a78bfa', '#00daf3']}
              animationSpeed={5}
              className="font-display-lg"
            /><span className="cursor-pulse"></span>
          </h1>
          <p className="font-body-lg text-lg text-on-surface-variant max-w-2xl">
            {t('about.subtitle')}
          </p>
        </header>

        <section className="mb-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 order-2 md:order-1">
            <div className="glass-panel p-8 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
              <h2 className="font-headline-md text-xl text-primary mb-6">{t('about.sysBioTitle')}</h2>
              <div className="font-body-md text-sm text-on-surface space-y-4">
                <p>{t('about.bio1')}</p>
                <p>{t('about.bio2')}</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 sm:gap-4">
                <span className="bg-primary/10 text-primary font-label-sm text-xs px-3 py-1 rounded">SYSTEMS</span>
                <span className="bg-primary/10 text-primary font-label-sm text-xs px-3 py-1 rounded">ARCHITECTURE</span>
                <span className="bg-primary/10 text-primary font-label-sm text-xs px-3 py-1 rounded">UI/UX</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 order-1 md:order-2 relative rounded-xl overflow-hidden glass-panel p-6 border border-primary/20 flex flex-col md:flex-row items-center gap-6">
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full shrink-0 overflow-hidden border-2 border-primary shadow-[0_0_35px_var(--primary-glow-color)]">
              <img 
                src="/ProfilePicture.webp" 
                alt="Elvin Nəbiyev"
                width="288"
                height="288"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop";
                }}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-center space-y-3 text-center md:text-left">
              <h3 className="font-display-lg text-2xl text-on-surface">Elvin Nəbiyev</h3>
              <p className="font-label-sm text-xs text-primary uppercase font-bold tracking-wider">Full-Stack Software Engineer (MERN Stack)</p>
              <div className="font-body-md text-xs text-on-surface-variant space-y-1">
                <p>📍 Bakı, Azərbaycan</p>
                <p>🎓 Bakı Dövlət Universiteti — Kompüter Elmləri (4-cü kurs)</p>
                <p>💼 Codeart Training Center — Full-Stack Developer Mentorship</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24">
          <h2 className="font-headline-md text-2xl text-primary mb-8 flex items-center gap-2">
            <Terminal className="w-6 h-6" />
            {t('about.skillsHeader')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={skill.category}
                className={`glass-panel p-6 rounded-xl flex flex-col justify-between group min-h-[250px] ${skill.colspan}`}
              >
                <div className="flex justify-between items-start">
                  <h3 className="font-label-sm text-xs text-on-surface-variant uppercase tracking-widest">{skill.category}</h3>
                  {skill.icon}
                </div>
                <div>
                  {skill.tags && (
                    <div className="flex flex-wrap gap-3 mt-4">
                      {skill.tags.map((tag) => (
                        <div key={tag.name} className="flex items-center gap-1.5 bg-primary/5 border border-primary/20 text-primary font-label-sm text-xs px-3 py-1.5 rounded hover:bg-primary/10 transition-colors">
                          <i className={`${tag.icon} text-base`}></i>
                          <span>{tag.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {skill.list && (
                    <ul className="font-code-snippet text-sm text-on-surface space-y-3 mt-4">
                      {skill.list.map((item) => (
                        <li key={item.name} className="flex items-center gap-2">
                          <i className={`${item.icon} text-primary text-base w-5 text-center`}></i>
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 rounded-xl md:col-span-2 flex flex-col justify-center items-center group relative overflow-hidden min-h-[200px]"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-center z-10">
                <div className="font-display-lg text-5xl text-primary mb-2">2026</div>
                <div className="font-label-sm text-xs text-on-surface-variant uppercase tracking-widest">{t('about.uptime')}</div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mb-24 relative">
          <h2 className="font-headline-md text-2xl text-primary mb-12 text-center md:text-left flex items-center gap-2">
            <History className="w-6 h-6" />
            {t('about.historyHeader')}
          </h2>
          <div className="relative py-8">
            <div className="hidden md:block timeline-line"></div>
            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  key={milestone.company}
                  className={`relative flex flex-col md:flex-row justify-between items-center w-full ${
                    index % 2 === 1 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <motion.div 
                    whileHover={{ scale: 1.3 }}
                    className="hidden md:block timeline-dot cursor-pointer"
                  ></motion.div>
                  <div className={`w-full md:w-[45%] mb-4 md:mb-0 ${
                    index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
                  }`}>
                    <h3 className="font-headline-md text-lg text-on-surface">{milestone.role}</h3>
                    <div className="font-label-sm text-xs text-primary mb-2 mt-1">
                      {milestone.company} // {milestone.period}
                    </div>
                  </div>
                  <div className={`w-full md:w-[45%] ${
                    index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'
                  }`}>
                    <ScrollReveal direction={index % 2 === 0 ? 'right' : 'left'} delay={0.1} blur={true} className="w-full">
                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="glass-panel p-6 rounded-xl cursor-pointer w-full"
                      >
                        <p className="font-body-md text-sm text-on-surface-variant">
                          {milestone.description}
                        </p>
                      </motion.div>
                    </ScrollReveal>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {certificates && certificates.length > 0 && (
          <section className="mb-24">
            <h2 className="font-headline-md text-2xl text-primary mb-12 flex items-center gap-2">
              <Award className="w-6 h-6" />
              {t('about.certificatesHeader')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {certificates.map((cert) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  viewport={{ once: true }}
                  key={cert.title}
                  className="glass-panel p-6 rounded-xl border border-white/5 hover:border-primary/40 transition-all duration-300 flex flex-col md:flex-row gap-6 items-center"
                >
                  <div className="w-20 h-20 rounded bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 relative overflow-hidden border border-primary/20">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                    <Award className="w-10 h-10 relative z-10" />
                  </div>
                  <div>
                    <h3 className="font-headline-md text-lg text-on-surface mb-1">{cert.title}</h3>
                    <div className="font-label-sm text-xs text-primary mb-3 uppercase tracking-wider">{cert.issuer}</div>
                    <p className="font-body-md text-sm text-on-surface-variant">{cert.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </main>
    </motion.div>
  );
};

export default AboutPage;
