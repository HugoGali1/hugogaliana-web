/* Colección de proyectos (RF-40, RF-41). Una entrada por proyecto en
   src/content/proyectos/<slug>.yaml; añadir una entrada válida crea su página,
   su enlace en el pie, su lugar en «Siguiente proyecto» y su línea en el mapa
   del sitio sin tocar nada más (RF-42). Si falta un campo obligatorio o su
   valor no vale (por ejemplo un color fuera de la paleta), Astro para la
   construcción y el error nombra el proyecto y el campo. */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* Los cuatro nombres de la paleta (RF-43) */
const COLORS = ['bg', 'accent', 'ink', 'paper'] as const;

const text = z.string().min(1, 'no puede estar vacío');
// cardLabel: rótulo distinto en la tarjeta de la portada (si textos.md lo pide).
const link = z.object({ href: text, label: text, cardLabel: text.optional() });
const shot = z.object({
  src: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: text,
});

/* Bloques del cuerpo (RF-48). En los textos: **negrita**, [texto](enlace) y
   `código`. */
const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), paragraphs: z.array(text).min(1) }),
  z.object({
    type: z.literal('stats'),
    items: z.array(z.object({ value: text, label: text, prefix: text.optional() })).min(1),
  }),
  z.object({
    type: z.literal('columns'),
    items: z.array(z.object({
      kicker: text,
      title: text,
      items: z.array(text).optional(),
      text: text.optional(),
    })).min(1),
  }),
  z.object({
    type: z.literal('stack'),
    items: z.array(z.object({ term: text, value: text, detail: text.optional() })).min(1),
  }),
  /* Aviso con botón opcional (RF-35) */
  z.object({ type: z.literal('note'), text, action: link.optional() }),
  /* Lista simple */
  z.object({ type: z.literal('list'), items: z.array(text).min(1) }),
  z.object({
    type: z.literal('decisions'),
    items: z.array(z.object({
      title: text,
      paragraphs: z.array(text).min(1),
      tradeoff: text.optional(),
    })).min(1).max(3, 'como mucho tres decisiones por proyecto'),
  }),
]);

const proyectos = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/proyectos' }),
  schema: z.object({
    name: text,
    /* Nombre corto para el pie, si el nombre es largo (Aperture) */
    shortName: text.optional(),
    /* Orden en la portada, el pie y «Siguiente proyecto» (RF-44) */
    order: z.number().int().positive(),
    /* Etiqueta; solo Brasa y Ascuas dice «Proyecto principal» (RF-45) */
    tag: text,
    /* Dominio que se enseña en el marco de la captura */
    domain: text,
    /* Campo de color del proyecto (RF-43) */
    color: z.enum(COLORS, {
      error: `debe ser uno de los cuatro colores de la paleta: ${COLORS.join(', ')}`,
    }),
    /* Texto y rasgos de la tarjeta de la portada */
    summary: text,
    chips: z.array(text).optional(),
    /* Entradilla de la página */
    lead: text,
    /* Tabla «Qué es / Mi papel / Tecnología / Estado» */
    facts: z.array(z.object({ term: text, value: text })).min(1),
    shots: z.object({ main: shot, mobile: shot.optional() }),
    links: z.object({ live: link, code: link.optional() }),
    seo: z.object({
      title: text,
      description: text,
      ogTitle: text,
      ogDescription: text,
      ogImage: z.url(),
      ogImageAlt: text,
    }),
    /* Datos estructurados (RF-65); el resto del bloque se genera */
    structuredData: z.object({
      type: z.enum(['SoftwareApplication', 'WebSite']),
      url: z.url(),
      description: text,
      inLanguage: z.union([text, z.array(text)]),
      applicationCategory: text.optional(),
      operatingSystem: text.optional(),
      codeRepository: z.url().optional(),
      personProperty: z.enum(['author', 'creator']),
    }),
    sections: z.array(z.object({ title: text, blocks: z.array(block).min(1) })).min(1),
    /* Banda de llamada a la acción del final (RF-50) */
    cta: z.object({ title: text, text, href: text, label: text }),
    /* Última modificación, para el mapa del sitio (RF-67) */
    updated: z.iso.date(),
  }),
});

export const collections = { proyectos };
