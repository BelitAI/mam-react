import { Obra } from "../clases/Obra.js";
const API_URL = import.meta.env.VITE_ARTBLOCKS_API_URL;
export async function obtenerObras(limit = 12, offset = 0, artista = "", coleccion = "") {
    const filtroArtista = JSON.stringify("%" + artista + "%");
    const filtroColeccion = JSON.stringify("%" + coleccion + "%");
    const consulta = `{ 
        tokens_metadata(
            where: {
                chain_id: {_eq: 1}
                project: {
    is_artblocks: {_eq: true}
    artist_name: {_ilike: ${filtroArtista}}
    name: {_ilike: ${filtroColeccion}}
}
                media_url: {_is_null: false}
                live_view_url: {_is_null: false}
            }
            limit: ${limit}
            offset: ${offset}
            order_by: [{invocation: asc}, {id: asc}]
        ) {
            id
            media_url
            live_view_url
            invocation
            project {
                name
                artist_name
            }
        }

        tokens_metadata_aggregate(
            where: {
                chain_id: {_eq: 1}
                project: {
    is_artblocks: {_eq: true}
    artist_name: {_ilike: ${filtroArtista}}
    name: {_ilike: ${filtroColeccion}}
}
                media_url: {_is_null: false}
                live_view_url: {_is_null: false}
            }
                ) @include(if: ${offset === 0}) {
            aggregate {
                count
            }
        }
    }`;

    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ query: consulta })
    });

    if (!respuesta.ok) {
        throw new Error("No se pudieron obtener las obras");
    }

    const resultado = await respuesta.json();

    if (resultado.errors) {
        throw new Error(resultado.errors[0].message);
    }

    const obras = resultado.data.tokens_metadata.map(function (dato) {
        return new Obra({
            id: dato.id,
            name: `${dato.project.name} #${dato.invocation}`,
            artist: dato.project.artist_name,
            image: dato.media_url,
            animation_url: dato.live_view_url
        });
    });

    return {
        obras: obras,
        total: offset === 0
            ? resultado.data.tokens_metadata_aggregate.aggregate.count
            : null
    };
}

// Sugiere artistas u obras que empiezan por el texto escrito.
export async function obtenerSugerencias(texto, tipo, artista = "") {
    if (!texto.trim()) return [];

    const campo = tipo === "artista" ? "artist_name" : "name";
    const prefijo = JSON.stringify(`${texto.trim()}%`);
    const condicionArtista = tipo === "obra" && artista.trim()
        ? `artist_name: {_ilike: ${JSON.stringify(`%${artista.trim()}%`)}}`
        : "";

    const consulta = `{
        projects_metadata(
            where: {
                chain_id: {_eq: 1}
                is_artblocks: {_eq: true}
                ${campo}: {_ilike: ${prefijo}}
                ${condicionArtista}
            }
            distinct_on: [${campo}]
            order_by: [{${campo}: asc}]
            limit: 8
        ) {
            ${campo}
        }
    }`;

    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: consulta })
    });

    if (!respuesta.ok) throw new Error("No se pudieron cargar las sugerencias");

    const resultado = await respuesta.json();
    if (resultado.errors) throw new Error(resultado.errors[0].message);

    return resultado.data.projects_metadata.map(proyecto => proyecto[campo]);
}