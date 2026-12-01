import server from "./server";
import dotenv from "dotenv";
dotenv.config();

const port = process.env.PORT || 4000;

server.listen(port, () => {
    console.log(`REST API escuchando en http://localhost:${port}`);
    console.log(`Documentación Swagger en http://localhost:${port}/api-docs`);
});
