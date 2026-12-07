// Single source of truth for the availability status shown in the hero and contact section.
// Flip `available` and adjust the labels when capacity opens up again.
export const availability = {
  available: false,
  short: 'Fully booked',
  long: 'Fully booked for now. Happy to talk about what comes next.',
} as const
