// Single source of truth for the availability status shown in the hero and contact section.
// Flip `available` and adjust the labels when capacity opens up again.
// While booked, the status names the current clients instead of just saying "busy".
export type Client = { name: string; href?: string }

export const availability = {
  available: false,
  clients: [
    { name: 'Finnova', href: '/work/finnova' },
    { name: 'Clavis IT' },
  ] as Client[],
  // Used only when `available` is true (or no clients are listed).
  short: 'Available for new projects',
  long: 'Available for new projects. Let’s talk.',
}
