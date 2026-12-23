"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  { file: "neck", alt: "Чёрно-белая татуировка на шее и кисти" },
  { file: "hand", alt: "Орнамент на кисти и пальцах" },
  { file: "arm", alt: "Татуировки на плече и предплечье" },
  { file: "head", alt: "Графическая татуировка на затылке" },
];

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  function step(delta: number) {
    setIndex(current => (current + delta + photos.length) % photos.length);
  }

  return (
    <>
      <div className="photos">
        {photos.map((photo, i) => (
          <button key={photo.file} aria-label={`Увеличить: ${photo.alt}`}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}>
            <Image fill sizes="(max-width: 700px) 45vw, 23vw"
              src={`/photos/${photo.file}.jpg`} alt={photo.alt} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Идеи для тату" onKeyDown={event => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
        <div className="enlarged">
          <Image fill sizes="100vw" src={`/photos/${photos[index].file}.jpg`} alt={photos[index].alt} />
        </div>
        <div className="controls">
          <button onClick={() => step(-1)} aria-label="Предыдущее фото">←</button>
          <span aria-live="polite">{index + 1} / {photos.length}</span>
          <button onClick={() => step(1)} aria-label="Следующее фото">→</button>
          <button onClick={() => dialog.current?.close()} aria-label="Закрыть">×</button>
        </div>
      </dialog>
    </>
  );
}
