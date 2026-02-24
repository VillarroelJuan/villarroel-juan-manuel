class ColectivosModelMemory {
  constructor() {
    this.colectivos = []
  }
  
  getAll = async function () {
    return this.colectivos
  }.bind(this)

  upsertReporte = async function (reporte) {
    const index = this.colectivos.findIndex(function (c) { return c.id === reporte.id })
    if (index >= 0) {
      this.colectivos[index].latitud = reporte.latitud
      this.colectivos[index].longitud = reporte.longitud
      this.colectivos[index].velocidad = reporte.velocidad
      this.colectivos[index].updatedAt = reporte.updatedAt
      return this.colectivos[index]
    }
    this.colectivos.push(reporte)
    return reporte
  }.bind(this)
}

export default ColectivosModelMemory
