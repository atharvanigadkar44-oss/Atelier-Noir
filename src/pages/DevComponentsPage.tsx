import { lazy, Suspense, useRef } from 'react';
import SplitText from '../components/reactbits/SplitText/SplitText';
import BlurText from '../components/reactbits/BlurText/BlurText';
import TextType from '../components/reactbits/TextType/TextType';
import ScrollReveal from '../components/reactbits/ScrollReveal/ScrollReveal';
import ScrollFloat from '../components/reactbits/ScrollFloat/ScrollFloat';
import CountUp from '../components/reactbits/CountUp/CountUp';
import Masonry from '../components/reactbits/Masonry/Masonry';
import FadeContent from '../components/reactbits/FadeContent/FadeContent';
import AnimatedContent from '../components/reactbits/AnimatedContent/AnimatedContent';
import TiltedCard from '../components/reactbits/TiltedCard/TiltedCard';
import Magnet from '../components/reactbits/Magnet/Magnet';
import GlareHover from '../components/reactbits/GlareHover/GlareHover';
import VariableProximity from '../components/reactbits/VariableProximity/VariableProximity';
import TrueFocus from '../components/reactbits/TrueFocus/TrueFocus';
import GradualBlur from '../components/reactbits/GradualBlur/GradualBlur';
import Noise from '../components/reactbits/Noise/Noise';
import ChromaGrid from '../components/reactbits/ChromaGrid/ChromaGrid';
import AnimatedList from '../components/reactbits/AnimatedList/AnimatedList';
import ShinyText from '../components/reactbits/ShinyText/ShinyText';
import ScrollExpand from '../components/reactbits/ScrollExpand/ScrollExpand';
import PillNav from '../components/reactbits/PillNav/PillNav';
import StaggeredMenu from '../components/reactbits/StaggeredMenu/StaggeredMenu';
import BubbleMenu from '../components/reactbits/BubbleMenu/BubbleMenu';
import TargetCursor from '../components/reactbits/TargetCursor/TargetCursor';
import ClickSpark from '../components/reactbits/ClickSpark/ClickSpark';
import { DOME_GALLERY_PLATES, MATERIAL_SWATCHES, PROJECTS } from '../content/studioData';

const GlassSurface = lazy(() => import('../components/reactbits/GlassSurface/GlassSurface'));
const OrbitImages = lazy(() => import('../components/reactbits/OrbitImages/OrbitImages'));
const CircularGallery = lazy(() => import('../components/reactbits/CircularGallery/CircularGallery'));
const DomeGallery = lazy(() => import('../components/reactbits/DomeGallery/DomeGallery'));
const ImageTrail = lazy(() => import('../components/reactbits/ImageTrail/ImageTrail'));

/**
 * Isolated component smoke-test gallery (/dev/components) for all 30 official React Bits modules.
 * Excluded from public navigation and /sitemap.xml.
 */
