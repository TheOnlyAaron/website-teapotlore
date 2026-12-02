/**
 * Channel identity, in one place. The landing page, meta tags and footer read
 * from here. Fill in a platform's url once its account exists; empty ones
 * show as "soon" and are not linked.
 */
export const SITE = {
  name: 'Teapot Archives',
  handle: '@teapotarchives',
  domain: 'teapotarchives.com',
  kicker: 'Entry 000 · Computer graphics history',
  tagline: 'The shortcuts, test models and happy accidents of computer graphics, catalogued.',
  blurb: 'Quick explainers on the quirks, hacks and happy accidents of visual effects and computer graphics history. Famous test models, strange constants, and the shortcuts still running in the software you use today.',
  status: 'First episodes in production',
  platforms: [
    { name: 'YouTube', url: '' },
    { name: 'TikTok', url: '' },
    { name: 'Instagram', url: '' },
    { name: 'Facebook', url: '' },
  ],
};
