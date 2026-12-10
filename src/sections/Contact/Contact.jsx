import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../../components/Buttons/Button';
import SplitText from '../../components/Shared/SplitText';
import { duration, ease } from '../../utils/motion';

const EMAIL = 'akshaits4@gmail.com';

const topics = ['Mobile apps', 'Full-stack web platforms', 'Firebase & backend', 'Startup MVPs'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10%' },
  transition: { duration: duration.base, delay, ease: ease.out },
});

const useKochiTime = () => {
  const format = () =>
    new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const Contact = () => {
  const time = useKochiTime();

  return (
    <section id="contact" className="w-full px-4 md:px-8 pt-16 md:pt-32 pb-0 bg-[var(--background)] relative overflow-hidden">
      <motion.div
        {...fadeUp()}
        className="relative w-full rounded-[20px] border border-[#252525] overflow-hidden"
      >
        {/* Static brand glow + texture (no continuous animation) */}
        <div className="absolute inset-0 bg-[url('/images/overlay.webp')] bg-cover bg-center opacity-20 mix-blend-overlay pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute -top-1/3 -right-1/4 w-[70%] h-[120%] opacity-[0.12] pointer-events-none"
          style={{ background: 'radial-gradient(circle at center, var(--brand) 0%, transparent 65%)' }}
        />

        <div className="relative z-10 p-6 md:p-12 lg:p-16">
          {/* Top row */}
          <div className="flex items-center justify-between border-b border-[#252525] pb-6 mb-12 lg:mb-16 gap-4">
            <span className="text-[0.7rem] tracking-[0.4rem] uppercase font-bold text-[var(--brand)]">Book a call</span>
            <span className="text-[0.7rem] tracking-[0.15rem] uppercase text-[#707070] tabular-nums text-right">
              Kochi, India · {time} IST
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Left: pitch */}
            <div className="lg:col-span-7">
              <SplitText
                text="Let's build something amazing together"
                className="text-[2.5rem] md:text-[4rem] lg:text-[5.5rem] font-light leading-[0.9] tracking-[-0.02em] uppercase text-[var(--primary)]"
                delay={0.1}
              />
              <motion.p
                {...fadeUp(0.1)}
                className="mt-8 text-[1rem] md:text-[1.2rem] leading-[1.35] font-light text-[#a0a0a0] max-w-[34rem]"
              >
                Whether you're a startup founder, business owner, or someone with a great app idea, I'm always excited to
                collaborate on meaningful products. Let's discuss how we can bring your vision to life.
              </motion.p>
              <motion.div {...fadeUp(0.2)} className="mt-10 w-fit">
                <Button href={`mailto:${EMAIL}`}>Send an email</Button>
              </motion.div>
            </div>

            {/* Right: what I can help with */}
            <div className="lg:col-span-4 lg:col-start-9">
              <motion.div
                {...fadeUp()}
                className="text-[0.65rem] tracking-[0.3rem] uppercase text-[#707070] mb-2"
              >
                I can help with
              </motion.div>
              <ul>
                {topics.map((t, i) => (
                  <motion.li
                    key={t}
                    {...fadeUp(0.05 * i)}
                    className="flex items-center justify-between py-5 border-b border-dashed border-[#373737] text-[1rem] md:text-[1.15rem] font-light uppercase"
                  >
                    <span>{t}</span>
                    <span className="text-[0.7rem] tracking-[0.2rem] text-[var(--brand)] tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Big email link */}
          <motion.a
            {...fadeUp(0.1)}
            href={`mailto:${EMAIL}`}
            className="group mt-16 lg:mt-24 pt-8 border-t border-[#252525] flex items-center justify-between gap-6"
          >
            <span className="text-[1.1rem] sm:text-[2rem] md:text-[3rem] lg:text-[4rem] font-light tracking-[-0.02em] break-all transition-colors duration-300 group-hover:text-[var(--brand)]">
              {EMAIL}
            </span>
            <span
              aria-hidden="true"
              className="text-[1.5rem] md:text-[3rem] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
            >
              ↗
            </span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
