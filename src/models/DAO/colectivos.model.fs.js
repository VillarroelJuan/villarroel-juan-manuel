import fs from "fs"

class ColectivosModelFS {
  constructor() {
    this.path = "colectivos.json"
    if (!fs.existsSync(this.path)) fs.writeFileSync(this.path, JSON.stringify([]))
  }

  getAll = async function () {
    const txt = fs.readFileSync(this.path, "utf-8")
    return JSON.parse(txt)
  }.bind(this)

  upsertReporte = async function (reporte) {
    const data = await this.getAll()
    const index = data.findIndex(function (c) { return c.id === reporte.id })
    if (index >= 0) {
      data[index] = reporte
    } else {
      data.push(reporte)
    }
    fs.writeFileSync(this.path, JSON.stringify(data, null, 2))
    return reporte
  }.bind(this)
}

export default ColectivosModelFS
