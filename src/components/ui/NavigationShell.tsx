import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import PillNav from '../reactbits/PillNav/PillNav';
import StaggeredMenu from '../reactbits/StaggeredMenu/StaggeredMenu';
import TargetCursor from '../reactbits/TargetCursor/TargetCursor';
import ClickSpark from '../reactbits/ClickSpark/ClickSpark';
import Magnet from '../reactbits/Magnet/Magnet';
import Noise from '../reactbits/Noise/Noise';
import { AppLink, useRouter } from '../../lib/router';
import {
  useIsDesktop,
  useIsTouchOrCoarse,
  useNearPageBottom,
  usePrefersReducedMotion,
  useScrolledPast
} from '../../lib/useMediaCapabilities';

const GlassSurface = lazy(() => import('../reactbits/GlassSurface/GlassSurface'));

interface NavigationShellProps {
  children: ReactNode;
  onOpenInquiry: () => void;
}

const NAV_ITEMS = [
  { label: 'Work', href: '/projects', ariaLabel: 'Portfolio Work' },
  { label: 'Process', href: '/#process', ariaLabel: 'Architectural Process' },
  { label: 'Studio', href: '/studio', ariaLabel: 'Atelier Noir Studio' },
  { label: 'Experience', href: '/experience', ariaLabel: '3D Spatial Archive' },
  { label: 'Journal', href: '/#journal', ariaLabel: 'Studio Journal' }
];

const STAGGERED_ITEMS = [
  { label: 'Work', ariaLabel: 'View all projects', link: '/projects' },
  { label: 'Process', ariaLabel: 'View our process', link: '/#process' },
  { label: 'Studio', ariaLabel: 'Explore Atelier Noir studio', link: '/studio' },
  { label: 'Experience', ariaLabel: 'Enter 3D dome experience', link: '/experience' },
  { label: 'Journal', ariaLabel: 'Read studio journal', link: '/#journal' },
  { label: 'Inquire', ariaLabel: 'Start a project commission', link: '/inquire' }
];

const SOCIAL_ITEMS = [
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'Architectural Digest', link: 'https://architecturaldigest.com' },
  { label: 'Email Studio', link: 'mailto:studio@ateliernoir.example' }
];

