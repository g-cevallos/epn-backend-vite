
import { Router } from 'express';
import { validarIdCurso } from '../services/cursos.service.js';

export function crearRouterCursos(servicio) {
    const router = Router();

    router.get('/', (req, res) => {
        res.json(servicio.listar());
    });

    router.get('/:id', (req, res) => {
        const id = validarIdCurso(req.params.id);

        res.json(servicio.obtener(id));
    });

    router.post('/', (req, res) => {
        const nuevo = servicio.crear(req.body);

        res.location(`/api/cursos/${nuevo.id}`)
            .status(201)
            .json(nuevo);
    });

    router.put('/:id', (req, res) => {
        const id = validarIdCurso(req.params.id);

        res.json(servicio.actualizar(id, req.body));
    });

    router.delete('/:id', (req, res) => {
        const id = validarIdCurso(req.params.id);

        servicio.eliminar(id);

        res.status(204).end();
    });

    return router;
}
