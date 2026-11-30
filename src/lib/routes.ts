// Every page of the site. Same route in the three languages: EN at the root, ES under /es/, CA under /ca/.
import { families, levels } from './content';

export type View = 'home' | 'creative-direction' | 'level' | 'packs' | 'family' | 'area' | 'portfolio' | 'privacy' | 'redirect';
export type RouteDef = { route: string; view: View; key?: string };

/** Routes that are real pages (not redirects): for the menu and the sitemap. */

export function allRoutes(): RouteDef[] {
  return [
    { route: '', view: 'home' },
    { route: 'creative-direction', view: 'creative-direction' },
    // Only visible levels get a page (hiding one used to crash the build).
    ...levels('es').map((l) => ({ route: l.slug, view: 'level' as const, key: l.slug })),
    { route: 'packs', view: 'packs' },
    ...families('es').map((f) => ({ route: `packs/${f.slug}`, view: 'family' as const, key: f.slug })),
    ...['memorabilia', 'scenography', 'immersion'].map((key) => ({ route: key, view: 'area' as const, key })),
    { route: 'portfolio', view: 'portfolio' },
    // The FAQ was removed (30-11-2026): the legacy URL stays alive as a redirect to the home page.
    { route: 'faq', view: 'redirect' as const, key: '' },
    { route: 'privacy', view: 'privacy' },
  ];
}
