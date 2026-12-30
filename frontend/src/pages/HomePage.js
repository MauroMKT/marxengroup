import React from 'react';
import { useI18n } from '../i18n/I18nContext';
import SEOHead from '../components/SEOHead';
import WorldMap from '../components/WorldMap';
import { websiteSchema } from '../lib/jsonld';
import {
  HERO_IMG, HomeHero, HomeNumbers, HomeAreas, HomeRealEstate, HomeSectors, HomeCases, HomeFinal,
} from '../components/home/HomeSections';

export default function HomePage() {
  const { t, locale } = useI18n();
  return (
    <main data-testid="home-page" className="overflow-x-hidden bg-navy-950">
      <SEOHead
        title={`${t.hero.title_a} ${t.hero.title_b}${t.meta.suffix}`}
        description={t.hero.subtitle}
        image={HERO_IMG}
        jsonLd={websiteSchema({ locale })}
      />
      <HomeHero />
      <HomeNumbers />
      <HomeAreas />
      <HomeRealEstate />
      <HomeSectors />
      <HomeCases />
      <section className="bg-navy-950 border-t border-white/10 py-20 sm:py-28" data-testid="home-world-map-section">
        <WorldMap />
      </section>
      <HomeFinal />
    </main>
  );
}