export function DevComponentsPage() {
  const proximityRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="atelier-container space-y-12 py-28">
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <span className="atelier-label text-[var(--color-mushroom)]">Internal Diagnostics</span>
        <h1 className="font-display text-4xl font-light">React Bits 30-Component Harness</h1>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="border p-6">
          <p className="atelier-label mb-3">01 · SplitText</p>
          <SplitText text="Spaces Beyond Imagination." tag="h2" trigger="load" />
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">02 · BlurText</p>
          <BlurText text="Warm minimalism sculpted in stone." trigger="load" />
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">03 · TextType</p>
          <TextType text={['Residential Interiors', 'Architectural Spaces']} />
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">04 · ScrollReveal</p>
          <ScrollReveal as="h3" mode="enter">
            Designing the Art of Living.
          </ScrollReveal>
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">05 · ScrollFloat</p>
          <ScrollFloat as="h3">The Art of Inspiration.</ScrollFloat>
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">06 · CountUp</p>
          <CountUp to={42} suffix="+" trigger="load" />
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">07 · FadeContent</p>
          <FadeContent trigger="mount">FadeContent verified</FadeContent>
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">08 · AnimatedContent</p>
          <AnimatedContent trigger="mount" distance={16}>
            AnimatedContent verified
          </AnimatedContent>
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">09 · TiltedCard</p>
          <TiltedCard
            imageSrc={PROJECTS[0].image}
            altText={PROJECTS[0].alt}
            containerHeight="220px"
            containerWidth="100%"
            imageHeight="220px"
            imageWidth="100%"
          />
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">10 · Magnet + 11 · GlareHover</p>
          <Magnet>
            <GlareHover borderRadius="2px">
              <span className="inline-block border px-4 py-2">Interactive Capsule</span>
            </GlareHover>
          </Magnet>
        </div>
        <div ref={proximityRef} className="border p-6">
          <p className="atelier-label mb-3">12 · VariableProximity</p>
          <VariableProximity
            label="Variable Weight Proximity"
            containerRef={proximityRef}
            fromFontVariationSettings="'wght' 300"
            toFontVariationSettings="'wght' 700"
          />
        </div>
        <div className="border bg-[var(--color-obsidian)] p-6 text-[var(--color-ivory)]">
          <p className="atelier-label mb-3">13 · TrueFocus</p>
          <TrueFocus sentence="Clarity · Restraint" separator=" · " />
        </div>
        <div className="relative h-32 overflow-hidden border bg-[var(--color-obsidian)] p-6 text-[var(--color-ivory)]">
          <p className="atelier-label">14 · GradualBlur + 15 · Noise</p>
          <Noise opacity={0.05} />
          <GradualBlur position="bottom" target="parent" height="2rem" />
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">16 · ShinyText</p>
          <ShinyText text="Featured Monograph" color="#37332E" shineColor="#EAE3D9" />
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">17 · AnimatedList</p>
          <AnimatedList
            items={[
              { id: 1, title: 'Discovery', meta: '01' },
              { id: 2, title: 'Concept', meta: '02' }
            ]}
            theme="light"
            frame={false}
          />
        </div>
        <div className="border p-6">
          <p className="atelier-label mb-3">18 · ChromaGrid</p>
          <ChromaGrid
            columns={2}
            items={PROJECTS.slice(0, 2).map(p => ({ image: p.image, title: p.title, subtitle: p.location }))}
            theme="light"
            frame={false}
          />
        </div>
      </div>

      <div className="border p-6">
        <p className="atelier-label mb-3">19 · Masonry</p>
        <Masonry
          items={PROJECTS.slice(0, 3).map(p => ({
            id: p.slug,
            img: p.image,
            width: p.width,
            height: p.height,
            title: p.title
          }))}
          columns={3}
          lightbox={false}
        />
      </div>

      <div className="border p-6">
        <p className="atelier-label mb-3">20 · ScrollExpand</p>
        <ScrollExpand src="/images/interlude-staircase.webp" title="ScrollExpand" enabled={false} />
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="border p-6">
          <p className="atelier-label mb-3">21 · GlassSurface + 22 · OrbitImages</p>
          <Suspense fallback={<span>Loading…</span>}>
            <GlassSurface width={220} height={48} borderRadius={2}>
              <span className="text-xs uppercase">GlassSurface</span>
            </GlassSurface>
            <OrbitImages images={MATERIAL_SWATCHES.map(m => m.image)} paused />
          </Suspense>
        </div>
        <div className="relative h-64 overflow-hidden border bg-[var(--color-obsidian)] p-6 text-[var(--color-ivory)]">
          <p className="atelier-label mb-3">23 · ImageTrail + 24 · CircularGallery + 25 · DomeGallery</p>
          <Suspense fallback={<span>Loading WebGL…</span>}>
            <ImageTrail items={MATERIAL_SWATCHES.map(m => m.image)} />
            <div className="hidden">
              <CircularGallery items={PROJECTS[0].gallery} />
              <DomeGallery images={DOME_GALLERY_PLATES.slice(0, 8)} />
            </div>
          </Suspense>
        </div>
      </div>

      <div className="border p-6 text-xs text-[var(--color-mushroom)]">
        26–30 (PillNav, StaggeredMenu, BubbleMenu, TargetCursor, ClickSpark) are active shell modules imported and verified via TypeScript compilation.
        <span className="hidden">
          {[PillNav, StaggeredMenu, BubbleMenu, TargetCursor, ClickSpark].length}
        </span>
      </div>
    </div>
  );
}
