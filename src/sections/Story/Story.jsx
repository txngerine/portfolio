import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { duration, ease } from '../../utils/motion';

const chapters = [
  {
    label: 'Early days',
    title: 'Curiosity',
    image: '/images/story.jpg',
    text: 'My journey into programming started during my teenage years, driven by a genuine passion for technology and creativity. I was fascinated by how ideas could be transformed into real products that people use every day. What began as curiosity quickly turned into countless hours of learning, experimenting, and building projects, constantly pushing myself to understand how great software is created.',
  },
  {
    label: '2019',
    title: 'Finding Flutter',
    image: '/images/story-2.jpg',
    text: 'In 2019, I discovered Flutter, and it completely changed the direction of my development journey. The ability to create beautiful, high-performance applications across multiple platforms from a single codebase instantly captured my attention. Beyond the technology itself, I was drawn to the idea of crafting experiences that felt intuitive, polished, and enjoyable for users. Since then, Flutter has remained at the core of my work, enabling me to build applications that combine performance, functionality, and thoughtful design.',
  },
  {
    label: 'Growing',
    title: 'Going full stack',
    image: '/images/story.jpg',
    text: 'As my experience grew, so did my interest in building complete digital products. This led me to explore backend development and the MERN ecosystem, where I gained a deeper understanding of modern web architecture and scalable application development. Working with MongoDB, Express.js, React, and Node.js allowed me to move beyond frontend experiences and create full-stack solutions, from APIs and databases to complex web platforms and business systems.',
  },
  {
    label: 'Today',
    title: 'Building independently',
    image: '/images/story-2.jpg',
    text: "Over the years, I've had the opportunity to work on a diverse range of products, including mobile applications, SaaS platforms, attendance management systems, social networks, business tools, and startup solutions. Every project has strengthened my belief that great products are built through a balance of technology, user experience, and attention to detail. Today, as an independent Full Stack Developer based in Kochi, Kerala, I specialize in building modern mobile and web experiences using Flutter, the MERN stack, Firebase, and other modern technologies. I enjoy being involved throughout the entire product lifecycle — from shaping ideas and designing architectures to development, deployment, and continuous improvement. What motivates me most is the ability to create products that make a meaningful impact. Technology is constantly evolving, and I embrace every opportunity to learn, improve, and push my craft further.",
    quote: "For me, development is more than a profession — it's a passion that continues to inspire me to create things worth loving.",
  },
];

const Story = () => {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="story-title" className="w-full px-4 md:px-8 py-16 sm:py-32 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--brand)]/20 to-transparent" />
      <div className="max-w-[80rem] mx-auto">
        <div className="flex items-center justify-between border-b border-[#252525] pb-6 mb-12 lg:mb-20">
          <motion.h2
            id="story-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: duration.base, ease: ease.out }}
            className="text-[0.7rem] tracking-[0.4rem] uppercase font-bold text-[var(--brand)]"
          >
            My Story
          </motion.h2>
          <span className="text-[0.7rem] tracking-[0.2rem] uppercase text-[#707070]">
            {String(active + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Sticky image (desktop) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-24">
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-white/10">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={chapters[active].image + active}
                    src={chapters[active].image}
                    alt=""
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: duration.slow, ease: ease.out }}
                    className="absolute inset-0 w-full h-full object-cover"
                    decoding="async"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="text-[0.7rem] tracking-[0.2rem] uppercase text-[var(--primary)]">
                    {chapters[active].label}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Chapters */}
          <ol className="lg:col-span-7 flex flex-col gap-20 md:gap-32">
            {chapters.map((c, i) => (
              <motion.li
                key={c.title}
                onViewportEnter={() => setActive(i)}
                viewport={{ amount: 0.5 }}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: duration.slow, ease: ease.out }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-[0.7rem] tracking-[0.3rem] uppercase font-bold text-[var(--brand)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-[#252525]" />
                  <span className="text-[0.7rem] tracking-[0.2rem] uppercase text-[#707070]">{c.label}</span>
                </div>
                <h3 className="text-[2rem] md:text-[3rem] font-light uppercase leading-[0.95] tracking-[-0.01em] mb-8">
                  {c.title}
                </h3>

                {/* Image inline on mobile */}
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="lg:hidden w-full aspect-[4/5] object-cover rounded-2xl mb-8"
                />

                <p className="text-[clamp(0.95rem,1.3vw,1.1rem)] font-light leading-[1.8] text-[var(--primary)]/80 max-w-[40rem]">
                  {c.text}
                </p>

                {c.quote && (
                  <blockquote className="mt-12 pl-6 border-l-2 border-[var(--brand)] text-[1.4rem] md:text-[2rem] font-light uppercase leading-[1.05] text-[var(--primary)]">
                    {c.quote}
                  </blockquote>
                )}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Story;
