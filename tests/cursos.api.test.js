
import { beforeEach, describe, it, expect } from 'vitest';
import request from 'supertest';

import { crearApp } from '../src/app.js';

const base = '/api/cursos';

const datos = {
    codigo: 'AW001',
    nombre: 'Aplicaciones Web',
    creditos: 3,
    cupo: 30
};

let app;

beforeEach(() => {
    app = crearApp();
});

async function registrar() {
    return (
        await request(app)
            .post(base)
            .send(datos)
            .expect(201)
    ).body;
}

describe('API REST de cursos', () => {

    it('GET devuelve una lista vacía', async () => {
        await request(app)
            .get(base)
            .expect(200, []);
    });

    it('POST crea un curso y devuelve Location', async () => {
        const res = await request(app)
            .post(base)
            .send(datos)
            .expect(201)
            .expect('Location', `${base}/1`);

        expect(res.body).toEqual({
            id: 1,
            ...datos
        });
    });

    it('GET consulta un curso por ID', async () => {
        const nuevo = await registrar();

        await request(app)
            .get(`${base}/${nuevo.id}`)
            .expect(200, nuevo);
    });

    it('POST rechaza un nombre corto', async () => {
        await request(app)
            .post(base)
            .send({ ...datos, nombre: 'Web' })
            .expect(400);

        await request(app)
            .get(base)
            .expect(200, []);
    });

    it('POST rechaza códigos duplicados', async () => {
        await registrar();

        await request(app)
            .post(base)
            .send(datos)
            .expect(409);

        const res = await request(app)
            .get(base)
            .expect(200);

        expect(res.body).toHaveLength(1);
    });

    it('PUT actualiza un curso', async () => {
        const nuevo = await registrar();

        const actualizado = {
            ...datos,
            nombre: 'Desarrollo Web',
            creditos: 4
        };

        await request(app)
            .put(`${base}/${nuevo.id}`)
            .send(actualizado)
            .expect(200, {
                id: nuevo.id,
                ...actualizado
            });

        await request(app)
            .get(`${base}/${nuevo.id}`)
            .expect(200, {
                id: nuevo.id,
                ...actualizado
            });
    });

    it('PUT rechaza cursos inexistentes', async () => {
        await request(app)
            .put(`${base}/999`)
            .send(datos)
            .expect(404);
    });

    it('DELETE elimina un curso', async () => {
        const nuevo = await registrar();

        const res = await request(app)
            .delete(`${base}/${nuevo.id}`)
            .expect(204);

        expect(res.text).toBe('');

        await request(app)
            .get(`${base}/${nuevo.id}`)
            .expect(404);
    });

    it('DELETE rechaza cursos inexistentes', async () => {
        await request(app)
            .delete(`${base}/999`)
            .expect(404);
    });
});
