import { useCallback, useMemo, useState } from 'react';
import { LocalAreas, Projects } from './components/AboutAndProjects';
import {
  Contact,
  Footer,
  MobileStickyCta,
  type LeadContext,
} from './components/ContactAndFooter';
import {
  BlogArticlePage,
  BlogIndexPage,
  EditorialTeaserStrip,
  KnowledgeBaseHubPage,
  KnowledgeGuidePage,
} from './components/EditorialPages';
import { GardenConfigurator, type ConfiguratorTransfer } from './components/GardenConfigurator';
import { Header } from './components/Header';
import { Hero, StatsStrip } from './components/Hero';
import {
  Faq,
  GoogleReviewsSlot,
  Pricing,
  Process,
  WhyFormaComparison,
} from './components/PricingServicesProcess';
import { getBlogArticleBySlug, getKnowledgeGuideBySlug } from './data/editorial';
import type { PricingTier } from './data/site';
import { useDocumentMeta, useNavigate, usePathname } from './lib/router';

const HOME_META = {
  title: 'FORMA — tarasy i ogrody · Warszawa i powiat wołomiński',
  description:
    'FORMA — tarasy i małe ogrody w Warszawie i powiecie wołomińskim. Pakiety Start (6 900–7 500 zł), Komfort (ok. 10 tys. zł) i Premium (ok. 15 tys. zł). Bezpłatna wizja lokalna.',
  canonicalPath: '/',
};

export function App() {
  const pathname = usePathname();
  const navigate = useNavigate();
  const [leadContext, setLeadContext] = useState<LeadContext | null>(null);

  const route = useMemo(() => {
    if (pathname === '/blog') {
      return {
        kind: 'blog-index' as const,
        meta: {
          title: 'Blog — trendy 2027, tarasy i małe ogrody · FORMA',
          description:
            'Blog FORMA: trendy w ogrodach i na tarasach 2027, praktyczne inspiracje i konkretne rozwiązania dla ogródków na parterze i przy domach w Warszawie.',
          canonicalPath: '/blog',
        },
      };
    }

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.slice('/blog/'.length);
      const article = getBlogArticleBySlug(slug);
      if (article) {
        return {
          kind: 'blog-article' as const,
          article,
          meta: {
            title: `${article.shortTitle} · Blog FORMA`,
            description: article.metaDescription,
            canonicalPath: `/blog/${article.slug}`,
          },
        };
      }
      return {
        kind: 'blog-index' as const,
        meta: {
          title: 'Blog — trendy 2027, tarasy i małe ogrody · FORMA',
          description:
            'Blog FORMA: trendy w ogrodach i na tarasach 2027, praktyczne inspiracje i konkretne rozwiązania dla ogródków na parterze i przy domach w Warszawie.',
          canonicalPath: '/blog',
        },
      };
    }

    if (pathname === '/baza-wiedzy') {
      return {
        kind: 'kb-hub' as const,
        meta: {
          title: 'Baza wiedzy — tarasy, materiały, ogródek na parterze i koszty · FORMA',
          description:
            'Praktyczna Baza wiedzy FORMA: porównanie WPC, gresu 2 cm i drewna thermo, podbudowa tarasu, planowanie ogródka 20–40 m², wspólnota mieszkaniowa i koszty 2027.',
          canonicalPath: '/baza-wiedzy',
        },
      };
    }

    if (pathname.startsWith('/baza-wiedzy/')) {
      const slug = pathname.slice('/baza-wiedzy/'.length);
      const guide = getKnowledgeGuideBySlug(slug);
      if (guide) {
        return {
          kind: 'kb-guide' as const,
          guide,
          meta: {
            title: `${guide.shortTitle} · Baza wiedzy FORMA`,
            description: guide.metaDescription,
            canonicalPath: `/baza-wiedzy/${guide.slug}`,
          },
        };
      }
      return {
        kind: 'kb-hub' as const,
        meta: {
          title: 'Baza wiedzy — tarasy, materiały, ogródek na parterze i koszty · FORMA',
          description:
            'Praktyczna Baza wiedzy FORMA: porównanie WPC, gresu 2 cm i drewna thermo, podbudowa tarasu, planowanie ogródka 20–40 m², wspólnota mieszkaniowa i koszty 2027.',
          canonicalPath: '/baza-wiedzy',
        },
      };
    }

    return {
      kind: 'home' as const,
      meta: HOME_META,
    };
  }, [pathname]);

  useDocumentMeta(route.meta);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('kontakt');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPackage = useCallback(
    (tier: PricingTier) => {
      setLeadContext({
        scope: tier.scopeValue,
        packageLabel: `Pakiet ${tier.name} (${tier.priceMain} brutto)`,
      });
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleApplyConfigurator = useCallback(
    (data: ConfiguratorTransfer) => {
      setLeadContext({
        scope: data.scope,
        packageLabel: data.packageLabel,
        area: data.area,
        summary: data.summary,
      });
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleSelectLocation = useCallback(
    (location: string) => {
      setLeadContext((prev) => ({
        ...prev,
        location,
        packageLabel: prev?.packageLabel ?? `Bezpłatna wizja · ${location}`,
      }));
      scrollToContact();
    },
    [scrollToContact],
  );

  return (
    <>
      <Header currentPath={pathname} onNavigate={navigate} />
      <main>
        {route.kind === 'home' ? (
          <>
            <Hero />
            <StatsStrip />
            <Pricing onSelectPackage={handleSelectPackage} />
            <GardenConfigurator onApplyToForm={handleApplyConfigurator} />
            <Projects />
            <WhyFormaComparison />
            <Process />
            <LocalAreas onSelectLocation={handleSelectLocation} />
            <GoogleReviewsSlot />
            <Faq />
            <EditorialTeaserStrip onNavigate={navigate} />
            <Contact leadContext={leadContext} onClearContext={() => setLeadContext(null)} />
          </>
        ) : route.kind === 'blog-index' ? (
          <BlogIndexPage onNavigate={navigate} />
        ) : route.kind === 'blog-article' ? (
          <BlogArticlePage article={route.article} onNavigate={navigate} />
        ) : route.kind === 'kb-hub' ? (
          <KnowledgeBaseHubPage onNavigate={navigate} />
        ) : (
          <KnowledgeGuidePage guide={route.guide} onNavigate={navigate} />
        )}
      </main>
      <Footer onNavigate={navigate} />
      <MobileStickyCta />
    </>
  );
}

export default App;
