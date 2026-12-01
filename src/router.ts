import { Router } from "express";
import {
    createProduct,
    deleteProduct,
    getProducts,
    getProductsById,
    updateAvailbilityProduct,
    updateProduct
} from "./handlers/product";
import { body, param } from "express-validator";
import { handleInputErrors } from "./middleware";

const router = Router();

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: GetAllProducts
 *     description: Obtiene el listado completo de productos registrados.
 *     tags:
 *       - Products
 *     responses:
 *       200:
 *         description: OK - Listado de productos obtenido correctamente.
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 - id: 1
 *                   name: "Monitor Curvo 27 Pulgadas"
 *                   price: 349.99
 *                   availability: true
 */
router.get("/products", getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: GetAProduct
 *     description: Obtiene el detalle de un producto específico por su ID.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID numérico del producto a consultar.
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: OK - Producto encontrado.
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 id: 1
 *                 name: "Monitor Curvo 27 Pulgadas"
 *                 price: 349.99
 *                 availability: true
 *       400:
 *         description: Bad Request - El ID proporcionado no es válido.
 *         content:
 *           application/json:
 *             example:
 *               errors:
 *                 - msg: "ID no valido"
 *                   path: "id"
 *       404:
 *         description: Not Found - Producto no encontrado.
 *         content:
 *           application/json:
 *             example:
 *               message: "Producto no encontrado"
 */
router.get(
    "/products/:id",
    param("id").isInt({ gt: 0 }).withMessage("ID no valido"),
    handleInputErrors,
    getProductsById
);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: PostProducto
 *     description: Crea un nuevo producto en la base de datos.
 *     tags:
 *       - Products
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               availability:
 *                 type: boolean
 *           example:
 *             name: "Teclado Mecánico RGB"
 *             price: 89.99
 *             availability: true
 *     responses:
 *       201:
 *         description: Created - Producto creado exitosamente.
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 id: 2
 *                 name: "Teclado Mecánico RGB"
 *                 price: 89.99
 *                 availability: true
 *       400:
 *         description: Bad Request - Datos inválidos o campos obligatorios vacíos.
 *         content:
 *           application/json:
 *             example:
 *               errors:
 *                 - msg: "El nombre de producto no puede ir vacio"
 *                   path: "name"
 */
router.post(
    "/products",
    body("name")
        .notEmpty().withMessage("El nombre de producto no puede ir vacio"),
    body("price")
        .notEmpty().withMessage("El precio del producto no puedo ir vacio")
        .isNumeric().withMessage("Valor no valido")
        .custom(value => Number(value) > 0).withMessage("El precio no puede ser menor o igual a 0"),
    body("availability")
        .optional()
        .isBoolean().withMessage("La disponibilidad debe ser un valor booleano"),
    handleInputErrors,
    createProduct
);

const putProductValidators = [
    param("id").isInt({ gt: 0 }).withMessage("ID no valido"),
    body("name")
        .notEmpty().withMessage("El nombre de producto no puede ir vacio"),
    body("price")
        .notEmpty().withMessage("El precio del producto no puedo ir vacio")
        .isNumeric().withMessage("Valor no valido")
        .custom(value => Number(value) > 0).withMessage("El precio no puede ser menor o igual a 0"),
    body("availability")
        .exists({ checkNull: true }).withMessage("La disponibilidad es obligatoria")
        .isBoolean().withMessage("La disponibilidad debe ser un valor booleano"),
    handleInputErrors
];

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: PutProduct
 *     description: Actualiza todos los datos de un producto existente por su ID.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID numérico del producto a actualizar.
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *               - availability
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               availability:
 *                 type: boolean
 *           example:
 *             name: "Teclado Mecánico RGB Pro"
 *             price: 109.5
 *             availability: true
 *     responses:
 *       200:
 *         description: OK - Producto actualizado exitosamente.
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 id: 1
 *                 name: "Teclado Mecánico RGB Pro"
 *                 price: 109.5
 *                 availability: true
 *       400:
 *         description: Bad Request - ID inválido o datos del producto incorrectos.
 *       404:
 *         description: Not Found - Producto no encontrado.
 *         content:
 *           application/json:
 *             example:
 *               message: "Producto no encontrado"
 */
router.put("/products/:id", ...putProductValidators, updateProduct);
router.put("/product/:id", ...putProductValidators, updateProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: PatchAvailabilityProduct
 *     description: Cambia únicamente el estado de disponibilidad del producto.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID numérico del producto a modificar.
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - availability
 *             properties:
 *               availability:
 *                 type: boolean
 *           example:
 *             availability: false
 *     responses:
 *       200:
 *         description: OK - Disponibilidad actualizada exitosamente.
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 id: 1
 *                 name: "Teclado Mecánico RGB Pro"
 *                 price: 109.5
 *                 availability: false
 *       400:
 *         description: Bad Request - ID inválido o valor de disponibilidad no booleano.
 *       404:
 *         description: Not Found - Producto no encontrado.
 *         content:
 *           application/json:
 *             example:
 *               message: "Producto no encontrado"
 */
router.patch(
    "/products/:id",
    param("id").isInt({ gt: 0 }).withMessage("ID no valido"),
    body("availability")
        .exists({ checkNull: true }).withMessage("La disponibilidad es obligatoria")
        .isBoolean().withMessage("La disponibilidad debe ser un valor booleano"),
    handleInputErrors,
    updateAvailbilityProduct
);

router.delete(
    "/product/:id",
    param("id").isInt({ gt: 0 }).withMessage("ID no valido"),
    handleInputErrors,
    deleteProduct
);

export default router;
