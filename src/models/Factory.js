import ColectivosModelMemory from "./DAO/colectivos.model.js"
import ColectivosModelFS from "./DAO/colectivos.model.fs.js"
import ColectivosModelMongo from "./DAO/colectivos.model.mongo.js"

class Factory {
  static get(persistence) {
    switch (persistence) {
      case "fs":
        console.log("Pensistiendo en File System...")
        return new ColectivosModelFS()
      case "memory":
        console.log("Persistiendo en la memoria del servidor...")
        return new ColectivosModelMemory()
      case "mongo":
        console.log("Persistiendo en MongoDB...")
        return new ColectivosModelMongo()
      default:
        console.log("Persistiendo en memoria default...")
        return new ColectivosModelMemory()
    }
  }
}

export default Factory

