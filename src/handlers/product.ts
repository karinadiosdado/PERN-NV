import Product from "../models/Product.model";
import { Request, Response } from "express";

export const createProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.create({
            name: req.body.name,
            price: req.body.price,
            availability: req.body.availability ?? true
        });
        return res.status(201).json({ data: product });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error al crear el producto" });
    }
};

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order: [["price", "DESC"]]
        });
        return res.status(200).json({ data: products });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error al obtener los productos" });
    }
};

export const getProductsById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        return res.status(200).json({ data: product });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error al obtener el producto" });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        await product.update({
            name: req.body.name,
            price: req.body.price,
            availability: req.body.availability
        });

        return res.status(200).json({ data: product });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error al actualizar el producto" });
    }
};

export const updateAvailbilityProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        product.availability = req.body.availability;
        await product.save();

        return res.status(200).json({ data: product });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error al actualizar la disponibilidad del producto" });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        await product.destroy();

        return res.status(200).json({ data: "Product deleted" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
