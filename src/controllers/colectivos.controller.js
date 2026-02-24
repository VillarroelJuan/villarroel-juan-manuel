import ColectivosService from "../services/colectivos.service.js"


class ColectivosController {
  constructor() {
    this.service = new ColectivosService()
    this.getAll = this.getAll.bind(this)
    this.getParadas = this.getParadas.bind(this)
    this.postReporte = this.postReporte.bind(this)
  }

  async getAll(req, res) {
    const data = await this.service.getAll()
    res.send(data)
  }

  async getParadas(req, res) {
    const data = await this.service.getParadas()
    res.send(data)
  }

  async postReporte(req, res) {
    const result = await this.service.postReporte(req.body)
    if (!result.guardado) {
      res.status(400).json(result)
      return
    }
    res.status(201).json(result)
  }
}


export default ColectivosController
