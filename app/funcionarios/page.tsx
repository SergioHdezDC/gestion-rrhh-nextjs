import type { Metadata } from 'next';
import Link from "next/link"
import Image from "next/image"
import { obtenerFuncionarios } from "@/app/lib/funcionarios"

export default function FuncionariosPage() {
  const funcionarios = obtenerFuncionarios()

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-2xl font-bold">Funcionarios</h1>

      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">Foto</th>
            <th className="py-2">Nombres</th>
            <th className="py-2">Apellidos</th>
            <th className="py-2">RUT</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {funcionarios.map((f) => (
            <tr key={f.id} className="border-b">
                <td className="py-2">
                    <Image
                    src={f.foto}
                    alt={`Foto de ${f.nombres} ${f.primerApellido}`}
                    width={40}
                    height={40}
                    className="rounded-full object-cover"
                    />  
                </td>
                <td className="py-2">{f.nombres}</td>
                <td className="py-2">
                    {f.primerApellido} {f.segundoApellido}
                </td>
                <td className="py-2">{f.rut}</td>
                <td className="py-2">
                    <Link href={`/funcionarios/${f.id}`} className="text-blue-600 hover:underline">
                    Ver perfil
                    </Link>
                </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

export const metadata: Metadata = {
    title: "Funcionarios"
};