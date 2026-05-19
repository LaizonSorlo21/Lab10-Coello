import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllCharacters,
  getCharacterBySlug,
  slugifyName,
  ISR_REVALIDATE_SECONDS,
} from "@/lib/rickandmorty";
import { Character } from "@/types/rickandmorty";

interface CharacterPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const revalidate = 864000;

export async function generateStaticParams() {
  const characters = await getAllCharacters();

  return characters.flatMap((character) => [
    { slug: String(character.id) },
    { slug: slugifyName(character.name) },
  ]);
}

export async function generateMetadata({
  params,
}: CharacterPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const character = await getCharacterBySlug(slug);
    return {
      title: `${character.name} - Rick and Morty`,
      description: `Detalle de ${character.name}`,
    };
  } catch {
    return {
      title: "Personaje no encontrado",
    };
  }
}

const statusColors: Record<string, string> = {
  Alive: "bg-emerald-500",
  Dead: "bg-red-500",
  unknown: "bg-slate-500",
};

function DetailField({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold text-slate-800">{value}</p>
    </div>
  );
}

export default async function CharacterDetailPage({
  params,
}: CharacterPageProps) {
  const { slug } = await params;

  let character: Character;

  try {
    character = await getCharacterBySlug(slug);
  } catch {
    notFound();
  }

  const fields: { label: string; value: string | number }[] = [
    { label: "ID", value: character.id },
    { label: "Nombre", value: character.name },
    { label: "Estado", value: character.status },
    { label: "Especie", value: character.species },
    { label: "Tipo", value: character.type || "N/A" },
    { label: "Género", value: character.gender },
    { label: "Origen", value: character.origin.name },
    { label: "Ubicación actual", value: character.location.name },
    { label: "Episodios", value: character.episode.length },
    { label: "URL API", value: character.url },
    { label: "Creado", value: new Date(character.created).toLocaleString() },
  ];

  return (
    <div className="p-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div
          className={`bg-linear-to-r from-slate-900 ${statusColors[character.status] ?? "bg-slate-600"} p-8`}
        >
          <h1 className="text-center text-5xl font-bold text-white">
            {character.name}
          </h1>
          <p className="mt-2 text-center text-xl text-white/90">
            #{character.id.toString().padStart(3, "0")} · ISR (
            {ISR_REVALIDATE_SECONDS / 86400} días)
          </p>
        </div>

        <div className="grid gap-8 p-8 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <Image
              src={character.image}
              alt={character.name}
              width={320}
              height={320}
              className="rounded-2xl object-cover shadow-lg"
              priority
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <DetailField
                key={field.label}
                label={field.label}
                value={field.value}
              />
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-slate-800">
            Episodios ({character.episode.length})
          </h3>
          <ul className="max-h-48 space-y-2 overflow-y-auto text-sm text-slate-600">
            {character.episode.map((episodeUrl) => (
              <li
                key={episodeUrl}
                className="rounded-lg bg-white px-3 py-2 shadow-sm"
              >
                {episodeUrl}
              </li>
            ))}
          </ul>

          <Link
            href="/characters"
            className="mt-8 inline-block rounded-lg bg-slate-900 px-6 py-3 font-bold text-white transition hover:bg-emerald-800"
          >
            ← Volver a la lista
          </Link>
        </div>
      </div>
    </div>
  );
}
