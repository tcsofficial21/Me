import { Language, Screenshot } from '../data/content';

interface ScreenshotStripProps {
  name: string;
  shots: Screenshot[];
  lang: Language;
}

export function ScreenshotStrip({ name, shots, lang }: ScreenshotStripProps) {
  return (
    <div className="screens-strip" role="group" aria-label={name} tabIndex={0}>
      {shots.map((shot) => (
        <figure
          key={shot.src}
          className={`screen-shot ${shot.width > shot.height ? 'landscape' : ''}`}
        >
          <img
            src={shot.src}
            alt={`${name} · ${shot.label[lang]}`}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{shot.label[lang]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
