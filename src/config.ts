/**
 * Información personal del sitio.
 * Edita solo este archivo para cambiar nombre, textos, enlaces, foto y trayectoria.
 */

import ocaExcludedPrs from './data/oca-excludes.json';

/** PRs de OCA que no se listan en el sitio, aunque syci las hubiera abierto. */
export { ocaExcludedPrs };

export type Specialty = {
  id: 'sii' | 'verifactu' | 'igic' | 'modelos' | 'odoo';
  title: string;
  text: string;
};

export type Fact = {
  label: string;
  value: string;
};

export type Skill = {
  title: string;
  text: string;
};

export type Job = {
  period: string;
  title: string;
  org: string;
  detail?: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  role: string;
  subtitle: string;
  location: string;
  description: string;
  siteUrl: string;
  github: {
    handle: string;
    url: string;
  };
  /** Resumen opcional encima de la biografía. Vacío si no hace falta. */
  aboutLead: string;
  intro: string;
  about: string[];
  photoSrc: string;
  photoAlt: string;
  email: string;
  linkedin: string;
  xHandle: string;
  tags: string[];
  facts: Fact[];
  skills: Skill[];
  technologies: string[];
  experience: Job[];
  specialties: Specialty[];
};

export const site: SiteConfig = {
  name: 'Mario José Montes Penichet',
  shortName: 'Mario Montes',
  role: 'Senior Odoo Developer & ERP Consultant · Project Manager',
  subtitle: 'Localización fiscal española',
  location: 'Las Palmas de Gran Canaria, Canarias',
  description:
    'Senior Odoo Developer y consultor ERP en Las Palmas de Gran Canaria. Implantación de Odoo, gestión de proyectos y localización fiscal española en la OCA.',
  siteUrl: 'https://syci.github.io',
  github: {
    handle: 'syci',
    url: 'https://github.com/syci',
  },
  aboutLead: '',
  intro:
    'Más de 25 años en tecnología: desarrollo e implantación de Odoo ERP y gestión de proyectos. Contribuyo a la OCA en la localización fiscal española.',
  about: [
    'Con más de 25 años de experiencia en tecnología, me especializo en el desarrollo e implantación de Odoo ERP y en la gestión de proyectos tecnológicos para empresas de distintos sectores.',
    'Mi perfil combina lo técnico y lo estratégico: desarrollo en Python, despliegue y automatización de servicios con Docker, administración de servidores Linux y gestión de infraestructuras SaaS. Esto me permite no solo implementar soluciones, sino diseñar sistemas robustos, escalables y automatizados de principio a fin.',
    'A lo largo de mi carrera he liderado implantaciones ERP, migraciones hacia entornos Open Source, proyectos de virtualización de infraestructuras, administración de sistemas e integración entre aplicaciones. Además, he impartido formación en Odoo a empresas.',
    'Apasionado de la tecnología libre y de la consolidación de herramientas Open Source en entornos empresariales Linux.',
  ],
  photoSrc: '/mario.webp',
  photoAlt: 'Mario José Montes Penichet',
  email: 'mario.montes@syci.es',
  linkedin: 'https://www.linkedin.com/in/syci/',
  xHandle: 'MarioMontesSyci',
  tags: ['SII', 'Veri*Factu', 'IGIC', 'Modelo 190', 'Odoo 16–18'],
  skills: [
    {
      title: 'Migraciones de Odoo',
      text: 'He realizado con éxito migraciones de Odoo desde la versión 8.',
    },
    {
      title: 'Formación en Odoo',
      text: 'Imparto formación en Odoo a empresas.',
    },
    {
      title: 'Desarrollo e implantación de Odoo ERP',
      text: 'Me especializo en el desarrollo e implantación de Odoo ERP para empresas de distintos sectores.',
    },
    {
      title: 'Localización fiscal española',
      text: 'Contribuyo a la OCA en la localización fiscal española, ante la AEAT y la Agencia Tributaria Canaria, incluido el SII.',
    },
    {
      title: 'Gestión de proyectos ERP',
      text: 'Gestiono proyectos ERP con Scrum y Kanban.',
    },
    {
      title: 'Desarrollo en Python',
      text: 'Desarrollo en Python los módulos de servidor, los modelos y la lógica de las soluciones.',
    },
    {
      title: 'Despliegue y automatización',
      text: 'Despliego y automatizo servicios con Docker.',
    },
    {
      title: 'Linux e infraestructuras SaaS',
      text: 'Administro servidores Linux e infraestructuras SaaS.',
    },
    {
      title: 'Integración entre aplicaciones',
      text: 'He liderado la integración entre aplicaciones.',
    },
    {
      title: 'Migraciones a Open Source',
      text: 'He liderado migraciones hacia entornos Open Source.',
    },
  ],
  technologies: [
    'Odoo',
    'Python',
    'XML',
    'PostgreSQL',
    'Docker',
    'Linux',
    'SQL',
    'Git',
    'GitHub Actions',
  ],
  experience: [
    {
      period: '2025–hoy',
      title: 'Project Manager & Odoo Development Consultant',
      org: 'Binhex (Binhex Cloud | ERP Online Odoo) · Las Palmas',
    },
    {
      period: '2022–2025',
      title: 'Consultor Odoo – Delegado Canarias',
      org: 'Comunitea',
    },
    {
      period: '2010–2025',
      title: 'Consultor IT freelance / Odoo Developer & Consultant',
      org: 'Clientes como TIRMA SA, Club Baloncesto Gran Canaria y ALFA 90',
    },
    {
      period: '2017–2018',
      title: 'Sys Admin',
      org: 'edataconsulting',
    },
    {
      period: '2015–2017',
      title: 'IT Manager',
      org: 'Fundación Canaria Yrichen',
      detail: 'Renovación IT hacia Open Source.',
    },
    {
      period: '2001–2010',
      title: 'Consultor y desarrollador',
      org: 'Qwerty Sistemas S.A.L.',
      detail: '.NET C#, Java, Oracle, SQL Server y VMware.',
    },
    {
      period: '1993–2001',
      title: 'Jefe de servicio y cadena de montaje',
      org: 'Megastore Computer Canarias',
    },
  ],
  facts: [
    { label: 'Lugar', value: 'Las Palmas de Gran Canaria' },
    { label: 'Oficio', value: 'Odoo ERP · Project Manager' },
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
