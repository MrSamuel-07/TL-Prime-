import { PHONE_SMS, PHONE_TEL } from '../data/hvacData';
import { CalendarIcon, ChatIcon, PhoneIcon } from './Icons';

interface MobileDockProps {
  hidden: boolean;
}

export function MobileDock({ hidden }: MobileDockProps) {
  return (
    <nav className={`dock${hidden ? ' hide' : ''}`} id="dock" aria-label="Quick contact">
      <a
        className="primary"
        href={PHONE_TEL}
        aria-label="Call TL Prime Service Management"
      >
        <PhoneIcon />
      </a>
      <a href={PHONE_SMS} aria-label="Text TL Prime Service Management">
        <ChatIcon />
      </a>
      <a href="#book" aria-label="Book service">
        <CalendarIcon />
      </a>
    </nav>
  );
}
