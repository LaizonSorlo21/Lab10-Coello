"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoSearch } from "react-icons/io5";
import { Character, CharacterListResponse } from "@/types/rickandmorty";
import { RICK_AND_MORTY_API } from "@/lib/rickandmorty";

interface CharacterSearchProps {
  initialCharacters: Character[];
}

interface SearchFilters {
  name: string;
  status: string;
  type: string;
  gender: string;
}

const statusOptions = ["", "Alive", "Dead", "unknown"];
const genderOptions = ["", "Female", "Male", "Genderless", "unknown"];

export default function CharacterSearch({
  initialCharacters,
}: CharacterSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    name: "",
    status: "",
    type: "",
    gender: "",
  });
  const [characters, setCharacters] = useState<Character[]>(initialCharacters);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasActiveFilters = Object.values(filters).some((value) => value !== "");

  useEffect(() => {
    if (!hasActiveFilters) {
      setCharacters(initialCharacters);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const searchCharacters = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();

        if (filters.name.trim()) params.set("name", filters.name.trim());
        if (filters.status) params.set("status", filters.status);
        if (filters.type.trim()) params.set("type", filters.type.trim());
        if (filters.gender) params.set("gender", filters.gender);

        const res = await fetch(
          `${RICK_AND_MORTY_API}/character/?${params.toString()}`,
          { signal: controller.signal, cache: "no-store" }
        );

        if (!res.ok) {
          setCharacters([]);
          setError("No se encontraron personajes con esos filtros.");
          return;
        }

        const data: CharacterListResponse = await res.json();
        setCharacters(data.results);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Error al buscar personajes.");
        }
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(searchCharacters, 400);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [filters, hasActiveFilters, initialCharacters]);

  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-lime-400/20 bg-black/30 p-6 backdrop-blur-sm">
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-lime-300">
          <IoSearch size={28} />
          Búsqueda en tiempo real (CSR)
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-2 text-sm text-white/80">
            Nombre
            <input
              type="text"
              value={filters.name}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Ej: Rick"
              className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-white placeholder:text-white/40 focus:border-lime-400 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-white/80">
            Estado
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, status: e.target.value }))
              }
              className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-white focus:border-lime-400 focus:outline-none"
            >
              <option value="">Todos</option>
              {statusOptions
                .filter(Boolean)
                .map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm text-white/80">
            Tipo
            <input
              type="text"
              value={filters.type}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, type: e.target.value }))
              }
              placeholder="Ej: Human, Robot..."
              className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-white placeholder:text-white/40 focus:border-lime-400 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm text-white/80">
            Género
            <select
              value={filters.gender}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, gender: e.target.value }))
              }
              className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-white focus:border-lime-400 focus:outline-none"
            >
              <option value="">Todos</option>
              {genderOptions
                .filter(Boolean)
                .map((gender) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
            </select>
          </label>
        </div>

        {loading && (
          <p className="mt-4 text-sm text-lime-300">Buscando personajes...</p>
        )}
        {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {characters.map((character) => (
          <Link
            key={character.id}
            href={`/characters/${character.id}`}
            className="group transform transition hover:scale-105"
          >
            <article className="overflow-hidden rounded-2xl bg-white/95 shadow-lg transition group-hover:shadow-2xl">
              <div className="relative h-52 w-full bg-slate-100">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                  priority={false}
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-slate-800">
                  {character.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {character.species} · {character.status}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-emerald-600">
                  #{character.id.toString().padStart(3, "0")}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
