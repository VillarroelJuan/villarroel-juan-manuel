class ColectivosModelMongo {
  constructor() {
    this.colectivos = []
  }

  getAll = async function () {
    return this.colectivos
  }.bind(this)

  upsertReporte = async function (reporte) {
    const index = this.colectivos.findIndex(function (c) { return c.id === reporte.id })
    if (index >= 0) {
      this.colectivos[index] = reporte
      return reporte
    }
    this.colectivos.push(reporte)
    return reporte
  }.bind(this)
}

export default ColectivosModelMongo

