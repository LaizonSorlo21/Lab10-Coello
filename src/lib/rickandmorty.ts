import { cache } from "react";
import {
  Character,
  CharacterListResponse,
} from "@/types/rickandmorty";

export const RICK_AND_MORTY_API = "https://rickandmortyapi.com/api";
export const ISR_REVALIDATE_SECONDS = 864000; // 10 días

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(
  url: string,
  options?: RequestInit,
  retries = 6
): Promise<Response> {
  for (let attempt = 0; attempt < retries; attempt++) {
    const res = await fetch(url, options);

    if (res.status === 429) {
      await delay(800 * (attempt + 1));
      continue;
    }

    return res;
  }

  throw new Error(`Demasiadas peticiones a la API: ${url}`);
}

export function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const getAllCharacters = cache(async (): Promise<Character[]> => {
  const characters: Character[] = [];
  let url: string | null = `${RICK_AND_MORTY_API}/character`;

  while (url) {
    const res = await fetchWithRetry(url, {
      cache: "force-cache",
    });

    if (!res.ok) {
      throw new Error("Error al cargar personajes de Rick and Morty");
    }

    const data: CharacterListResponse = await res.json();
    characters.push(...data.results);
    url = data.info.next;

    if (url) {
      await delay(350);
    }
  }

  return characters;
});

export async function getCharacterBySlug(slug: string): Promise<Character> {
  const all = await getAllCharacters();
  const isNumericId = /^\d+$/.test(slug);
  const fromCache = all.find((character) =>
    isNumericId
      ? String(character.id) === slug
      : slugifyName(character.name) === slug
  );

  if (fromCache) {
    return fromCache;
  }

  return fetchCharacterBySlug(slug);
}

export async function fetchCharacterBySlug(slug: string): Promise<Character> {
  const isNumericId = /^\d+$/.test(slug);

  if (isNumericId) {
    const res = await fetchWithRetry(
      `${RICK_AND_MORTY_API}/character/${slug}`,
      { next: { revalidate: ISR_REVALIDATE_SECONDS } }
    );

    if (!res.ok) {
      throw new Error("Personaje no encontrado");
    }

    return res.json();
  }

  const nameQuery = slug.replace(/-/g, " ");
  const res = await fetchWithRetry(
    `${RICK_AND_MORTY_API}/character/?name=${encodeURIComponent(nameQuery)}`,
    { next: { revalidate: ISR_REVALIDATE_SECONDS } }
  );

  if (!res.ok) {
    throw new Error("Personaje no encontrado");
  }

  const data: CharacterListResponse = await res.json();
  const exactMatch =
    data.results.find((character) => slugifyName(character.name) === slug) ??
    data.results[0];

  if (!exactMatch) {
    throw new Error("Personaje no encontrado");
  }

  return exactMatch;
}
