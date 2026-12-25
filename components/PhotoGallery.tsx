'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { PHOTOS } from '@/content/photos';
import { PhotoImage, photoUrl } from './PhotoImage';

const EAGER_PHOTOS = 2;

export function PhotoGallery() {
  const lightbox = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const photo = PHOTOS[current];

  function open(index: number) {
    setCurrent(index);
    lightbox.current?.showModal();
  }

  function step(by: number) {
    setCurrent((index) => (index + by + PHOTOS.length) % PHOTOS.length);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  }

  return (
    <>
      <ul className="gap-8 sm:columns-2">
        {PHOTOS.map((item, index) => (
          <li key={item.id} className="mb-10 break-inside-avoid">
            <button type="button" onClick={() => open(index)} className="group block w-full text-left">
              <PhotoImage photo={item} sizes="(min-width: 640px) 500px, 92vw" eager={index < EAGER_PHOTOS} className="h-auto w-full rounded-sm" />
              <span className="group-link mt-3 block font-display text-lg font-bold text-ink underline-offset-4">{item.title}</span>
              <span className="block">{item.note}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* The native dialog handles focus, Escape and the page behind it. */}
      <dialog ref={lightbox} aria-label={photo.title} onKeyDown={onKeyDown} className="lightbox">
        <div
          className="flex h-full flex-col items-center justify-center gap-4 p-4 pt-16"
          onClick={(event) => event.target === event.currentTarget && lightbox.current?.close()}
        >
          <img
            key={photo.id}
            src={photoUrl(photo.id, 1600)}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            className="h-auto min-h-0 w-auto max-w-full object-contain"
          />
          <div className="flex shrink-0 items-center gap-4">
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="lightbox-button">
              <Glyph d="M15 5 8 12l7 7" />
            </button>
            <p aria-live="polite" className="min-w-0 text-center font-hand text-lg sm:min-w-80">
              {photo.title}. {photo.note}
            </p>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className="lightbox-button">
              <Glyph d="m9 5 7 7-7 7" />
            </button>
          </div>
          <button type="button" aria-label="Close" onClick={() => lightbox.current?.close()} className="lightbox-button !absolute right-3 top-3">
            <Glyph d="M6 6l12 12M18 6 6 18" />
          </button>
        </div>
      </dialog>
    </>
  );
}

function Glyph({ d }: { d: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
