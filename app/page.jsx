'use client';

import Hero from '@/components/Hero';
import TravelSearchSection from '@/components/TravelSearchSection';
import Builder from '@/components/Builder';
import Videos from '@/components/Videos';
import Footer from '@/components/Footer';
import { PACKAGES } from '@/lib/data';
import { useLanguage } from '@/lib/LanguageContext';

export default function HomePage() {
  const { lang } = useLanguage();
  const umrahPackages = PACKAGES.filter((p) => p.type === 'umrah');

  return (
    <main>
      <Hero />
      <TravelSearchSection />

      {/* Umrah Packages Section */}
      <section id="packages" className="pkg-showcase-section">
        <div className="container">
          <div className="pkg-toggle-wrap">
            <div className="pkg-toggle-bar">
              <button type="button" className="pkg-tab-btn active">
                <span>{lang === 'bn' ? 'ওমরাহ' : 'Umrah'}</span>
                <span className="count-badge">{umrahPackages.length}</span>
              </button>
            </div>
          </div>

          <div className="pkg-cards-grid">
            {umrahPackages.map((pkg) => (
              <div key={pkg.id} className="pkg-detail-card">
                <div className={`pkg-card-banner theme-${pkg.bannerTheme}`}>
                  <div className="banner-text-center">
                    <h4>{pkg.bannerHeading[lang]}</h4>
                    <p className="banner-sub">{pkg.bannerSub[lang]}</p>
                    <small className="banner-note">{pkg.bannerNote[lang]}</small>
                  </div>
                </div>

                <div className="pkg-detail-body">
                  <div className="tier-pill-bar">{pkg.tierBadge[lang]}</div>
                  <div className="meta-split-row">
                    <span className="meta-cat">{pkg.categoryLabel[lang]}</span>
                    <span className="meta-dur">{pkg.durationLabel[lang]}</span>
                  </div>

                  <h3 className="pkg-bangla-title">{pkg.title[lang]}</h3>
                  <p className="pkg-bangla-sub">{pkg.subtitle[lang]}</p>

                  <ul className="pkg-check-list">
                    {pkg.features[lang].map((feat, idx) => (
                      <li key={idx}>
                        <span className="check-dot">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pkg-price-footer">
                    <div>
                      <span className="starting-label">
                        {lang === 'bn' ? 'প্যাকেজ মূল্য শুরু' : 'Starting from'}
                      </span>
                      <strong className="price-amount">{pkg.price[lang]}</strong>
                    </div>
                    <a href="#builder" className="pkg-select-link">
                      {lang === 'bn' ? 'বুকিং করুন →' : 'Book Now →'}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Builder />
      <Videos />
      <Footer />
    </main>
  );
}