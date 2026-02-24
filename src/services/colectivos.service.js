import validation from "../utils/validation.js"
import Factory from "../models/Factory.js"
import paradasData from "../data/paradas.data.js"
import distancia from "../utils/distanciaGPS.js"

class ColectivosService {
  constructor() {
    this.model = Factory.get(process.env.PERSISTENCE)
  }

  getAll = async function () {
    const data = await this.model.getAll()
    return data
  }.bind(this)

  getParadas = async function () {
    return paradasData.paradas
  }.bind(this)

  postReporte = async function (body) {
    const valid = validation.schema.validate(body)
    if (valid.error) return { guardado: false }

    const reporte = {
      id: body.id,
      latitud: body.latitud,
      longitud: body.longitud,
      velocidad: body.velocidad,
      updatedAt: new Date().toISOString()
    }

    const guardado = await this.model.upsertReporte(reporte)

    const paradas = paradasData.paradas
    let mejor = null

    for (let i = 0; i < paradas.length; i++) {
      const p = paradas[i]
      const d = distancia.distanciaGPS(reporte.latitud, reporte.longitud, p.latitud, p.longitud)
      if (mejor === null || d < mejor.distancia) {
        mejor = {
          idParada: p.idParada,
          nombre: p.nombre,
          distancia: d
        }
      }
    }
    
    let alerta = null
    if (mejor !== null && mejor.distancia < 80) {
      alerta = {
        idParada: mejor.idParada,
        nombre: mejor.nombre,
        distancia: Math.round(mejor.distancia)
      }
    }

    return { guardado: true, alerta: alerta }
  }.bind(this)
}

export default ColectivosService

