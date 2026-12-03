
export function crearRepositorioCursos() {
    let siguienteId = 1;
    const datos = [];

    return {
        listar: () => [...datos],

        buscar: id => datos.find(curso => curso.id === id),

        buscarPorCodigo: codigo =>
            datos.find(curso => curso.codigo === codigo),

        crear: datosValidados => {
            const curso = {
                id: siguienteId++,
                ...datosValidados
            };

            datos.push(curso);
            return curso;
        },

        actualizar: (id, datosValidados) => {
            const indice = datos.findIndex(curso => curso.id === id);

            if (indice === -1) return undefined;

            datos[indice] = {
                id,
                ...datosValidados
            };

            return datos[indice];
        },

        eliminar: id => {
            const indice = datos.findIndex(curso => curso.id === id);

            if (indice === -1) return false;

            datos.splice(indice, 1);
            return true;
        }
    };
}
