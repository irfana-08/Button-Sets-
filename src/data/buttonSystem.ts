export type ButtonVariantId = 'primary' | 'secondary' | 'success' | 'danger' | 'outline';

export type ButtonStateId = 'normal' | 'hover' | 'pressed';

export interface StateSpec {
  id: ButtonStateId;
  label: string;
  hex: string;
  textHex: string;
  elevationNote: string;
}

export interface ButtonVariantSpec {
  id: ButtonVariantId;
  index: string;
  name: string;
  colorName: string;
  role: string;
  description: string;
  sampleLabel: string;
  states: StateSpec[];
}

export const BUTTON_VARIANTS: ButtonVariantSpec[] = [
  {
    id: 'primary',
    index: '01',
    name: 'Primary Button',
    colorName: 'Petrol Blue',
    role: 'Main action',
    description:
      'Used for the primary action on a page—submitting a form, publishing work, or confirming the main step forward.',
    sampleLabel: 'Publish Changes',
    states: [
      {
        id: 'normal',
        label: 'Normal',
        hex: '#164E63',
        textHex: '#FFFFFF',
        elevationNote: 'Soft resting shadow',
      },
      {
        id: 'hover',
        label: 'Hover',
        hex: '#103F50',
        textHex: '#FFFFFF',
        elevationNote: 'Subtle lift & deeper shadow',
      },
      {
        id: 'pressed',
        label: 'Pressed',
        hex: '#0B3240',
        textHex: '#FFFFFF',
        elevationNote: 'Down 1.5px · Slight scale',
      },
    ],
  },
  {
    id: 'secondary',
    index: '02',
    name: 'Secondary Button',
    colorName: 'Dusty Plum',
    role: 'Secondary action',
    description:
      'Supports companion actions such as saving a draft or opening a secondary view without competing with the main CTA.',
    sampleLabel: 'Save to Drafts',
    states: [
      {
        id: 'normal',
        label: 'Normal',
        hex: '#8B6B8F',
        textHex: '#FFFFFF',
        elevationNote: 'Soft resting shadow',
      },
      {
        id: 'hover',
        label: 'Hover',
        hex: '#765879',
        textHex: '#FFFFFF',
        elevationNote: 'Subtle lift & deeper shadow',
      },
      {
        id: 'pressed',
        label: 'Pressed',
        hex: '#634765',
        textHex: '#FFFFFF',
        elevationNote: 'Down 1.5px · Slight scale',
      },
    ],
  },
  {
    id: 'success',
    index: '03',
    name: 'Success Button',
    colorName: 'Evergreen',
    role: 'Positive confirmation',
    description:
      'Signals approval, completion, or verification. Evergreen keeps positive feedback calm and legible on light and dark surfaces.',
    sampleLabel: 'Mark Complete',
    states: [
      {
        id: 'normal',
        label: 'Normal',
        hex: '#286B57',
        textHex: '#FFFFFF',
        elevationNote: 'Soft resting shadow',
      },
      {
        id: 'hover',
        label: 'Hover',
        hex: '#205744',
        textHex: '#FFFFFF',
        elevationNote: 'Subtle lift & deeper shadow',
      },
      {
        id: 'pressed',
        label: 'Pressed',
        hex: '#184536',
        textHex: '#FFFFFF',
        elevationNote: 'Down 1.5px · Slight scale',
      },
    ],
  },
  {
    id: 'danger',
    index: '04',
    name: 'Danger Button',
    colorName: 'Berry Red',
    role: 'Destructive action',
    description:
      'Reserved for irreversible actions like deleting an item or revoking access, providing clear caution without neon saturation.',
    sampleLabel: 'Delete Record',
    states: [
      {
        id: 'normal',
        label: 'Normal',
        hex: '#A33D52',
        textHex: '#FFFFFF',
        elevationNote: 'Soft resting shadow',
      },
      {
        id: 'hover',
        label: 'Hover',
        hex: '#873044',
        textHex: '#FFFFFF',
        elevationNote: 'Subtle lift & deeper shadow',
      },
      {
        id: 'pressed',
        label: 'Pressed',
        hex: '#6E2638',
        textHex: '#FFFFFF',
        elevationNote: 'Down 1.5px · Slight scale',
      },
    ],
  },
  {
    id: 'outline',
    index: '05',
    name: 'Outline Button',
    colorName: 'Antique Gold',
    role: 'Subtle & tertiary action',
    description:
      'Lightweight bordered style for cancellations, archive links, or low-emphasis controls that warm gently on hover and click.',
    sampleLabel: 'View Archive',
    states: [
      {
        id: 'normal',
        label: 'Normal',
        hex: 'Transparent',
        textHex: '#B18A52',
        elevationNote: '1px Antique Gold border',
      },
      {
        id: 'hover',
        label: 'Hover',
        hex: '#F0E5D2',
        textHex: '#8B6836',
        elevationNote: 'Warm parchment fill',
      },
      {
        id: 'pressed',
        label: 'Pressed',
        hex: '#E5D4B9',
        textHex: '#725429',
        elevationNote: 'Down 1.5px · Slight scale',
      },
    ],
  },
];
