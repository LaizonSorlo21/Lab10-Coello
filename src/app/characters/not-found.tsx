import Link from "next/link";
import { IoSkullOutline } from "react-icons/io5";

export default function CharacterNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-8 text-white">
      <IoSkullOutline size={80} className="mb-6 text-red-400" />
      <h1 className="mb-4 text-6xl font-bold">404</h1>
      <h2 className="mb-4 text-3xl font-semibold">Personaje no encontrado</h2>
      <p className="mb-8 max-w-xl text-center text-white/80">
        El personaje que buscas no existe en este universo (o en la API).
      </p>
      <Link
        href="/characters"
        className="rounded-lg bg-white px-6 py-3 font-bold text-black transition hover:bg-gray-200"
      >
        Volver a la lista
      </Link>
    </div>
  );
}
