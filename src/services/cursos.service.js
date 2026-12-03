
import { ApiError } from './estudiantes.service.js';

const MIN_NOMBRE = 5;
const MIN_CREDITOS = 1;
const MAX_CREDITOS = 6;
const MIN_CUPO = 5;
const MAX_CUPO = 40;

export function validarCurso(body) {
    const { codigo, nombre, creditos, cupo } = body ?? {};

    if (typeof codigo !== 'string' || !codigo.trim()) {
        throw new ApiError(400, 'Código obligatorio');
    }

    if (typeof nombre !== 'string' ||
        nombre.trim().length < MIN_NOMBRE) {
        throw new ApiError(400, 'Nombre: mínimo 5 caracteres');
    }

    if (!Number.isInteger(creditos) ||
        creditos < MIN_CREDITOS ||
        creditos > MAX_CREDITOS) {
        throw new ApiError(400, 'Créditos deben ser un entero entre 1 y 6');
    }

    if (!Number.isInteger(cupo) ||
        cupo < MIN_CUPO ||
        cupo > MAX_CUPO) {
        throw new ApiError(400, 'Cupo debe ser un entero entre 5 y 40');
    }

    return {
        codigo: codigo.trim().toUpperCase(),
        nombre: nombre.trim(),
        creditos,
        cupo
    };
}

export function validarIdCurso(valor) {
    if (
        !/^\d+$/.test(String(valor)) ||
        !Number.isSafeInteger(Number(valor)) ||
        Number(valor) < 1
    ) {
        throw new ApiError(400, 'ID inválido');
    }

    return Number(valor);
}

export function crearServicioCursos(repo) {

    function obtener(id) {
        const curso = repo.buscar(id);

        if (!curso) {
            throw new ApiError(404, 'Curso no encontrado');
        }

        return curso;
    }

    function verificarCodigo(codigo, id) {
        const existente = repo.buscarPorCodigo(codigo);

        if (existente && existente.id !== id) {
            throw new ApiError(409, 'Código de curso ya registrado');
        }
    }

    return {
        listar: () => repo.listar(),

        obtener,

        crear(body) {
            const datos = validarCurso(body);

            verificarCodigo(datos.codigo);

            return repo.crear(datos);
        },

        actualizar(id, body) {
            obtener(id);

            const datos = validarCurso(body);

            verificarCodigo(datos.codigo, id);

            return repo.actualizar(id, datos);
        },

        eliminar(id) {
            obtener(id);
            repo.eliminar(id);
        }
    };
}
