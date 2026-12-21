import { tratamientosOcultos } from "./tratamientosOcultos";

const todosLosServicios = [
    {
        id: 1,
        name: "Chequeo prostático",
        sedes: ["jesus-maria", "golf"],
        slug: "chequeo-prostatico",
        image: "/images/tratamientos/chequeo-prostatico.png",
        description: "Evaluación médica de la próstata para prevenir y detectar enfermedades."
    },
    {
        id: 2,
        name: "Cauterización Laser CO2",
        sedes: ["sur","jesus-maria", "golf"],
        slug: "cauterizacion-laser-vph",
        image: "/images/tratamientos/cauterizacion-c02.png",
        description: "Tratamiento con láser que elimina lesiones o verrugas mediante calor controlado."
    },
    {
        id: 3,
        name: "Ondas de choque: Disfunción",
        sedes: ["jesus-maria", "golf"],
        slug: "ondas-de-choque-disfuncion",
        image: "/images/tratamientos/ondas-de-choque.png",
        description: "Terapia que usa ondas acústicas para mejorar la circulación y tratar la disfunción eréctil."
    },
    {
        id: 4,
        name: "Ondas de choque: Prostatitis",
        sedes: ["jesus-maria", "golf"],
        slug: "ondas-de-choque-prostatitis",
        image: "/images/tratamientos/ondas-de-choque-prostatitis.png",
        description: "Terapia que usa ondas acústicas para mejorar la circulación y tratar la prostatitis."
    },
    {
        id: 5,
        name: "Vacuna Gardasil",
        sedes: ["sur","jesus-maria", "golf"],
        slug: "vacuna-vph",
        image: "/images/tratamientos/vacuna-gardasil.png",
        description: "Vacuna que protege contra el virus del papiloma humano (VPH)."
    },
    {
        id: 6,
        name: "Circuncisión",
        slug: "circuncision",
        sedes: ["jesus-maria", "golf"],
        image: "/images/tratamientos/circunsicion.png",
        description: "Cirugía para retirar el prepucio del pene, mejora higiene y previene infecciones."
    },

    {
        id: 7,
        name: "Ec. Ecodoppler de Pene",
        sedes: ["jesus-maria", "golf"],
        slug: "ecodoppler-pene",
        image: "/images/tratamientos/ecodoppler-de-pene.png",
        description: "Ecografía con doppler que analiza el flujo sanguíneo del pene."
    },
    {
        id: 8,
        name: "Rezum",
        sedes: ["sur", "jesus-maria", "golf"],
        slug: "rezum",
        image: "/images/tratamientos/rezum.png",
        description: "Terapia mínimamente invasiva con vapor de agua para reducir la próstata agrandada."
    },
    {
        id: 9,
        name: "Ecografía prostática",
        sedes: ["jesus-maria", "golf"],
        slug: "ecografia-prostatica",
        image: "/images/tratamientos/ecografia-prostatica.png",
        description: "Ecografía que examina la próstata y estructuras cercanas."
    },
    {
        id: 10,
        name: "Ecografía Vesicoprostática",
        sedes: ["jesus-maria", "golf"],
        slug: "ecografia-vesicoprostatica",
        image: "/images/tratamientos/ecografia-vesicoprostatica.png",
        description: "Estudio por ultrasonido de vejiga y próstata en conjunto."
    },
    {
        id: 11,
        name: "Emsella",
        sedes: ["jesus-maria", "golf"],
        slug: "emsella",
        image: "/images/tratamientos/emsella.png",
        description: "Terapia no invasiva con energía electromagnética para fortalecer el suelo pélvico."
    },
    {
        id: 12,
        name: "Exilis",
        sedes: ["jesus-maria", "golf"],
        slug: "exilis",
        image: "/images/tratamientos/exilis.png",
        description: "Tratamiento estético con radiofrecuencia para tonificar y reducir grasa localizada."
    },
    {
        id: 13,
        name: "Vacuna Gardasil",
        sedes: ["sur","jesus-maria", "golf"],
        slug: "vacuna-vph",
        image: "/images/tratamientos/vacuna-gardasil.png",
        description: "Vacuna que protege contra el virus del papiloma humano (VPH)."
    },
    {
        id: 14,
        name: "Masaje prostático",
        sedes: ["jesus-maria", "golf"],
        slug: "masaje-prostatico",
        image: "/images/tratamientos/masaje-prostatico.png",
        description: "Estimulación de la próstata para aliviar molestias y obtener secreciones para análisis."
    },

    {
        id: 15,
        name: "Penescopia",
        sedes: ["sur", "jesus-maria", "golf"],
        slug: "penescopia",
        image: "/images/tratamientos/penescopia.png",
        description: "Prueba diagnóstica con lupa especial para detectar lesiones del pene, como VPH."
    },
    {
        id: 16,
        name: "PSA total",
        sedes: ["jesus-maria", "golf"],
        slug: "psa-total",
        image: "/images/tratamientos/psa-total.png",
        description: "Análisis de sangre para medir el antígeno prostático y detectar problemas en la próstata."
    },
    {
        id: 17,
        name: "Test genético",
        sedes: ["sur", "jesus-maria", "golf"],
        slug: "test-genetico",
        image: "/images/tratamientos/test-genetico.png",
        description: "Examen de ADN para identificar predisposición a enfermedades o infecciones."
    },

]

export const servicesItems = todosLosServicios.filter(
    (item) => !tratamientosOcultos.includes(item.slug)
);
