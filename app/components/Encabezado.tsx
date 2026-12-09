import Link from "next/link";

export default function Encabezado() {
    return (
        <header className="border-b bg-white">
            <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
                <Link href="/" className="text-lg font-bold">
                    RRHH Municipal
                </Link>
                <ul className="flex gap-6">
                    <li>
                        <Link href="/" className="hover:text-blue-600">
                            Inicio
                        </Link>
                    </li>
                    <li>
                        <Link href="/funcionarios" className="hover:text-blue-600">
                            Funcionarios
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}