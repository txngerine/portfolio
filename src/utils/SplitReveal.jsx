import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { premiumEase } from './motion';

const SplitReveal = ({ text, as: Tag = 'h2', className = '', once = true }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.3 });

  const reduce = useReducedMotion();
  const chars = text.split('');

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {chars.map((char, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block overflow-hidden"
          style={{
            whiteSpace: char === ' ' ? 'normal' : 'nowrap',
            verticalAlign: 'bottom',
          }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: '100%' }}
            animate={isInView ? { y: 0 } : { y: '100%' }}
            transition={{
              duration: 0.6,
              delay: reduce ? 0 : Math.min(i * 0.02, 0.5),
              ease: premiumEase,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export default SplitReveal;
