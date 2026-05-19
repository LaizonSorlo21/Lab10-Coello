import Link from "next/link";
import { IoPlanet } from "react-icons/io5";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-slate-950 via-purple-950 to-emerald-950 p-8">
      <p className="mb-12 max-w-2xl text-center text-lg text-white/70">
        Pagina Principal de Rick and Morty
      </p>

      <Link
        href="/characters"
        className="flex items-center gap-3 rounded-2xl bg-lime-400 px-8 py-4 text-lg font-bold text-slate-900 transition hover:bg-lime-300"
      >
        <IoPlanet size={28} />
        Rick and Morty
      </Link>
    </div>
  );
}
