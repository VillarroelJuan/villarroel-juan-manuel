import ColectivosController from "../controllers/colectivos.controller.js"
import express from "express"

class Router {
  constructor() {
    this.controller = new ColectivosController()
    this.router = express.Router()
  }

  start() {
    this.router.post("/colectivos", this.controller.postReporte)
    this.router.get("/colectivos", this.controller.getAll)
    this.router.get("/paradas", this.controller.getParadas)
    return this.router
  }
}

export default Router

