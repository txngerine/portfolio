import { useEffect, useState } from 'react';

export const CV_PATH = '/Akshay_T_S%20CV.pdf';

// Renders nothing until the PDF actually exists in /public. The host rewrites unknown
// paths to index.html, so a plain 200 check isn't enough: the response must be a PDF.
const useCvAvailable = () => {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    let cancelled = false;
    fetch(CV_PATH, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!cancelled) setAvailable(res.ok && type.includes('pdf'));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return available;
};

const DownloadCV = ({ className = '' }) => {
  const available = useCvAvailable();
  if (!available) return null;

  return (
    <a
      href={CV_PATH}
      download="Akshay-TS-CV.pdf"
      className={`group inline-flex items-center gap-3 px-8 py-4 rounded-lg border border-[#373737] text-[var(--primary)] uppercase text-sm font-bold tracking-[0.1rem] leading-[1.6] transition-colors duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)] ${className}`}
    >
      Download CV
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
    </a>
  );
};

export default DownloadCV;
