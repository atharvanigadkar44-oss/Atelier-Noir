import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import BubbleMenu from '../components/reactbits/BubbleMenu/BubbleMenu';
import { getDomeGalleryPlates } from '../lib/content';
import { AppLink, useRouter } from '../lib/router';
import { useIsTouchOrCoarse, usePrefersReducedMotion } from '../lib/useMediaCapabilities';

const DomeGallery = lazy(() => import('../components/reactbits/DomeGallery/DomeGallery'));
const CircularGallery = lazy(() => import('../components/reactbits/CircularGallery/CircularGallery'));

const EXPERIENCE_NAV_ITEMS = [
  { label: 'Home', href: '/', ariaLabel: 'Return to homepage', rotation: -6, hoverStyles: { bgColor: '#37332E', textColor: '#EAE3D9' } },
  { label: 'Work', href: '/projects', ariaLabel: 'Selected projects', rotation: 6, hoverStyles: { bgColor: '#A99680', textColor: '#211F1C' } },
  { label: 'Studio', href: '/studio', ariaLabel: 'Atelier studio', rotation: -4, hoverStyles: { bgColor: '#D2C4B2', textColor: '#211F1C' } },
  { label: 'Inquire', href: '/inquire', ariaLabel: 'Start a project', rotation: 5, hoverStyles: { bgColor: '#8E6E4E', textColor: '#EAE3D9' } }
];

export function ExperiencePage() {
  const { navigate } = useRouter();
  const plates = getDomeGalleryPlates();
  const isTouch = useIsTouchOrCoarse();
  const reducedMotion = usePrefersReducedMotion();
  const [isWideEnough, setIsWideEnough] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsWideEnough(window.innerWidth >= 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const useDome = isWideEnough && !reducedMotion;

  return (
    <div className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[var(--color-obsidian)] text-[var(--color-ivory)]">
      {/* BubbleMenu exclusive to /experience */}
      <BubbleMenu
        logo={
          <span className="font-display text-sm font-medium tracking-[0.14em] text-[#211F1C] uppercase">
            ATELIER NOIR
          </span>
        }
        useFixedPosition
        menuBg="#EAE3D9"
        menuContentColor="#211F1C"
        items={EXPERIENCE_NAV_ITEMS}
        onNavigate={(href, event) => {
          event.preventDefault();
          navigate(href);
        }}
      />

      {/* Minimal Header Overlay */}
      <div className="pointer-events-none relative z-20 pt-24 pb-4 text-center sm:pt-20">
        <span className="atelier-label block text-[var(--color-champagne)]">
          Spatial Archive · 24 Architectural Plates (Demonstration)
        </span>
        <h1 className="mt-2 font-display text-3xl font-light text-[var(--color-ivory)] sm:text-5xl">
          The Architectural Dome
        </h1>
        <p className="mx-auto mt-2 max-w-md px-4 text-xs tracking-wide text-[var(--color-champagne)]/80">
          {useDome
            ? 'Drag anywhere to orbit the 3D spatial vault. Select any architectural plate to inspect full scale.'
            : 'Swipe or scroll through curated architectural plates from the Atelier Noir visual library.'}
        </p>
      </div>

      {/* Main Immersive Stage */}
      <div className="relative flex-1">
        {useDome ? (
          <div className="h-[calc(100svh-170px)] min-h-[460px] w-full">
            <Suspense fallback={<div className="flex h-full items-center justify-center text-sm text-[var(--color-champagne)]">Loading 3D Spatial Archive…</div>}>
              <DomeGallery
                images={plates}
                overlayBlurColor="#211F1C"
                grayscale={false}
                imageBorderRadius="4px"
                openedImageBorderRadius="4px"
                dragSensitivity={18}
                maxVerticalRotationDeg={6}
              />
            </Suspense>
          </div>
        ) : (
          <div className="h-[calc(100svh-180px)] min-h-[380px] w-full">
            {!reducedMotion && !isTouch ? (
              <Suspense fallback={<div className="h-full w-full" />}>
                <CircularGallery
                  items={plates.slice(0, 12).map((p, idx) => ({
                    image: p.src,
                    alt: p.alt,
                    text: `Plate ${String(idx + 1).padStart(2, '0')}`
                  }))}
                  textColor="#EAE3D9"
                  bend={1.4}
                  itemAspect={4 / 3}
                />
              </Suspense>
            ) : (
              <div className="flex h-full snap-x snap-mandatory gap-4 overflow-x-auto px-6 py-8">
                {plates.slice(0, 12).map((plate, idx) => (
                  <figure
                    key={plate.src}
                    className="w-[80vw] max-w-sm shrink-0 snap-center border border-[var(--border-hairline-dark)] bg-[rgba(33,31,28,0.8)]"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={plate.src} alt={plate.alt} loading="lazy" className="h-full w-full object-cover" />
                    </div>
                    <figcaption className="p-4 text-xs tracking-wide text-[var(--color-champagne)]">
                      {String(idx + 1).padStart(2, '0')} · {plate.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="relative z-20 flex items-center justify-between border-t border-[var(--border-hairline-dark)] px-6 py-4 text-xs text-[var(--color-champagne)]">
        <AppLink href="/" className="atelier-label inline-flex min-h-[40px] items-center gap-2 hover:text-[var(--color-ivory)]">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Exit Spatial Experience</span>
        </AppLink>
        <AppLink href="/projects" className="atelier-label hover:text-[var(--color-ivory)]">
          Full Case Study Index →
        </AppLink>
      </div>
    </div>
  );
}
