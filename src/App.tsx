import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { VariantSection } from './components/VariantSection';
import { InteractiveLab } from './components/InteractiveLab';
import { ShowcaseButton } from './components/ShowcaseButton';
import { BUTTON_VARIANTS } from './data/buttonSystem';

export default function App() {
  const [showIcons, setShowIcons] = useState(true);

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#292B2C]">
      <Navbar />

      <main>
        {/* Page Header / Hero */}
        <section id="overview" className="py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#292B2C] text-balance sm:text-5xl lg:text-6xl">
                  REDESIGN A BUTTON SET
                </h1>

                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#292B2C]/80">
                  A curated collection of interactive button components.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#components"
                    className="me-btn me-btn-primary no-underline"
                  >
                    <span>Explore Variants</span>
                  </a>
                  <a
                    href="#interactive-lab"
                    className="me-btn me-btn-outline no-underline"
                  >
                    <span>Test Live States</span>
                  </a>
                </div>
              </div>

              {/* Quick Overview Panel */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#292B2C]/12 bg-white/80 p-7 shadow-sm">
                  <div className="flex items-center justify-between border-b border-[#292B2C]/10 pb-4">
                    <span className="font-serif text-base font-semibold text-[#292B2C]">
                      Button Family
                    </span>
                    <span className="text-xs text-[#292B2C]/55">
                      5 Variants
                    </span>
                  </div>

                  <div className="mt-6 flex flex-col gap-3.5">
                    {BUTTON_VARIANTS.map((variant) => (
                      <div
                        key={variant.id}
                        className="flex items-center justify-between gap-4 border-b border-[#292B2C]/6 pb-3.5 last:border-b-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <a
                            href={`#variant-${variant.id}`}
                            className="text-sm font-medium text-[#292B2C] transition-colors hover:text-[#164E63]"
                          >
                            {variant.name}
                          </a>
                          <p className="text-xs text-[#292B2C]/55">
                            {variant.colorName}
                          </p>
                        </div>
                        <ShowcaseButton
                          variant={variant.id}
                          label={variant.sampleLabel}
                          showIcon={showIcons}
                          onClick={() => {
                            document
                              .getElementById(`variant-${variant.id}`)
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Five Button Variants Showcase */}
        <section
          id="components"
          className="border-t border-[#292B2C]/10 pt-14 md:pt-18"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="flex flex-col gap-4 pb-10 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#292B2C]/60">
                  Button Variants & Interaction States
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#292B2C] md:text-4xl">
                  Five Redesigned Button Styles
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#292B2C]/75">
                Normal, Hover, and Pressed states shown side by side. Move your
                pointer over any button or click to feel the transition.
              </p>
            </div>

            {BUTTON_VARIANTS.map((variant) => (
              <VariantSection
                key={variant.id}
                variant={variant}
                showIcons={showIcons}
              />
            ))}
          </div>
        </section>

        {/* Interactive Surface Lab */}
        <InteractiveLab showIcons={showIcons} onToggleIcons={setShowIcons} />
      </main>
    </div>
  );
}
