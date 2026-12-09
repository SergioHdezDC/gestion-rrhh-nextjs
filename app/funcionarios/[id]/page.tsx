import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerFuncionario, obtenerFuncionarios } from "@/app/lib/funcionarios";

// le dice a nextjs qué perfiles existen, para generarlos por adelantado.
export async function  generateStaticParams() {
    return obtenerFuncionarios().map((f) => ({id: f.id}))
}

// convierte "2015-03-02" en "2 de marzo de 2015"
function formatearFecha(fecha: string) {
    return new Date(fecha).toLocaleDateString("es-CL", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    })
}

export default async function PerfilPage({ params }: PageProps<"/funcionarios/[id]">) {
    const { id } = await params
    const funcionario = obtenerFuncionario(id)

    if (!funcionario) {
        notFound()
    }

    return (
        <main className="mx-auto max-w-3xl p-8">
            <Link href="/funcionarios" className="text-blue-600 hover:underline">
                Volver al listado
            </Link>

            <section className="mt-6 rounded-xl border p-6">
                <div>
                    <Image
                        src={funcionario.foto}
                        alt={`Foto de ${funcionario.nombres} ${funcionario.primerApellido}`}
                        width={120}
                        height={120}
                        className="rounded-full object-cover"
                        loading="eager"
                    />
                    <div>
                        <h1 className="text-2xl font-bold">
                            {funcionario.nombres} {funcionario.primerApellido} {funcionario.segundoApellido}
                        </h1>
                        <p>{funcionario.cargo}</p>
                    </div>
                </div>
                <dl>
                    <Dato etiqueta="RUT" valor={funcionario.rut} />
                    <Dato etiqueta="Departamento" valor={funcionario.departamento} />
                    <Dato etiqueta="Correo" valor={funcionario.email} />
                    <Dato etiqueta="Teléfono" valor={funcionario.telefono} />
                    <Dato etiqueta="Fecha de ingreso" valor={formatearFecha(funcionario.fechaIngreso)} />
                </dl>
            </section>
        </main>
    )
}


// Un componente pequeño y reutilizable para cada dato del perfil
function Dato({ etiqueta, valor }: {etiqueta: string; valor:string }) {
    return (
        <div>
            <dt className="text-sm text-gray-500">{etiqueta}</dt>
            <dt className="font-medium">{valor}</dt>
        </div>
    )
}