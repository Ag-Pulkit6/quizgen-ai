import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import config from './config/env.js'
import routes from './routes/index.js'
import csrfOriginCheck from './middleware/csrfOriginCheck.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

const app = express()

app.use(helmet())
app.use(cors({ origin: config.clientUrl, credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())
app.use(morgan('dev'))

// Blocks state-changing requests that come from another website
app.use(csrfOriginCheck)

// Every API route starts with /api
app.use('/api', routes)

// These two must stay LAST
app.use(notFound)
app.use(errorHandler)

export default app