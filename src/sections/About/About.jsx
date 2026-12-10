import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Button from '../../components/Buttons/Button';
import SplitText from '../../components/Shared/SplitText';
import { duration, ease } from '../../utils/motion';

const lead = 'Turning ideas into products people enjoy using.';

const body =
  'I am a Full Stack Developer based in Kochi, Kerala, building and publishing mobile applications and web platforms for startups, businesses, and personal products. I focus on scalable, high-performance solutions that solve real-world problems.';

const stats = [
  { value: '30+', label: 'Applications shipped' },
  { value: '3', label: 'Platforms: Android, iOS, Web' },
  { value: 'Kochi', label: 'Kerala, India' },
];

const stack = ['Flutter', 'MERN Stack', 'Firebase', 'Node.js'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' },
  transition: { duration: duration.base, delay, ease: ease.out },
});

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <section id="about" className="relative w-full px-4 md:px-8 py-24 lg:py-32">
      {/* Eyebrow row */}
      <div
        ref={ref}
        className="flex items-center justify-between border-b border-[#252525] pb-6 mb-12 lg:mb-20"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: duration.base, ease: ease.out }}
          className="text-[0.7rem] tracking-[0.4rem] uppercase font-bold text-[var(--brand)]"
        >
          About
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: duration.base, delay: 0.1 }}
          className="text-[0.7rem] tracking-[0.2rem] uppercase text-[#707070]"
        >
          (01)
        </motion.span>
      </div>

      {/* Statement */}
      <SplitText
        text={lead}
        className="text-[2.5rem] md:text-[4rem] lg:text-[6.5rem] font-light uppercase leading-[0.9] tracking-[-0.02em] max-w-[78rem] text-[var(--primary)]"
        delay={0.1}
      />

      {/* Details grid */}
      <div className="mt-16 lg:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* Body + CTA */}
        <div className="lg:col-span-6 lg:col-start-1">
          <motion.p
            {...fadeUp(0)}
            className="text-[1rem] md:text-[1.25rem] leading-[1.35] font-light text-[#a0a0a0] max-w-[34rem]"
          >
            {body}
          </motion.p>
          <motion.div {...fadeUp(0.15)} className="mt-10 w-fit">
            <Button href="/about-me">More About Me</Button>
          </motion.div>
        </div>

        {/* Stats + stack */}
        <div className="lg:col-span-5 lg:col-start-8">
          <ul>
            {stats.map((s, i) => (
              <motion.li
                key={s.label}
                {...fadeUp(i * 0.08)}
                className="flex items-baseline justify-between gap-6 py-6 border-b border-dashed border-[#373737]"
              >
                <span className="text-[2.5rem] md:text-[3.2rem] leading-[0.9] font-light uppercase text-[var(--primary)]">
                  {s.value}
                </span>
                <span className="text-[0.7rem] tracking-[0.1rem] uppercase text-[#707070] text-right">
                  {s.label}
                </span>
              </motion.li>
            ))}
          </ul>

          <motion.ul
            {...fadeUp(0.3)}
            aria-label="Core stack"
            className="mt-8 flex flex-wrap gap-2"
          >
            {stack.map((t) => (
              <li
                key={t}
                className="text-[0.7rem] tracking-[0.1rem] uppercase px-4 py-3 rounded-[5px] border border-[#252525] text-[var(--primary)] transition-colors duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                {t}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
};

export default About;
