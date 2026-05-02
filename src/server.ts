import express from 'express'
import colors from 'colors'
import cors, {CorsOptions} from 'cors'
import morgan from 'morgan'
import swaggerUI  from 'swagger-ui-express'
import swaggerSpec, {swaggerUiOptions} from './config/swagger'
import router from './router'
import db from './config/db'

// Conectar a base de datos
export async function connectDB() {
    try {
        await db.authenticate()
        db.sync()
        //console.log(colors.blue("Conexión exitosa a la BD"))
    } catch (error) {
        //console.log(error)
        console.log(colors.bgRed.white("Hubo un error al conectar a la BD") )
    }
}
connectDB()


const server = express()

// Permitir conexiones
const corsOption :  CorsOptions = {
    origin: function(origin, callback) {
        console.log(process.env.FRONTEND_URL)
        if(origin === process.env.FRONTEND_URL){
            callback(null, true)
            console.log("permitido")
        } else {
            console.log("denegado")
            callback(new Error("Error de CORS"))
        }

    },
    optionsSuccessStatus: 200
}

server.use(cors(corsOption))

server.use(express.json())

server.use(morgan('dev'))

server.use('/api/products', router)


// Docs
server.use('/docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec, swaggerUiOptions))
export default server
