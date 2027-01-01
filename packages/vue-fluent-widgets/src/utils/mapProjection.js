const radians = Math.PI / 180
const maxLatitude = Math.atan(Math.sinh(Math.PI)) / radians
const clamp = (x, limit) => Math.min(limit, Math.max(-limit, x))
const wrap = (x, period) => x - Math.floor(x / period + 0.5) * period

export function validPosition(value) {
  return Array.isArray(value) && Number.isFinite(value[0]) && Number.isFinite(value[1])
}

export function normalizePosition([lng, lat]) {
  return [wrap(lng, 360), clamp(lat, maxLatitude)]
}

// Web Mercator, in fractions of the world measured from the equator and prime meridian.
export function project(position) {
  const [lng, lat] = normalizePosition(position)
  return [lng / 360, -Math.asinh(Math.tan(lat * radians)) / (2 * Math.PI)]
}

export function unproject([x, y]) {
  const lat = y === 0 ? 0 : -Math.atan(Math.sinh(clamp(y, 0.5) * 2 * Math.PI)) / radians
  return [wrap(x, 1) * 360, lat]
}

export function relativeX(x, origin) {
  return wrap(x - origin, 1)
}

// Keep successive vertices in the nearest copy of the world at the antimeridian.
function ring(positions, origin = 0) {
  let x = origin
  return positions.filter(validPosition).map(position => {
    const [lng, y] = project(position)
    x += relativeX(lng, x)
    return [x, y]
  })
}

function pathShape(properties, rings, closed) {
  let west = Infinity, east = -Infinity
  for (const [x] of rings[0]) {
    west = Math.min(west, x)
    east = Math.max(east, x)
  }
  return { properties, rings, closed, west, east }
}

export function mapShapes(data, properties = {}) {
  if (!data) return []
  const { type, coordinates } = data
  if (type === 'Feature') return mapShapes(data.geometry, data.properties || {})
  if (type === 'FeatureCollection') return (data.features || []).flatMap(item => mapShapes(item))
  if (type === 'GeometryCollection') return (data.geometries || []).flatMap(item => mapShapes(item, properties))
  if (!Array.isArray(coordinates)) return []
  if (type?.startsWith('Multi')) {
    return coordinates.flatMap(part => mapShapes({ type: type.slice(5), coordinates: part }, properties))
  }
  if (type === 'Point' && validPosition(coordinates)) return [{ properties, point: project(coordinates) }]
  if (type === 'LineString') {
    const line = ring(coordinates)
    return line.length > 1 ? [pathShape(properties, [line], false)] : []
  }
  if (type === 'Polygon' && Array.isArray(coordinates[0])) {
    const outer = ring(coordinates[0])
    if (outer.length < 3) return []
    const holes = coordinates.slice(1).filter(Array.isArray).map(hole => ring(hole, outer[0][0]))
    return [pathShape(properties, [outer, ...holes.filter(hole => hole.length > 2)], true)]
  }
  return []
}

export function shapePath(shape, [cx, cy], scale, { width, height }) {
  // A path can cross the world seam even if its first vertex is offscreen.
  // Draw every copy intersecting the same longitude window as the pins.
  const half = Math.min(0.5, width / (2 * scale))
  const first = Math.ceil(cx - half - shape.east)
  const last = Math.floor(cx + half - shape.west)
  let path = ''
  for (let copy = first; copy <= last; copy++) {
    for (const points of shape.rings) {
      const xy = points.map(([x, y]) =>
        (width / 2 + (x + copy - cx) * scale) + ',' + (height / 2 + (y - cy) * scale))
      path += 'M' + xy.join('L') + (shape.closed ? 'Z' : '')
    }
  }
  return path
}
