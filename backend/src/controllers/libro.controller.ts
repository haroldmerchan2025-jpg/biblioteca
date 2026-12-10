import {Request, Response} from 'express';
import { pool } from '../config/database.js';

export const crearLibro = async (
    req: Request,
    res: Response
) => {

    const {nombre}= req.body;

    if(!nombre){
        return res.status(400).json({
            msg: 'El nombre es obligatorio'
        });
    }

    try {

        const resultado = await pool.query(`INSERT INTO libros (nombre) VALUES ($1) RETURNING *`, [nombre]);

        return res.status(201).json({
            msg: 'Libro creado',
            libro: resultado.rows[0]
        });

    } catch (error) {

        return res.status(500).json({
            msg: 'Error al crear el libro',
        });

    }
};

