import { useCallback, useState } from 'react';
import { LocalAreas, Projects } from './components/AboutAndProjects';
import { Contact, Footer, MobileStickyCta, type LeadContext } from './components/ContactAndFooter';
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
import type { PricingTier } from './data/site';

export function App() {
  const [leadContext, setLeadContext] = useState<LeadContext | null>(null);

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
      <Header />
      <main>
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
        <Contact leadContext={leadContext} onClearContext={() => setLeadContext(null)} />
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  );
}

export default App;
