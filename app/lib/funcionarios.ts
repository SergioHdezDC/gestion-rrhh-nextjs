export type Funcionario = {
    id: string
    nombres: string
    primerApellido: string
    segundoApellido: string
    rut: string
    cargo: string
    departamento: string
    email: string
    telefono: string
    fechaIngreso: string
    foto: string
}

const funcionarios: Funcionario[] = [
    {
    id: "1",
    nombres: "María José",
    primerApellido: "González",
    segundoApellido: "Muñoz",
    rut: "12.345.678-5",
    cargo: "Jefa de Recursos Humanos",
    departamento: "Recursos Humanos",
    email: "mgonzalez@muni-ejemplo.cl",
    telefono: "+56 9 1234 5678",
    fechaIngreso: "2015-03-02",
    foto: "https://i.pravatar.cc/300?img=47",
  },
  {
    id: "2",
    nombres: "Juan Pablo",
    primerApellido: "Rojas",
    segundoApellido: "Soto",
    rut: "15.678.432-K",
    cargo: "Analista de Remuneraciones",
    departamento: "Finanzas",
    email: "jrojas@muni-ejemplo.cl",
    telefono: "+56 9 2345 6789",
    fechaIngreso: "2018-07-16",
    foto: "https://i.pravatar.cc/300?img=12",
  },
  {
    id: "3",
    nombres: "Camila Andrea",
    primerApellido: "Pérez",
    segundoApellido: "Contreras",
    rut: "18.234.567-9",
    cargo: "Asistente Social",
    departamento: "DIDECO",
    email: "cperez@muni-ejemplo.cl",
    telefono: "+56 9 3456 7890",
    fechaIngreso: "2020-01-06",
    foto: "https://i.pravatar.cc/300?img=45",
  },
  {
    id: "4",
    nombres: "Luis Alberto",
    primerApellido: "Fuentes",
    segundoApellido: "Vergara",
    rut: "9.876.543-3",
    cargo: "Inspector Municipal",
    departamento: "Obras",
    email: "lfuentes@muni-ejemplo.cl",
    telefono: "+56 9 4567 8901",
    fechaIngreso: "2009-05-11",
    foto: "https://i.pravatar.cc/300?img=59",
  },
  {
    id: "5",
    nombres: "Francisca",
    primerApellido: "Díaz",
    segundoApellido: "Araya",
    rut: "16.543.210-K",
    cargo: "Abogada",
    departamento: "Asesoría Jurídica",
    email: "fdiaz@muni-ejemplo.cl",
    telefono: "+56 9 5678 9012",
    fechaIngreso: "2017-09-04",
    foto: "https://i.pravatar.cc/300?img=32",
  },
  {
    id: "6",
    nombres: "Matías Ignacio",
    primerApellido: "Silva",
    segundoApellido: "Reyes",
    rut: "20.123.456-5",
    cargo: "Técnico en Informática",
    departamento: "Informática",
    email: "msilva@muni-ejemplo.cl",
    telefono: "+56 9 6789 0123",
    fechaIngreso: "2023-02-13",
    foto: "https://i.pravatar.cc/300?img=14",
  },
]

export function obtenerFuncionarios(): Funcionario[] {
    return funcionarios
}

export function obtenerFuncionario(id: string): Funcionario | undefined {
    return funcionarios.find((f) => f.id === id)
}