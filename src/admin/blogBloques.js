// Modelo de bloques del editor de blog.
// El backend convierte los bloques a HTML; aquí se hace el camino inverso
// para poder editar cualquier post, incluidos los anteriores a este editor.

let contador = 0
const conId = bloque => ({ id: `b${++contador}`, ...bloque })

export function nuevoBloque(tipo) {
  switch (tipo) {
    case 'subtitulo': return conId({ tipo, nivel: 2, texto: '' })
    case 'lista':     return conId({ tipo, ordenada: false, items: [''] })
    case 'imagenes':  return conId({ tipo, posicion: 'completa', imagenes: [] })
    default:          return conId({ tipo: 'parrafo', texto: '' })
  }
}

export function bloqueVacio(b) {
  if (b.tipo === 'lista')    return !b.items.some(i => i.trim())
  if (b.tipo === 'imagenes') return !b.imagenes.length
  return !b.texto.trim()
}

// Quita el id local y los bloques vacíos antes de enviar
export function bloquesParaApi(bloques) {
  return bloques.filter(b => !bloqueVacio(b)).map(({ id, ...b }) => b)
}

const EN_BLOQUE = 'p,div,section,article,h1,h2,h3,h4,h5,h6,ul,ol,figure,blockquote,table,img'

function textoEnLinea(nodo) {
  return [...nodo.childNodes].map(n => {
    if (n.nodeType === Node.TEXT_NODE) return n.textContent.replace(/\s+/g, ' ')
    if (n.nodeType !== Node.ELEMENT_NODE) return ''
    const tag = n.tagName
    if (tag === 'BR') return '\n'
    if (tag === 'SCRIPT' || tag === 'STYLE') return ''
    const interior = textoEnLinea(n)
    if (!interior.trim()) return interior
    if (tag === 'STRONG' || tag === 'B') return `**${interior}**`
    if (tag === 'A' && n.getAttribute('href')) {
      const url = n.getAttribute('href').replace(/\s/g, '%20').replace(/\(/g, '%28').replace(/\)/g, '%29')
      return `[${interior}](${url})`
    }
    return interior
  }).join('')
}

const limpiar = texto => texto.replace(/ *\n */g, '\n').trim()

function leerImagen(img, figure) {
  return {
    url: img.getAttribute('src') || '',
    alt: img.getAttribute('alt') || '',
    pie: figure?.querySelector('figcaption')?.textContent.trim() || '',
  }
}

export function htmlABloques(html) {
  const doc     = new DOMParser().parseFromString(html || '', 'text/html')
  const bloques = []
  const agregar = bloque => { if (!bloqueVacio(bloque)) bloques.push(conId(bloque)) }

  const recorrer = contenedor => {
    let suelto = doc.createElement('p')
    const cerrarSuelto = () => {
      agregar({ tipo: 'parrafo', texto: limpiar(textoEnLinea(suelto)) })
      suelto = doc.createElement('p')
    }

    for (const n of [...contenedor.childNodes]) {
      const esBloque = n.nodeType === Node.ELEMENT_NODE &&
        (n.matches(EN_BLOQUE) || n.querySelector(EN_BLOQUE))
      if (!esBloque) { suelto.appendChild(n.cloneNode(true)); continue }
      cerrarSuelto()

      if (/^H[1-6]$/.test(n.tagName) && !n.querySelector('img')) {
        agregar({
          tipo: 'subtitulo',
          nivel: n.tagName <= 'H2' ? 2 : 3,
          texto: limpiar(textoEnLinea(n)).replace(/\n/g, ' '),
        })
      } else if ((n.tagName === 'UL' || n.tagName === 'OL') && !n.querySelector('img')) {
        agregar({
          tipo: 'lista',
          ordenada: n.tagName === 'OL',
          items: [...n.querySelectorAll('li')].map(li => {
            const copia = li.cloneNode(true)
            copia.querySelectorAll('ul,ol').forEach(sub => sub.remove())
            return limpiar(textoEnLinea(copia))
          }).filter(Boolean),
        })
      } else if (n.tagName === 'IMG') {
        agregar({ tipo: 'imagenes', posicion: 'completa', imagenes: [leerImagen(n)] })
      } else if (n.classList.contains('blog-galeria') || (n.tagName === 'FIGURE' && n.querySelector('img'))) {
        const posicion = ['izquierda', 'derecha'].find(p => n.classList.contains(`blog-img--${p}`))
        agregar({
          tipo: 'imagenes',
          posicion: posicion || 'completa',
          imagenes: [...n.querySelectorAll('img')].map(img => leerImagen(img, img.closest('figure'))),
        })
      } else {
        recorrer(n)
      }
    }
    cerrarSuelto()
  }

  recorrer(doc.body)
  return bloques
}
