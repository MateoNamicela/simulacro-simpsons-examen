const API = 'https://thesimpsonsapi.com/api'
const CDN = 'https://cdn.thesimpsonsapi.com'

async function pedir(url) {
  let respuesta
  try {
    respuesta = await fetch(url)
  } catch {
    throw new Error('No se pudo conectar con la API. Revisa tu conexión.')
  }
  if (!respuesta.ok) {
    throw new Error(
      respuesta.status === 404 ? 'No se encontró lo que buscas (404).' : `Error ${respuesta.status} de la API.`,
    )
  }
  return respuesta.json()
}

export async function listarPersonajes(pagina = 1) {
  const json = await pedir(`${API}/characters?page=${pagina}`)
  return { resultados: json.results, totalPaginas: json.pages, total: json.count }
}

export function obtenerPersonaje(id) {
  return pedir(`${API}/characters/${id}`)
}

export function urlImagen(ruta, tamano = 200) {
  return ruta ? `${CDN}/${tamano}${ruta}` : ''
}