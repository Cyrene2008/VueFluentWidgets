const maps = new Map()

function length(value, axis) {
  return (parseFloat(value) || 0) * (value.endsWith('%') ? axis / 100 : 1)
}

// CSS computes horizontal and vertical percentage radii against different axes,
// then shrinks all corners together if any adjacent pair would overlap.
function radii(width, height, corners, ratio) {
  const pairs = corners.map(value => {
    const [x, y = x] = value.split(' ')
    return [length(x, width), length(y, height)]
  })
  const [tl, tr, br, bl] = pairs
  const scale = ratio * Math.min(1, width / (tl[0] + tr[0]), width / (bl[0] + br[0]),
    height / (tl[1] + bl[1]), height / (tr[1] + br[1]))
  return pairs.map(([x, y]) => ({ x: x * scale, y: y * scale }))
}

// R/G encode inward normals for feDisplacementMap. Keep the center neutral.
export function paintGlassMap(pixels, w, h, corners, ratio = 1) {
  const [tl, tr, br, bl] = radii(w / ratio, h / ratio, corners, ratio)
  const rim = Math.max(1, Math.min(30 * ratio, w / 4, h / 4))

  for (let y = 0; y < h; y++) {
    const top = y + 0.5
    const bottom = h - top
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      pixels[i] = pixels[i + 1] = 128
      pixels[i + 2] = 0
      pixels[i + 3] = 255
      const left = x + 0.5
      const right = w - left
      const corner = left < tl.x && top < tl.y ? tl
        : right < tr.x && top < tr.y ? tr
        : right < br.x && bottom < br.y ? br
        : left < bl.x && bottom < bl.y ? bl : null
      let depth = Math.min(left, right, top, bottom)
      let ux = depth === left ? 1 : depth === right ? -1 : 0
      let uy = ux ? 0 : depth === top ? 1 : -1
      if (corner) {
        const { x: rx, y: ry } = corner
        const dx = corner === tl || corner === bl ? 1 - left / rx : right / rx - 1
        const dy = corner === tl || corner === tr ? 1 - top / ry : bottom / ry - 1
        const distance = Math.sqrt(dx * dx + dy * dy)
        // Use the ellipse gradient for direction and convert depth back to pixels.
        const normal = Math.hypot(dx / rx, dy / ry)
        depth = (1 - distance) * distance / normal
        ux = dx / rx / normal
        uy = dy / ry / normal
      }
      if (depth >= rim || depth < 0) continue
      // The slope falls smoothly to zero where the bevel meets the flat face.
      const amount = 127 * (1 - depth / rim) ** 2
      pixels[i] = 127.5 + ux * amount
      pixels[i + 1] = 127.5 + uy * amount
    }
  }
}

export function glassMap(width, height, corners) {
  const ratio = Math.min(1, 640 / Math.max(width, height))
  const w = Math.max(1, Math.round(width * ratio))
  const h = Math.max(1, Math.round(height * ratio))
  const key = [w, h, ratio, ...corners].join(':')
  if (maps.has(key)) return maps.get(key)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  // This canvas is only used to encode CPU pixels, never drawn to the screen.
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return ''
  const image = ctx.createImageData(w, h)
  paintGlassMap(image.data, w, h, corners, ratio)
  ctx.putImageData(image, 0, 0)
  const url = canvas.toDataURL()
  // Reuse identical cards without retaining every intermediate resize forever.
  if (maps.size >= 12) maps.delete(maps.keys().next().value)
  maps.set(key, url)
  return url
}
