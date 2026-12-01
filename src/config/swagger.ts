import path from "path";
import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API REST Productos",
            version: "1.0.0",
            description: "Documentación de los endpoints CRUD del módulo de Productos."
        },
        servers: [
            {
                url: "http://localhost:4002"
            }
        ],
        tags: [
            {
                name: "Products",
                description: "Endpoints del módulo de productos"
            }
        ]
    },
    apis: [
        path.resolve(__dirname, "../router.ts"),
        path.resolve(__dirname, "../router.js")
    ]
};

const swaggerSpec = swaggerJSDoc(options);

export const swaggerUiOptions: SwaggerUiOptions = {
    customSiteTitle: "API Productos - Swagger UI",
    swaggerOptions: {
        docExpansion: "full",
        defaultModelsExpandDepth: -1
    }
};

export default swaggerSpec;
