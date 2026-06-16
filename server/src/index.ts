import 'dotenv/config'
import { app } from './server.js'

app.listen({ port: Number(process.env.PORT) || 3333 }).then(() => {
  console.log('Server running!')
})
