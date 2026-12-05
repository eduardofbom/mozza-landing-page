import { useEffect, useState } from 'react';
import { AboutFounders } from './components/AboutFounders';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ItemDetailModal } from './components/ItemDetailModal';
import { PreFooterCta } from './components/PreFooterCta';
import { ReservationModal } from './components/ReservationModal';
import { catalogItems } from './data/catalog';
import { siteConfig } from './data/siteConfig';
import type { CatalogItem, Locale } from './types';

export function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [previousItem, setPreviousItem] = useState<CatalogItem | null>(null);
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  // Keep document <html lang> synced with active locale for accessibility
  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  }, [locale]);

  const handleSelectCatalogItem = (item: CatalogItem) => {
    setPreviousItem(null);
    setSelectedItem(item);
  };

  const handleNavigateToPairing = (
    pairedItem: CatalogItem,
    fromItem: CatalogItem,
  ) => {
    setPreviousItem(fromItem);
    setSelectedItem(pairedItem);
  };

  const handleGoBackToPrevious = () => {
    if (!previousItem) return;
    setSelectedItem(previousItem);
    setPreviousItem(null);
  };

  const handleCloseItemModal = () => {
    setSelectedItem(null);
    setPreviousItem(null);
  };

  return (
    <div className="min-h-dvh bg-sumi text-washi">
      <Hero
        config={siteConfig}
        locale={locale}
        onLocaleChange={setLocale}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      <main>
        <AboutFounders config={siteConfig} locale={locale} />
        <CatalogSection
          items={catalogItems}
          locale={locale}
          onSelectItem={handleSelectCatalogItem}
        />
        <PreFooterCta
          locale={locale}
          onOpenReservation={() => setIsReservationOpen(true)}
        />
      </main>

      <Footer config={siteConfig} locale={locale} />

      <ItemDetailModal
        item={selectedItem}
        previousItem={previousItem}
        allItems={catalogItems}
        locale={locale}
        onClose={handleCloseItemModal}
        onNavigateToPairing={handleNavigateToPairing}
        onGoBack={handleGoBackToPrevious}
      />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        config={siteConfig}
        locale={locale}
      />
    </div>
  );
}

export default App;
