import { IoPeople } from "react-icons/io5";
import { getAllCharacters } from "@/lib/rickandmorty";
import CharacterSearch from "./CharacterSearch";

export default async function CharactersPage() {
  const characters = await getAllCharacters();

  return (
    <div className="p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <h1 className="mb-3 flex items-center gap-3 text-4xl font-bold text-white drop-shadow-lg">
            <IoPeople size={42} />
            Personajes de Rick and Morty
          </h1>
          <p className="max-w-3xl text-white/70">
            Lista generada en el servidor con{" "}
            <code className="rounded bg-black/40 px-2 py-1 text-lime-300">
              cache: &quot;force-cache&quot;
            </code>{" "}
            (SSG). La búsqueda inferior usa CSR con{" "}
            <code className="rounded bg-black/40 px-2 py-1 text-lime-300">
              useState
            </code>{" "}
            y{" "}
            <code className="rounded bg-black/40 px-2 py-1 text-lime-300">
              useEffect
            </code>
            .
          </p>
        </header>

        <CharacterSearch initialCharacters={characters} />
      </div>
    </div>
  );
}
