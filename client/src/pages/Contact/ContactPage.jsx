import React, { useState } from 'react';
import { Mail, Code, Briefcase, MapPin, Send, Loader2, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DecryptText from '@/components/DecryptText';
import Magnet from '@/components/reactbits/Magnet';
import useDocumentMetadata from '@/hooks/useDocumentMetadata';
import { useLanguage } from '@/context/LanguageContext';

const ContactPage = () => {
  const { t } = useLanguage();
  useDocumentMetadata(t('nav.contact'), 'Initiate contact or send a message to discuss system architectures, consulting, and collaboration.');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('elvinnbiyev322@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleEmailClick = (e) => {
    if (window.innerWidth < 640) {
      e.preventDefault();
      handleCopyEmail();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: "d4e46092-b65c-4f05-8ea9-9c776a6b8813",
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-12 flex flex-col gap-12">
        <section className="flex flex-col gap-4 max-w-[65ch] mt-8">
          <h1 className="font-display-lg text-4xl md:text-6xl text-on-surface tracking-tight">
            <DecryptText text={t('contact.title')} />
          </h1>
          <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 glass-panel rounded-2xl p-8 glow-hover transition-all duration-300">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <label className="font-label-sm text-xs text-primary mb-2 block uppercase tracking-widest" htmlFor="name">
                    {t('contact.nameLabel')}
                  </label>
                  <input
                    className="w-full py-2.5 bg-transparent border-b border-white/15 focus:border-primary focus:outline-none text-on-surface placeholder:text-on-surface-variant/60 font-code-snippet text-sm transition-colors"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder={t('contact.namePlaceholder')}
                    required
                    type="text"
                  />
                </div>
                <div className="flex-1">
                  <label className="font-label-sm text-xs text-primary mb-2 block uppercase tracking-widest" htmlFor="email">
                    {t('contact.emailLabel')}
                  </label>
                  <input
                    className="w-full py-2.5 bg-transparent border-b border-white/15 focus:border-primary focus:outline-none text-on-surface placeholder:text-on-surface-variant/60 font-code-snippet text-sm transition-colors"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={t('contact.emailPlaceholder')}
                    required
                    type="email"
                  />
                </div>
              </div>
              
              <div>
                <label className="font-label-sm text-xs text-primary mb-2 block uppercase tracking-widest" htmlFor="subject">
                  {t('contact.subjectLabel')}
                </label>
                <input
                  className="w-full py-2.5 bg-transparent border-b border-white/15 focus:border-primary focus:outline-none text-on-surface placeholder:text-on-surface-variant/60 font-code-snippet text-sm transition-colors"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder={t('contact.subjectPlaceholder')}
                  required
                  type="text"
                />
              </div>
              
              <div>
                <label className="font-label-sm text-xs text-primary mb-2 block uppercase tracking-widest" htmlFor="message">
                  {t('contact.messageLabel')}
                </label>
                <textarea
                  className="w-full py-2.5 bg-transparent border-b border-white/15 focus:border-primary focus:outline-none text-on-surface placeholder:text-on-surface-variant/60 font-code-snippet text-sm transition-colors resize-none"
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t('contact.messagePlaceholder')}
                  required
                  rows="5"
                />
              </div>
              
              <div className="flex flex-col gap-4">
                <Magnet strength={0.25} range={150}>
                  <button 
                    disabled={status === 'sending'}
                    className="self-start px-8 py-3 bg-primary text-background font-headline-md text-sm uppercase font-bold rounded flex items-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" 
                    type="submit"
                  >
                    {status === 'sending' ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> {t('contact.sendingButton')}</>
                    ) : (
                      <><Send className="w-4 h-4" /> {t('contact.submitButton')}</>
                    )}
                  </button>
                </Magnet>

                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-green-400 font-code-snippet text-sm mt-2 border border-green-500/20 bg-green-500/5 p-3 rounded"
                  >
                    <CheckCircle2 className="w-4 h-4" /> {t('contact.successMessage')}
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-red-400 font-code-snippet text-sm mt-2 border border-red-500/20 bg-red-500/5 p-3 rounded"
                  >
                    <AlertCircle className="w-4 h-4" /> {t('contact.errorMessage')}
                  </motion.div>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="glass-panel rounded-lg p-8 flex flex-col gap-6 glow-hover transition-all duration-300">
              <h3 className="font-headline-md text-lg text-primary mb-2">{t('contact.channels')}</h3>
              
              <div className="flex items-center justify-between group gap-2">
                <a className="flex items-center gap-4 flex-1 min-w-0" href="mailto:elvinnbiyev322@gmail.com" onClick={handleEmailClick}>
                  <div className="w-10 h-10 shrink-0 rounded bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-sm text-[10px] text-on-surface-variant uppercase flex items-center gap-1.5">
                      {t('contact.email')}
                      {copied && <span className="text-emerald-400 font-bold sm:hidden">({t('contact.copiedShort')})</span>}
                    </span>
                    <span className="font-code-snippet text-sm text-on-surface group-hover:text-primary transition-colors truncate">elvinnbiyev322@gmail.com</span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="hidden sm:flex p-2 bg-white/5 hover:bg-primary/20 text-on-surface-variant hover:text-primary rounded border border-white/10 transition-colors items-center gap-1.5 font-label-sm text-[10px] uppercase shrink-0 cursor-pointer"
                  title={t('contact.copyEmail')}
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t('contact.copiedShort') : t('contact.copyEmail')}</span>
                </button>
              </div>

              <a className="flex items-center gap-4 group min-w-0" href="https://github.com/NotGoodGaming6" target="_blank" rel="noreferrer">
                <div className="w-10 h-10 shrink-0 rounded bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                  <Code className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-sm text-[10px] text-on-surface-variant uppercase">{t('contact.github')}</span>
                  <span className="font-code-snippet text-sm text-on-surface group-hover:text-primary transition-colors truncate">https://github.com/NotGoodGaming6</span>
                </div>
              </a>

              <a className="flex items-center gap-4 group min-w-0" href="https://www.linkedin.com/in/elvin-n%C9%99biyev-740a21421/" target="_blank" rel="noreferrer">
                <div className="w-10 h-10 shrink-0 rounded bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-sm text-[10px] text-on-surface-variant uppercase">{t('contact.linkedin')}</span>
                  <span className="font-code-snippet text-sm text-on-surface group-hover:text-primary transition-colors truncate">https://www.linkedin.com/in/elvin-nəbiyev-740a21421/</span>
                </div>
              </a>
            </div>

            <div className="glass-panel rounded-2xl p-6 flex items-center justify-between gap-4 glow-hover transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 shrink-0 rounded bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-[10px] text-on-surface-variant uppercase">UTC+4</span>
                  <span className="font-code-snippet text-sm text-on-surface">{t('contact.location')}</span>
                </div>
              </div>
              <span className="font-code-snippet text-xs text-primary tabular-nums">40.4093° N, 49.8671° E</span>
            </div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {copied && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 bg-surface-container border border-primary/40 text-primary px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 backdrop-blur-xl"
          >
            <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center text-primary">
              <Check className="w-4 h-4" />
            </div>
            <span className="font-code-snippet text-xs font-bold text-on-surface">{t('contact.emailCopied')}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ContactPage;
