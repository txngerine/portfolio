import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Button from '../components/Buttons/Button';
import { getProject, getNextProject } from '../data/projects';
import { duration, ease } from '../utils/motion';

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' },
  transition: { duration: duration.slow, delay, ease: ease.out },
});

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      syncTouch: false,
    });
    let id;
    const raf = (time) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, [slug]);

  if (!project) return <Navigate to="/projects" replace />;

  const next = getNextProject(slug);
  const meta = [
    { label: 'Year', value: project.year },
    { label: 'Platform', value: project.platform },
    { label: 'Stack', value: project.categories.join(', ') },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-black text-[var(--primary)]" style={{ gap: 0, paddingBottom: 0 }}>
        {/* Header */}
        <section className="w-full px-4 md:px-8 pt-36 sm:pt-48 pb-12">
          <div className="max-w-[80rem] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, ease: ease.out }}
            >
              <Link
                to="/projects"
                className="text-[0.7rem] tracking-[0.3rem] uppercase font-bold text-[var(--brand)] hover:opacity-70 transition-opacity duration-300"
              >
                ← All Projects
              </Link>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.slow, delay: 0.1, ease: ease.out }}
              className="mt-8 text-[3rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] font-light uppercase leading-[0.9] tracking-[-0.03em]"
            >
              {project.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, delay: 0.3, ease: ease.out }}
              className="mt-6 text-[0.9rem] sm:text-[1.1rem] tracking-[0.05rem] uppercase font-light text-[#a0a0a0] max-w-[40rem]"
            >
              {project.tagline}
            </motion.p>
          </div>
        </section>

        {/* Cover */}
        <section className="w-full px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: duration.slow, delay: 0.2, ease: ease.out }}
            className="max-w-[80rem] mx-auto rounded-2xl overflow-hidden ring-1 ring-white/10"
          >
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="w-full aspect-[16/10] object-cover"
              decoding="async"
            />
          </motion.div>
        </section>

        {/* Overview */}
        <section className="w-full px-4 md:px-8 py-16 sm:py-32">
          <div className="max-w-[80rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            <motion.dl {...reveal()} className="lg:col-span-4 flex flex-col">
              {meta.map((m) => (
                <div key={m.label} className="py-5 border-b border-dashed border-[#373737]">
                  <dt className="text-[0.65rem] tracking-[0.3rem] uppercase text-[#707070] mb-2">{m.label}</dt>
                  <dd className="text-[1rem] uppercase font-light">{m.value}</dd>
                </div>
              ))}
              <div className="pt-8">
                <Button href={project.link}>
                  {project.linkLabel}
                </Button>
              </div>
            </motion.dl>

            <div className="lg:col-span-7 lg:col-start-6">
              <motion.div
                {...reveal()}
                className="text-[0.7rem] tracking-[0.4rem] uppercase font-bold text-[var(--brand)] mb-6"
              >
                Overview
              </motion.div>
              <motion.p
                {...reveal(0.1)}
                className="text-[1.2rem] md:text-[1.6rem] leading-[1.35] font-light text-[var(--primary)]"
              >
                {project.description}
              </motion.p>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="w-full px-4 md:px-8 pb-16 sm:pb-32">
          <div className="max-w-[80rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            <motion.div
              {...reveal()}
              className="lg:col-span-4 text-[0.7rem] tracking-[0.4rem] uppercase font-bold text-[var(--brand)]"
            >
              Highlights
            </motion.div>
            <ul className="lg:col-span-7 lg:col-start-6">
              {project.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  {...reveal(Math.min(i * 0.05, 0.25))}
                  className="flex gap-6 py-5 border-b border-dashed border-[#373737]"
                >
                  <span className="text-[0.7rem] tracking-[0.2rem] text-[var(--brand)] pt-1 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[0.95rem] md:text-[1.1rem] font-light leading-[1.4] text-[var(--primary)]/85">
                    {h}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next project */}
        <section className="w-full px-4 md:px-8 py-16 sm:py-32 border-t border-[#252525]">
          <div className="max-w-[80rem] mx-auto">
            <div className="text-[0.7rem] tracking-[0.4rem] uppercase font-bold text-[var(--brand)] mb-8">
              Next Project
            </div>
            <Link to={`/projects/${next.slug}`} className="group block">
              <h2 className="text-[2.5rem] sm:text-[5rem] md:text-[7rem] font-light uppercase leading-[0.9] tracking-[-0.03em] transition-colors duration-300 group-hover:text-[var(--brand)]">
                {next.title} <span aria-hidden="true">→</span>
              </h2>
              <p className="mt-4 text-[0.8rem] tracking-[0.05rem] uppercase text-[#707070]">{next.tagline}</p>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProjectDetail;
