'use client';

import { useEffect, useState } from 'react';

const items = [
  { id: 'about', label: '💁About' },
  { id: 'skills', label: '🚀Skills' },
  { id: 'experience', label: '🐾Experiences' },
  { id: 'interests', label: '🦋Interests' },
  { id: 'awards', label: '🍒Achievements' },
];

// Distance from the top of the viewport at which a section becomes current.
const SPY_OFFSET = 10;

function findActiveSection(): string | null {
  const { scrollHeight } = document.documentElement;
  // The last section may be too short to ever reach the top.
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 1) {
    return items[items.length - 1].id;
  }
  let active: string | null = null;
  for (const { id } of items) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= SPY_OFFSET) active = id;
  }
  return active;
}

export default function SideNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setActive(findActiveSection());
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top" id="sideNav">
      <a className="navbar-brand" href="#page-top" onClick={close}>
        <span className="d-block d-lg-none">flipfrog</span>
        <span className="d-none d-lg-block">
          <img className="img-fluid img-profile rounded-circle mx-auto mb-2" src="/img/arduboy.png" alt="" />
        </span>
      </a>
      <button
        className="navbar-toggler"
        type="button"
        aria-controls="navbarSupportedContent"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        <span className="navbar-toggler-icon" />
      </button>
      <div className={`collapse navbar-collapse${open ? ' show' : ''}`} id="navbarSupportedContent">
        <ul className="navbar-nav">
          {items.map(({ id, label }) => (
            <li className="nav-item" key={id}>
              <a className={`nav-link${active === id ? ' active' : ''}`} href={`#${id}`} onClick={close}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
