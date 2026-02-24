import Joi from "joi"


const schema = Joi.object({
  id: Joi.string().alphanum().length(6).required(),
  latitud: Joi.number().required(),
  longitud: Joi.number().required(),
  velocidad: Joi.number().min(0).required()
})

export default { schema }
