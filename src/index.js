import express from "express"
import Router from "./routes/colectivos.route.js"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const port = process.env.PORT || 8080

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/", new Router().start())

app.use(function (req, res) {
  res.status(404).json({ code: 404, message: "Recurso no encontrado." })
})

app.listen(port, function () {
  console.log("Server running on http://localhost:" + port)
})
