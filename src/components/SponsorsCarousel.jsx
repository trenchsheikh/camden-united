'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { sponsors } from '@/data/sponsors';
import styles from './SponsorsCarousel.module.css';

function LogoGroup({ duplicate = false }) {
  return (
    <ul className={styles.group} aria-hidden={duplicate ? true : undefined}>
      {sponsors.map((sponsor) => (
        <li key={sponsor.name} className={styles.slot}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sponsor.src}
            alt={duplicate ? '' : sponsor.name}
            width={sponsor.width}
            height={sponsor.height}
            className={styles.logo}
            draggable={false}
          />
        </li>
      ))}
    </ul>
  );
}

export function SponsorLogoStrip() {
  return (
    <div className={styles.staticStrip}>
      <LogoGroup />
    </div>
  );
}

export default function SponsorsCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="sponsors"
      className="border-y border-gray-100 bg-white py-3 sm:py-4"
      aria-label="Club sponsors"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 sm:px-6 md:flex-row md:items-center md:gap-8">
        <div className="flex shrink-0 items-center justify-between gap-4 md:gap-3">
          <h2 className="border-l-2 border-primary pl-3 font-oswald text-xs font-bold uppercase tracking-widest text-gray-600 sm:text-sm">
            Our sponsors
          </h2>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className={styles.control}
            aria-label={paused ? 'Play sponsor carousel' : 'Pause sponsor carousel'}
          >
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        </div>

        <div className={styles.viewport} data-paused={paused}>
          <div className={styles.track}>
            <LogoGroup />
            <LogoGroup duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
