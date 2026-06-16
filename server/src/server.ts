import fastify from 'fastify'
import cors from '@fastify/cors'
import {
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { createLinkRoute } from './routes/create-link.js'
import { getOriginalUrlRoute } from './routes/get-original-url.js'
import { getLinksRoute } from './routes/get-links.js'
import { deleteLinkRoute } from './routes/delete-link.js'
import { incrementAccessRoute } from './routes/increment-access.js'
import { exportLinksRoute } from './routes/export-links.js'
export const app = fastify()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(cors, {
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
})

app.register(createLinkRoute)
app.register(getLinksRoute)
app.register(getOriginalUrlRoute)
app.register(deleteLinkRoute)
app.register(incrementAccessRoute)
app.register(exportLinksRoute)
