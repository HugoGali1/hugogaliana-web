/* Lectura de la colección de proyectos y reparto de colores de la página. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'proyectos'>;
export type Color = Project['data']['color'];

export const SITE = 'https://hugogaliana.com';

/* Los proyectos en el orden de la colección (RF-44). */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('proyectos');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/* «Siguiente proyecto»: el de después, y el primero tras el último (RF-51). */
export function nextOf(projects: Project[], project: Project): Project {
  const i = projects.findIndex((p) => p.id === project.id);
  return projects[(i + 1) % projects.length];
}

/* Primer color de la lista que no esté en `avoid`. */
const pick = (prefs: Color[], ...avoid: Color[]): Color =>
  prefs.find((c) => !avoid.includes(c)) ?? prefs[0];

/* Campos de color de la página (RF-49): cada franja difiere de la anterior y
   solo usa la paleta. Cabecera en el color del proyecto; después captura,
   ficha, secciones, llamada a la acción y, al final, el color del siguiente. */
export function palette(project: Project, next: Project) {
  const head = project.data.color;
  const shots = pick(['paper', 'bg'], head);
  const facts = pick(['bg', 'paper'], shots);
  let prev: Color = facts;
  const sections = project.data.sections.map((s, i) => {
    const kinds = s.blocks.map((b) => b.type);
    const prefs: Color[] = kinds.includes('stack')
      ? ['ink', 'paper', 'bg']
      : kinds.includes('decisions')
        ? ['accent', 'paper', 'bg']
        : i % 2 === 0 ? ['paper', 'bg'] : ['bg', 'paper'];
    prev = pick(prefs, prev);
    return prev;
  });
  const cta = pick(['accent', 'ink', 'bg', 'paper'], prev, next.data.color);
  return { head, shots, facts, sections, cta, next: next.data.color };
}
