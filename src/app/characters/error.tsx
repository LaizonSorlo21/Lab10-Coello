"use client";

import Link from "next/link";
import { IoWarningOutline } from "react-icons/io5";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function CharactersError({ reset }: ErrorProps) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-8 text-white">
      <IoWarningOutline size={80} className="mb-6 text-yellow-400" />
      <h1 className="mb-4 text-4xl font-bold">Ocurrió un error</h1>
      <p className="mb-8 max-w-xl text-center text-white/80">
        Hubo un problema al cargar los personajes.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="rounded-lg bg-lime-400 px-6 py-3 font-bold text-black hover:bg-lime-300"
        >
          Reintentar
        </button>
        <Link
          href="/characters"
          className="rounded-lg bg-white px-6 py-3 font-bold text-black"
        >
          Volver
        </Link>
      </div>
    </div>
  );
}
