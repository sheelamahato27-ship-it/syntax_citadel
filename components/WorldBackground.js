'use client';

import React from 'react';

const WORLD_BACKGROUNDS = {
  mainmenu: {
    src: '/assets/mainmenu-bg.jpg',
    overlay: 'from-slate-950/55 via-slate-950/35 to-slate-950/75',
  },
  forest: {
    src: '/assets/forest-bg.jpg',
    overlay: 'from-[#03130f]/60 via-[#03130f]/35 to-[#020f0b]/75',
  },
  iceworld: {
    src: '/assets/iceworld-bg.jpg',
    overlay: 'from-slate-950/65 via-slate-950/45 to-slate-950/75',
    showIceGrid: true,
  },
  desert: {
    src: '/assets/desert-bg.jpg',
    overlay: 'from-slate-950/55 via-amber-950/30 to-slate-950/75',
  },
  ocean: {
    src: '/assets/ocean-bg.jpg',
    overlay: 'from-slate-950/55 via-blue-950/35 to-slate-950/75',
  },
  volcano: {
    src: '/assets/volcano-bg.jpg',
    overlay: 'from-slate-950/60 via-red-950/30 to-slate-950/75',
  },
  sky: {
    src: '/assets/sky-bg.jpg',
    overlay: 'from-slate-950/60 via-indigo-950/35 to-slate-950/75',
  },
  cave: {
    src: '/assets/cave-bg.jpg',
    overlay: 'from-slate-950/60 via-slate-950/35 to-slate-950/75',
  },
  swamp: {
    src: '/assets/swamp-bg.jpg',
    overlay: 'from-slate-950/60 via-lime-950/35 to-slate-950/75',
  },
  tundra: {
    src: '/assets/tundra-bg.jpg',
    overlay: 'from-slate-950/60 via-slate-900/35 to-slate-950/75',
  },
  space: {
    src: '/assets/space-bg.jpg',
    overlay: 'from-slate-950/60 via-violet-950/35 to-slate-950/75',
  },
};

export default function WorldBackground({ variant = 'mainmenu' }) {
  const bg = WORLD_BACKGROUNDS[variant];

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {variant === 'home' && (
        <div className="sc-grid-perspective absolute inset-x-[-30%] bottom-[-25%] h-[65vh] opacity-55" />
      )}

      {bg && (
        <>
          <img
            src={bg.src}
            alt=""
            decoding="async"
            fetchPriority="high"
            className="sc-animate-bg-pan absolute -inset-[1.5%] w-[103%] h-[103%] max-w-none object-cover object-center select-none"
          />
          <div className={`absolute inset-0 bg-linear-to-b ${bg.overlay}`} />
          {bg.showIceGrid && <div className="sc-ice-grid absolute inset-0 opacity-20" />}
        </>
      )}
    </div>
  );
}
