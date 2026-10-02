import { useState } from 'react';
import { Modal } from './Modal';
import { PlayButton } from './PlayButton';
import { useLang } from '../../hooks/useLang';
import { cn } from '../../lib/utils';

type Props = {
  /** Vignette affichée avant ouverture. */
  poster: string;
  alt: string;
  /** URL de la vidéo (mp4/webm ou embed). */
  src?: string;
  className?: string;
  ratio?: string;
};

/**
 * Vignette avec bouton play ouvrant une modale vidéo.
 * Sans `src`, la modale affiche un message : remplacez par votre vidéo.
 */
export function VideoModal({ poster, alt, src, className, ratio = 'aspect-[16/10]' }: Props) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const label = t({ fr: 'Lire la vidéo', en: 'Play video' });

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={label}
        className={cn(
          'group/vid relative block w-full overflow-hidden bg-charcoal',
          ratio,
          className,
        )}
      >
        <img
          src={poster}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/vid:scale-108"
        />
        <span aria-hidden className="absolute inset-0 bg-ink/45 transition-colors duration-500 group-hover/vid:bg-ink/25" />
        <span className="absolute inset-0 grid place-items-center">
          <PlayButton as="span" label={label} />
        </span>
      </button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        label={label}
        size="wide"
      >
        <div className="aspect-video w-full bg-black">
          {src ? (
            <video
              src={src}
              controls
              autoPlay
              playsInline
              className="size-full"
              aria-label={alt}
            />
          ) : (
            <div className="grid size-full place-items-center px-6 text-center">
              <div>
                <p className="font-display text-sm uppercase tracking-[0.2em] text-white/85">
                  {t({ fr: 'Vidéo à venir', en: 'Video coming soon' })}
                </p>
                <p className="mt-3 max-w-md text-sm text-white/50">
                  {t({
                    fr: 'Ajoutez l’URL de votre vidéo dans le composant VideoModal pour l’afficher ici.',
                    en: 'Add your video URL to the VideoModal component to display it here.',
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
