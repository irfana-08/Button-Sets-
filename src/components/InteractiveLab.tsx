import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { BUTTON_VARIANTS, type ButtonStateId, type ButtonVariantId } from '../data/buttonSystem';
import { ShowcaseButton } from './ShowcaseButton';

interface InteractiveLabProps {
  showIcons: boolean;
  onToggleIcons: (val: boolean) => void;
}

export function InteractiveLab({ showIcons, onToggleIcons }: InteractiveLabProps) {
  const [surface, setSurface] = useState<'ivory' | 'midnight'>('ivory');
  const [activeStateMap, setActiveStateMap] = useState<Record<ButtonVariantId, ButtonStateId>>({
    primary: 'normal',
    secondary: 'normal',
    success: 'normal',
    danger: 'normal',
    outline: 'normal',
  });

  const updateState = (id: ButtonVariantId, state: ButtonStateId) => {
    setActiveStateMap((prev) => ({ ...prev, [id]: state }));
  };

  const isMidnight = surface === 'midnight';

  return (
    <section
      id="interactive-lab"
      className="border-t border-[#292B2C]/12 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#292B2C]/60">
              Live Preview
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#292B2C] md:text-4xl">
              Test Every Interaction State
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#292B2C]/75">
              Hover and press each button below to experience the transitions in context
              across light ivory and dark charcoal surfaces.
            </p>
          </div>

          {/* Surface & Icon Switches */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Preview backdrop surface"
              className="inline-flex items-center rounded-lg border border-[#292B2C]/12 bg-white/80 p-1"
            >
              <button
                type="button"
                onClick={() => setSurface('ivory')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  !isMidnight
                    ? 'bg-[#164E63] text-white shadow-xs'
                    : 'text-[#292B2C]/70 hover:text-[#292B2C]'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Warm Ivory</span>
              </button>
              <button
                type="button"
                onClick={() => setSurface('midnight')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isMidnight
                    ? 'bg-[#292B2C] text-[#F7F4EF] shadow-xs'
                    : 'text-[#292B2C]/70 hover:text-[#292B2C]'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Midnight Surface</span>
              </button>
            </div>

            <div
              role="group"
              aria-label="Icon presentation"
              className="inline-flex items-center rounded-lg border border-[#292B2C]/12 bg-white/80 p-1"
            >
              <button
                type="button"
                onClick={() => onToggleIcons(true)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  showIcons
                    ? 'bg-[#292B2C] text-white'
                    : 'text-[#292B2C]/70 hover:text-[#292B2C]'
                }`}
              >
                With Icons
              </button>
              <button
                type="button"
                onClick={() => onToggleIcons(false)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  !showIcons
                    ? 'bg-[#292B2C] text-white'
                    : 'text-[#292B2C]/70 hover:text-[#292B2C]'
                }`}
              >
                Text Only
              </button>
            </div>
          </div>
        </div>

        {/* Live Testing Canvas */}
        <div
          className={`mt-10 rounded-2xl border p-6 transition-colors duration-200 md:p-10 ${
            isMidnight
              ? 'me-surface-dark border-[#292B2C] bg-[#141618] text-[#F7F4EF]'
              : 'border-[#292B2C]/12 bg-[#F7F4EF] text-[#292B2C] shadow-xs'
          }`}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {BUTTON_VARIANTS.map((variant) => {
              const currentState = activeStateMap[variant.id];

              return (
                <div
                  key={variant.id}
                  className={`flex flex-col items-center justify-between rounded-xl border px-4 py-6 text-center transition-colors duration-200 ${
                    isMidnight
                      ? 'border-white/10 bg-white/[0.03]'
                      : 'border-[#292B2C]/10 bg-white/75'
                  }`}
                >
                  <span className="text-xs font-medium opacity-75">
                    {variant.name}
                  </span>

                  <div className="my-6 flex items-center justify-center">
                    <ShowcaseButton
                      variant={variant.id}
                      label={variant.sampleLabel}
                      showIcon={showIcons}
                      onMouseEnter={() => updateState(variant.id, 'hover')}
                      onMouseLeave={() => updateState(variant.id, 'normal')}
                      onMouseDown={() => updateState(variant.id, 'pressed')}
                      onMouseUp={() => updateState(variant.id, 'hover')}
                    />
                  </div>

                  <p className="text-xs opacity-65 capitalize">
                    {currentState} state
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
