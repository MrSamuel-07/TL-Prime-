export const PHONE_DISPLAY = '(678) 900-0546';
export const PHONE_RAW = '+16789000546';
export const PHONE_TEL = 'tel:+16789000546';
export const PHONE_SMS = 'sms:+16789000546';
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/TL+Prime+Service+Management+LLC+HVAC+Georgia';
export const INSTAGRAM_URL = 'https://www.instagram.com/tlprimeservice/';

export type ServiceOption =
  | 'AC repair'
  | 'Heating repair'
  | 'Emergency service'
  | 'Maintenance & tune-up'
  | 'New system / replacement'
  | 'Thermostat & controls'
  | 'Not sure';

export type IconKind =
  | 'snowflake'
  | 'flame'
  | 'clock'
  | 'wrench'
  | 'home'
  | 'thermostat';

export interface SymptomItem {
  service: Exclude<ServiceOption, 'Not sure'>;
  title: string;
  description: string;
  icon: IconKind;
}

export interface ServiceItem {
  service: Exclude<ServiceOption, 'Not sure'>;
  title: string;
  description: string;
  ctaLabel: string;
  icon: IconKind;
}

export const SYMPTOMS: SymptomItem[] = [
  {
    service: 'AC repair',
    title: 'Blowing warm air',
    description:
      'The AC runs but the house keeps warming up, or the air at the vents never feels cold.',
    icon: 'snowflake',
  },
  {
    service: 'Heating repair',
    title: 'No heat',
    description:
      'The furnace or heat pump will not start, short-cycles, or cannot keep up on cold nights.',
    icon: 'flame',
  },
  {
    service: 'Emergency service',
    title: 'System down, right now',
    description:
      'Complete failure, strange noises, or a burning smell. Open 24 hours, so call any time.',
    icon: 'clock',
  },
  {
    service: 'Maintenance & tune-up',
    title: 'Due for a tune-up',
    description:
      'Seasonal maintenance before Atlanta summer heat or the first cold snap arrives.',
    icon: 'wrench',
  },
  {
    service: 'New system / replacement',
    title: 'Old system, rising bills',
    description:
      'An aging unit that struggles, breaks down often, or costs more to run every season.',
    icon: 'home',
  },
  {
    service: 'Thermostat & controls',
    title: 'Thermostat trouble',
    description:
      'Blank screen, wrong readings, or rooms that never match the set temperature.',
    icon: 'thermostat',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    service: 'AC repair',
    title: 'AC Repair',
    description:
      'Diagnosis and repair for systems that blow warm, leak, freeze up, or will not start when Atlanta heat sets in.',
    ctaLabel: 'Book AC repair',
    icon: 'snowflake',
  },
  {
    service: 'Heating repair',
    title: 'Heating Repair',
    description:
      'Furnace and heat pump repair for no-heat calls, short-cycling, and systems that cannot hold temperature.',
    ctaLabel: 'Book heating repair',
    icon: 'flame',
  },
  {
    service: 'Emergency service',
    title: '24-Hour Emergency Service',
    description:
      'Listed open 24 hours on Google. A system failure at midnight gets the same answer as one at noon: call.',
    ctaLabel: 'Book emergency service',
    icon: 'clock',
  },
  {
    service: 'Maintenance & tune-up',
    title: 'Maintenance & Tune-Ups',
    description:
      'Seasonal checks that catch small problems early and keep the system running efficiently all year.',
    ctaLabel: 'Book a tune-up',
    icon: 'wrench',
  },
  {
    service: 'New system / replacement',
    title: 'New Systems & Replacement',
    description:
      'When repair stops making sense, get a straight assessment and options for a properly sized new system.',
    ctaLabel: 'Discuss replacement',
    icon: 'home',
  },
  {
    service: 'Thermostat & controls',
    title: 'Thermostats & Controls',
    description:
      'Thermostat repair, replacement, and setup so the temperature you set is the temperature you get.',
    ctaLabel: 'Book thermostat help',
    icon: 'thermostat',
  },
];

export const SERVICE_CHIPS: { value: ServiceOption; label: string }[] = [
  { value: 'AC repair', label: 'AC repair' },
  { value: 'Heating repair', label: 'Heating repair' },
  { value: 'Emergency service', label: 'Emergency' },
  { value: 'Maintenance & tune-up', label: 'Tune-up' },
  { value: 'New system / replacement', label: 'New system' },
  { value: 'Thermostat & controls', label: 'Thermostat' },
  { value: 'Not sure', label: 'Not sure' },
];

export const TIMING_OPTIONS = [
  'As soon as possible',
  'Today',
  'Tomorrow',
  'This week',
  'Just planning ahead',
] as const;

export interface FaqItem {
  question: string;
  id: string;
}

export const FAQS: FaqItem[] = [
  { id: 'hours', question: 'Are you really open 24 hours?' },
  { id: 'areas', question: 'What areas do you serve?' },
  { id: 'booking', question: 'How does booking from this page work?' },
  { id: 'cost', question: 'What will the repair cost?' },
  { id: 'replace', question: 'Should I repair or replace my system?' },
  { id: 'reviews', question: 'Where can I see reviews and recent work?' },
];
