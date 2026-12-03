
import { describe, it, expect, beforeEach } from 'vitest';

import { crearRepositorioCursos } from '../src/repositories/cursos.repository.js';

import {
    validarCurso,
    validarIdCurso,
    crearServicioCursos
} from '../src/services/cursos.service.js';

const datos = {
    codigo: 'AW001',
    nombre: 'Aplicaciones Web',
    creditos: 3,
    cupo: 30
};

describe('Validación de cursos', () => {

    it('normaliza los datos válidos', () => {
        expect(validarCurso({
            ...datos,
            codigo: ' aw001 ',
            nombre: ' Aplicaciones Web '
        })).toEqual(datos);
    });

    it('rechaza código vacío', () => {
        expect(() => validarCurso({
            ...datos,
            codigo: ''
        })).toThrow('Código obligatorio');
    });

    it('rechaza nombres menores a cinco caracteres', () => {
        expect(() => validarCurso({
            ...datos,
            nombre: 'Web'
        })).toThrow('mínimo 5 caracteres');
    });

    it('rechaza créditos fuera del rango', () => {
        expect(() => validarCurso({
            ...datos,
            creditos: 7
        })).toThrow('Créditos');
    });

    it('rechaza cupos fuera del rango', () => {
        expect(() => validarCurso({
            ...datos,
            cupo: 4
        })).toThrow('Cupo');
    });

    it('acepta un ID válido', () => {
        expect(validarIdCurso('1')).toBe(1);
    });

    it('rechaza un ID inválido', () => {
        expect(() => validarIdCurso('abc')).toThrow('ID inválido');
    });
});

describe('Servicio de cursos', () => {
    let servicio;

    beforeEach(() => {
        servicio = crearServicioCursos(
            crearRepositorioCursos()
        );
    });

    it('crea y lista un curso', () => {
        const nuevo = servicio.crear(datos);

        expect(nuevo.id).toBe(1);
        expect(servicio.listar()).toEqual([nuevo]);
    });

    it('rechaza códigos duplicados', () => {
        servicio.crear(datos);

        expect(() => servicio.crear({
            ...datos,
            codigo: 'aw001'
        })).toThrow('Código de curso ya registrado');
    });

    it('permite actualizar un curso', () => {
        const nuevo = servicio.crear(datos);

        const actualizado = servicio.actualizar(nuevo.id, {
            ...datos,
            nombre: 'Desarrollo Web',
            creditos: 4
        });

        expect(actualizado.nombre).toBe('Desarrollo Web');
        expect(actualizado.creditos).toBe(4);
    });

    it('rechaza actualizar un curso inexistente', () => {
        expect(() => servicio.actualizar(99, datos))
            .toThrow('Curso no encontrado');
    });

    it('rechaza eliminar un curso inexistente', () => {
        expect(() => servicio.eliminar(99))
            .toThrow('Curso no encontrado');
    });

    it('elimina un curso existente', () => {
        const nuevo = servicio.crear(datos);

        servicio.eliminar(nuevo.id);

        expect(servicio.listar()).toEqual([]);
    });
});
