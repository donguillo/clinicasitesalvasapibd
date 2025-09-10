const Medico = require('../modelo/MedicoModelo');

const MedicoControlador = {
    // GET /medicos
    async listar(req, res) {
        try {
            const medicoModelo = new Medico(); // No necesita datos para listar
            const medicos = await medicoModelo.mostrarTodos();
            res.status(200).json(medicos);
        } catch (error) {
            console.error('Error al listar médicos:', error);
            res.status(500).json({ mensaje: 'Error al obtener los médicos' });
        }
    },

    // GET /medicos/:id
    async obtenerPorId(req, res) {
        const { id } = req.params;
        try {
            const medicoModelo = new Medico();
            const medico = await medicoModelo.buscarporId(id);

            if (!medico || medico.length === 0) {
                return res.status(404).json({ mensaje: 'Médico no encontrado' });
            }

            res.status(200).json(medico[0]); // Devuelvo solo un objeto
        } catch (error) {
            console.error('Error al obtener médico por ID:', error);
            res.status(500).json({ mensaje: 'Error al obtener el médico' });
        }
    },

    // POST /medicos
    async crear(req, res) {
        const { t1: nombre, t2: especialidad, t3: telefono, t4: correo, t5: direccion } = req.body;

        if (!nombre || !especialidad || !telefono || !correo || !direccion) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
        }

        try {
            const nuevoMedico = new Medico(nombre, especialidad, telefono, correo, direccion);
            const medicoGuardado = await nuevoMedico.guardarMedico();
            res.status(201).json(medicoGuardado);
        } catch (error) {
            console.error('Error al crear médico:', error);
            res.status(500).json({ mensaje: 'Error al crear el médico' });
        }
    },

        // PUT /medicos/:id
    async actualizar(req, res) {
        const { id } = req.params;
        const { t1: nombre, t2: especialidad, t3: telefono, t4: correo, t5: direccion } = req.body;

        const datos = {};
        if (nombre) datos.nombres = nombre;
        if (especialidad) datos.especialidad = especialidad;
        if (telefono) datos.telefono = telefono;
        if (correo) datos.correo = correo;
        if (direccion) datos.direccion = direccion;

        if (Object.keys(datos).length === 0) {
            return res.status(400).json({ mensaje: 'No hay datos para actualizar' });
        }

        try {
            const medicoModelo = new Medico();
            const medicoExistente = await medicoModelo.buscarporId(id);

            if (!medicoExistente || medicoExistente.length === 0) {
                return res.status(404).json({ mensaje: 'Médico no encontrado' });
            }

            const medicoActualizado = await medicoModelo.editarMedico(id, datos);
            res.status(200).json(medicoActualizado);
        } catch (error) {
            console.error('Error al actualizar médico:', error);
            res.status(500).json({ mensaje: 'Error al actualizar el médico' });
        }
    },

    // DELETE /medicos/:id
    async eliminar(req, res) {
        const { id } = req.params;
        try {
            const medicoModelo = new Medico();
            const eliminado = await medicoModelo.eliminarMedico(id);

            if (!eliminado) {
                return res.status(404).json({ mensaje: 'Médico no encontrado' });
            }

            res.status(200).json({ mensaje: 'Médico eliminado correctamente' });
        } catch (error) {
            console.error('Error al eliminar médico:', error);
            res.status(500).json({ mensaje: 'Error al eliminar el médico' });
        }
    }
}

module.exports = MedicoControlador;