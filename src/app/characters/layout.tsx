import { ReactNode } from "react";
import { Metadata } from "next";
import { IoPlanet } from "react-icons/io5";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rick and Morty - Next.js",
  description: "Explora personajes del multiverso",
};

interface CharactersLayoutProps {
  children: ReactNode;
}

export default function CharactersLayout({ children }: CharactersLayoutProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-emerald-950 to-cyan-950">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link
            href="/characters"
            className="flex items-center gap-2 text-2xl font-bold text-white transition hover:text-lime-300"
          >
            <IoPlanet size={30} />
            Rick & Morty Wiki
          </Link>
          <Link
            href="/"
            className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Inicio
          </Link>
        </div>
      </nav>
      {children}
    </div>
  );
}
