import express from "express";
import swaggerUi from "swagger-ui-express";
import router from "./router";
import db from "./config/db";
import swaggerSpec, { swaggerUiOptions } from "./config/swagger";

// Conectar base de datos
async function connectDB() {
    try {
        await db.authenticate();
        await db.sync();
        console.log("Conexion a la bd Exitosa");
    } catch (error) {
        console.log(error);
        console.log("hubo un error al conectar");
    }
}
connectDB();

const server = express();

// Leer datos JSON
server.use(express.json());

// Rutas de la API
server.use("/api", router);

// Swagger 
server.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
server.get("/api-docs.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
});

export default server;
