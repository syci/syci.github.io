/**
 * Información personal del sitio.
 * Edita solo este archivo para cambiar nombre, textos, enlaces y foto.
 * Los textos que empiezan por "TODO" se muestran como pendientes.
 * Los campos vacíos (foto, correo, LinkedIn, X) también se muestran como pendientes.
 */

export type Specialty = {
  id: 'sii' | 'verifactu' | 'igic' | 'modelos' | 'odoo';
  title: string;
  text: string;
};

export type Fact = {
  label: string;
  value: string;
};

export type Tool = {
  name: string;
  note: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  role: string;
  location: string;
  description: string;
  siteUrl: string;
  github: {
    handle: string;
    url: string;
  };
  /** Resumen visible en Sobre mí. Redactado solo con datos conocidos; puedes reescribirlo. */
  aboutLead: string;
  /** TODO: sustituye cada párrafo. Si quitas el prefijo TODO, se muestra como texto normal. */
  intro: string;
  /** TODO: biografía. Añade más cadenas para más párrafos. */
  about: string[];
  /** TODO: archivo en public/, por ejemplo "/mario.jpg". Vacío = marcador. */
  photoSrc: string;
  /** TODO: descripción de la foto para lectores de pantalla. */
  photoAlt: string;
  /** TODO: correo. Vacío = marcador. */
  email: string;
  /** TODO: URL completa de LinkedIn. Vacío = marcador. */
  linkedin: string;
  /** TODO: usuario de X, sin @. La cuenta existe; falta el usuario. Vacío = marcador. */
  xHandle: string;
  tags: string[];
  facts: Fact[];
  /** Herramientas del día a día con Odoo. Se pueden reescribir. */
  stack: Tool[];
  specialties: Specialty[];
};

export const site: SiteConfig = {
  name: 'Mario José Montes Penichet',
  shortName: 'Mario Montes',
  role: 'Desarrollador Odoo · Localización fiscal española',
  location: 'Canarias, España',
  description:
    'Desarrollador Odoo en Canarias, especializado en localización fiscal española: SII, Veri*Factu, IGIC y modelos de la AEAT. Contribuciones a la OCA.',
  siteUrl: 'https://syci.github.io',
  github: {
    handle: 'syci',
    url: 'https://github.com/syci',
  },
  aboutLead:
    'Desarrollador Odoo afincado en Canarias. Colabora con la Odoo Community Association (OCA) en la localización fiscal española: AEAT, Agencia Tributaria Canaria, SII, IGIC, Veri*Factu y modelos como el 190.',
  intro: 'TODO: presentación breve (dos o tres frases sobre ti y tu trabajo).',
  about: ['TODO: biografía (recorrido, relación con Odoo y con la localización fiscal).'],
  photoSrc: '',
  photoAlt: 'TODO: texto alternativo de la fotografía.',
  email: '',
  linkedin: '',
  xHandle: '',
  tags: ['SII', 'Veri*Factu', 'IGIC', 'Modelo 190', 'Odoo 16–18'],
  stack: [
    {
      name: 'Odoo',
      note: 'ERP donde vive la localización fiscal española, en las versiones 16, 17 y 18.',
    },
    {
      name: 'Python',
      note: 'Lenguaje de los módulos de servidor: modelos, lógica y respuestas de Hacienda.',
    },
    {
      name: 'XML',
      note: 'Vistas, informes y datos con los que se define cada módulo.',
    },
    {
      name: 'PostgreSQL',
      note: 'Base de datos de las instancias Odoo.',
    },
  ],
  facts: [
    { label: 'Lugar', value: 'Canarias, España' },
    { label: 'Oficio', value: 'Desarrollador Odoo' },
    { label: 'Comunidad', value: 'OCA · github.com/syci' },
    { label: 'Ámbito', value: 'Localización fiscal española' },
  ],
  specialties: [
    {
      id: 'sii',
      title: 'SII',
      text: 'Suministro Inmediato de Información: envío de facturas a la AEAT desde Odoo y lectura de la respuesta de Hacienda.',
    },
    {
      id: 'verifactu',
      title: 'Veri*Factu',
      text: 'Facturación verificable: identificador del programa (Id. SIF) y comunicación con la Agencia Tributaria.',
    },
    {
      id: 'igic',
      title: 'IGIC y Canarias',
      text: 'Impuesto General Indirecto Canario y criterios de la Agencia Tributaria Canaria, incluida la exención del arrendamiento de vivienda.',
    },
    {
      id: 'modelos',
      title: 'Modelos AEAT',
      text: 'Modelos informativos de la Agencia Tributaria, entre ellos el modelo 190 y sus claves de percepción.',
    },
    {
      id: 'odoo',
      title: 'Odoo 16–18',
      text: 'Localización fiscal española mantenida en las versiones 16, 17 y 18 de Odoo.',
    },
  ],
};

export function isPlaceholder(value: string): boolean {
  return /^\s*TODO\b/i.test(value);
}
