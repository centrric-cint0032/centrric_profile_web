import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useModal } from '../../hooks/useModal';
import './home.css';

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;

/** Scrolls to a section of the home page. "top" scrolls to the very top. */
export function scrollToSection(id: string) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Link to a section of the home page (for example "#about").
 * On the home page it scrolls. On any other page it goes home, then scrolls.
 */
export function HL({ href = '#top', onClick, children, ...rest }: AnchorProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const id = href.replace('#', '');

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    e.preventDefault();
    if (pathname === '/') {
      scrollToSection(id);
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  return (
    <a href={`/${href}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

/** "Book a Free Demo" style link. Opens the existing Calendly booking popup. */
export function DemoLink({ onClick, children, ...rest }: AnchorProps) {
  const { openModal } = useModal();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    e.preventDefault();
    openModal();
  };

  return (
    <a href="#contact" onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
