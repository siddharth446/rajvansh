export type PageRoute =
  | { page: 'home' }
  | { page: 'overview' }
  | { page: 'traditions'; id?: string }
  | { page: 'packages'; id?: string }
  | { page: 'estimator' }
  | { page: 'venues'; id?: string; tab?: 'details' | 'floorplan' | 'pano' }
  | { page: 'dining'; id?: string }
  | { page: 'hotels'; id?: string }
  | { page: 'wellness' }
  | { page: 'team' }
  | { page: 'gallery' }
  | { page: 'real-weddings'; id?: string }
  | { page: 'brochures'; id?: string }
  | { page: 'estate-map' }
  | { page: 'faq' }
  | { page: 'inquiry' }
  | { page: 'legal'; topic: 'privacy' | 'terms' };

export function routeToHash(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'overview':
      return '#/overview';
    case 'traditions':
      return route.id ? `#/traditions/${route.id}` : '#/traditions';
    case 'packages':
      return route.id ? `#/packages/${route.id}` : '#/packages';
    case 'estimator':
      return '#/estimator';
    case 'venues':
      return route.id ? `#/venues/${route.id}` : '#/venues';
    case 'dining':
      return route.id ? `#/dining/${route.id}` : '#/dining';
    case 'hotels':
      return route.id ? `#/hotels/${route.id}` : '#/hotels';
    case 'wellness':
      return '#/wellness';
    case 'team':
      return '#/team';
    case 'gallery':
      return '#/gallery';
    case 'real-weddings':
      return route.id ? `#/real-weddings/${route.id}` : '#/real-weddings';
    case 'brochures':
      return route.id ? `#/brochures/${route.id}` : '#/brochures';
    case 'estate-map':
      return '#/estate-map';
    case 'faq':
      return '#/faq';
    case 'inquiry':
      return '#/inquiry';
    case 'legal':
      return `#/legal/${route.topic}`;
  }
}

export function hashToRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { page: 'home' };
  const [seg1, seg2] = cleaned.split('/');
  switch (seg1) {
    case 'overview':
      return { page: 'overview' };
    case 'traditions':
      return { page: 'traditions', id: seg2 || undefined };
    case 'packages':
      return { page: 'packages', id: seg2 || undefined };
    case 'estimator':
      return { page: 'estimator' };
    case 'venues':
      return { page: 'venues', id: seg2 || undefined };
    case 'dining':
      return { page: 'dining', id: seg2 || undefined };
    case 'hotels':
      return { page: 'hotels', id: seg2 || undefined };
    case 'wellness':
      return { page: 'wellness' };
    case 'team':
      return { page: 'team' };
    case 'gallery':
      return { page: 'gallery' };
    case 'real-weddings':
      return { page: 'real-weddings', id: seg2 || undefined };
    case 'brochures':
      return { page: 'brochures', id: seg2 || undefined };
    case 'estate-map':
      return { page: 'estate-map' };
    case 'faq':
      return { page: 'faq' };
    case 'inquiry':
      return { page: 'inquiry' };
    case 'legal':
      return { page: 'legal', topic: seg2 === 'terms' ? 'terms' : 'privacy' };
    default:
      return { page: 'home' };
  }
}
