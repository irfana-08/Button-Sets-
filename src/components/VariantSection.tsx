import type { ButtonVariantSpec } from '../data/buttonSystem';
import { ShowcaseButton } from './ShowcaseButton';

interface VariantSectionProps {
  variant: ButtonVariantSpec;
  showIcons: boolean;
}

export function VariantSection({ variant, showIcons }: VariantSectionProps) {
  return (
    <article
      id={`variant-${variant.id}`}
      className="border-t border-[#292B2C]/12 py-14 md:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Variant Editorial Description */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-wide text-[#292B2C]/55">
            {variant.index} · {variant.colorName} — {variant.role}
          </p>

          <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#292B2C] md:text-3xl">
            {variant.name}
          </h3>

          <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-[#292B2C]/75">
            {variant.description}
          </p>
        </div>

        {/* Three States Side-by-Side */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 divide-y divide-[#292B2C]/10 overflow-hidden rounded-xl border border-[#292B2C]/12 bg-white/75 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {variant.states.map((state, idx) => (
              <div
                key={state.id}
                className="flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#F7F4EF]/55"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold tracking-wide uppercase text-[#292B2C]">
                      {idx + 1}. {state.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#292B2C]/55 tabular-nums">
                      {state.hex}
                    </span>
                  </div>

                  {/* Interactive Specimen */}
                  <div className="my-7 flex min-h-[56px] items-center justify-center">
                    <ShowcaseButton
                      variant={variant.id}
                      label={variant.sampleLabel}
                      showIcon={showIcons}
                      forcedState={state.id === 'normal' ? undefined : state.id}
                      ariaLabel={`${variant.name} — ${state.label} state`}
                    />
                  </div>
                </div>

                {/* Clean Spec Summary */}
                <div className="border-t border-[#292B2C]/8 pt-3.5 text-xs">
                  <p className="text-[12px] leading-snug text-[#292B2C]/65">
                    {state.elevationNote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
