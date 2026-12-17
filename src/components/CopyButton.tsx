import { useEffect, useRef, useState } from 'react';
import { CopyIcon } from './Icons';

interface CopyButtonProps {
  text: string;
  label: string;
  className?: string;
  showIcon?: boolean;
}

export function CopyButton({
  text,
  label,
  className = 'copy-btn',
  showIcon = true,
}: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const markCopied = () => {
    setStatus('copied');
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
    }, 1800);
  };

  const fallbackCopy = () => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      markCopied();
    } catch {
      setStatus('fallback');
    }
    ta.remove();
  };

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied, fallbackCopy);
    } else {
      fallbackCopy();
    }
  };

  const displayText =
    status === 'copied' ? 'Copied' : status === 'fallback' ? text : label;

  return (
    <button type="button" className={className} onClick={handleCopy}>
      {showIcon && <CopyIcon />}
      <span>{displayText}</span>
    </button>
  );
}