export function NavigationShell({ children, onOpenInquiry }: NavigationShellProps) {
  const { pathname, navigate } = useRouter();
  const isDesktop = useIsDesktop();
  const isTouch = useIsTouchOrCoarse();
  const reducedMotion = usePrefersReducedMotion();
  const scrolledPast = useScrolledPast(440);
  const nearBottom = useNearPageBottom(420);
  const showFloatingCta = scrolledPast && !nearBottom;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isExperiencePage = pathname === '/experience';
  const isInquirePage = pathname === '/inquire';

  const activeHref = (() => {
    if (pathname.startsWith('/projects')) return '/projects';
    if (pathname === '/studio') return '/studio';
    if (pathname === '/experience') return '/experience';
    if (pathname.startsWith('/journal')) return '/#journal';
    return pathname;
  })();

  const lockBodyScroll = () => {
    document.body.style.overflow = 'hidden';
  };

  const unlockBodyScroll = () => {
    document.body.style.overflow = '';
  };

  const brandMark = (
    <span className="inline-flex items-center gap-2 whitespace-nowrap px-1">
      <span className="h-3.5 w-3.5 border border-current" aria-hidden="true" />
      <span className="font-display text-base font-medium tracking-[0.14em] uppercase">ATELIER NOIR</span>
    </span>
  );

  const floatingCtaButton = (
    <button
      type="button"
      onClick={onOpenInquiry}
      className="cursor-target inline-flex min-h-[42px] cursor-pointer items-center gap-2 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[var(--color-ivory)] uppercase sm:min-h-[46px] sm:px-5"
    >
      <span>Start your project</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-champagne)]" aria-hidden="true" />
    </button>
  );

  return (
    <ClickSpark
      sparkColor={['#D2C4B2', '#8E6E4E', '#37332E']}
      sparkSize={8}
      sparkRadius={16}
      sparkCount={7}
      duration={460}
      disabled={reducedMotion}
    >
      <div className="relative min-h-screen bg-[var(--color-ivory)] text-[var(--color-charcoal)]">
        {/* Skip link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[var(--color-obsidian)] focus:px-4 focus:py-2.5 focus:text-xs focus:tracking-widest focus:text-[var(--color-ivory)] focus:uppercase"
        >
          Skip to content
        </a>

        {/* Global tactile film grain */}
        {!reducedMotion && <Noise fixed opacity={0.032} fps={10} blendMode="overlay" zIndex={45} />}

        {/* Desktop custom target reticle */}
        {mounted && isDesktop && !isTouch && !reducedMotion && (
          <TargetCursor
            targetSelector=".cursor-target"
            cursorColor="#EAE3D9"
            cursorColorOnTarget="#D2C4B2"
            size={30}
            cornerSize={10}
            thickness={1.5}
            showLabel={false}
            hideDefaultCursor={false}
          />
        )}

        {/* Primary Nav — strictly separated desktop PillNav vs mobile StaggeredMenu; omitted on /experience where BubbleMenu rules */}
        {mounted && !isExperiencePage && isDesktop && (
          <header className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-6">
            <div className="pointer-events-auto flex items-center gap-3">
              <PillNav
                logo={brandMark}
                logoHref="/"
                logoAlt="Atelier Noir home"
                items={NAV_ITEMS}
                activeHref={activeHref}
                linkComponent={AppLink}
                onItemClick={(item, _idx, e) => {
                  if (item.href) {
                    e.preventDefault();
                    navigate(item.href);
                  }
                }}
                theme="light"
                layout="split"
                size="md"
                surface="glass"
                hoverEffect="glide"
                indicator="dot"
                barColor="rgba(234, 227, 217, 0.88)"
                textColor="#37332E"
                highlightColor="#37332E"
                highlightTextColor="#EAE3D9"
                collapse="never"
                intro={!reducedMotion}
                ariaLabel="Primary Studio Navigation"
              />
              <button
                type="button"
                onClick={onOpenInquiry}
                className="cursor-target atelier-label inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--color-charcoal)]/20 bg-[var(--color-charcoal)] px-4 py-2 text-[var(--color-ivory)] shadow-sm transition-colors hover:bg-[var(--color-obsidian)]"
              >
                Inquire
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </header>
        )}

        {mounted && !isExperiencePage && !isDesktop && (
          <StaggeredMenu
            isFixed
            position="right"
            colors={['#D2C4B2', '#A99680']}
            items={STAGGERED_ITEMS}
            socialItems={SOCIAL_ITEMS}
            displaySocials
            displayItemNumbering
            logoUrl="/atelier-noir-logo.svg"
            menuButtonColor="#37332E"
            openMenuButtonColor="#37332E"
            accentColor="#A99680"
            changeMenuColorOnOpen={false}
            onMenuOpen={lockBodyScroll}
            onMenuClose={unlockBodyScroll}
            onNavigate={(link, event) => {
              event.preventDefault();
              unlockBodyScroll();
              navigate(link);
            }}
          />
        )}

        <main id="main-content">{children}</main>

        {/* Persistent floating GlassSurface inquiry capsule (compact height <= 44px on mobile to honor <=15% sticky budget) */}
        {mounted && showFloatingCta && !isInquirePage && !isExperiencePage && (
          <div className="fixed right-4 bottom-4 z-40 sm:right-8 sm:bottom-8">
            <Suspense
              fallback={
                <div className="rounded-[2px] border border-[var(--color-champagne)]/40 bg-[rgba(33,31,28,0.88)] backdrop-blur-md">
                  {floatingCtaButton}
                </div>
              }
            >
              {isDesktop && !reducedMotion ? (
                <Magnet padding={44} magnetStrength={0.28} maxOffset={12}>
                  <GlassSurface
                    width="auto"
                    height="auto"
                    borderRadius={2}
                    blur={12}
                    brightness={24}
                    opacity={0.92}
                    backgroundOpacity={0.78}
                    className="atelier-glass-cta bg-[rgba(33,31,28,0.86)]"
                  >
                    {floatingCtaButton}
                  </GlassSurface>
                </Magnet>
              ) : (
                <GlassSurface
                  width="auto"
                  height="auto"
                  borderRadius={2}
                  blur={10}
                  brightness={24}
                  opacity={0.94}
                  backgroundOpacity={0.82}
                  className="atelier-glass-cta bg-[rgba(33,31,28,0.88)]"
                >
                  {floatingCtaButton}
                </GlassSurface>
              )}
            </Suspense>
          </div>
        )}
      </div>
    </ClickSpark>
  );
}
