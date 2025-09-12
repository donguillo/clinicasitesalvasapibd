const Paciente = require('../modelo/PacienteModelo');

const PacienteControlador = {};

PacienteControlador.mostrarTodos = async (req, res) => {
    try {
        const pacientes = await new Paciente().mostrarTodos();
        res.status(200).json(pacientes);
    } catch (error) {
        console.error('Error al obtener todos los pacientes:', error);
        res.status(500).json({ error: 'Error interno del servidor al obtener los pacientes.' });
    }
};

// Método para buscar un paciente por su ID
PacienteControlador.buscarporId = async (req, res) => {
    try {
        const { id } = req.params;
        const paciente = await new Paciente().buscarporId(id);
        if (paciente.length > 0) {
            res.status(200).json(paciente[0]);
        } else {
            res.status(404).json({ message: 'Paciente no encontrado.' });
        }
    } catch (error) {
        console.error('Error al buscar el paciente por ID:', error);
        res.status(500).json({ error: 'Error interno del servidor al buscar el paciente.' });
    }
};

// Método para buscar pacientes por cualquier criterio (nombre, documento, etc.)
PacienteControlador.buscarPorCriterio = async (req, res) => {
    try {
        const { criterio } = req.params;
        const pacientes = await new Paciente().buscarPorCriterio(criterio);
        res.status(200).json(pacientes);
    } catch (error) {
        console.error('Error al buscar pacientes por criterio:', error);
        res.status(500).json({ error: 'Error interno del servidor al buscar pacientes.' });
    }
};

// Método para guardar un nuevo paciente
PacienteControlador.guardarPaciente = async (req, res) => {
    try {
        const { t1: documento, t2: nombres, t3: telefono, t4: correo, t5: direccion } = req.body;

        if (!documento || !nombres || !telefono || !correo || !direccion) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
        }
        
        const nuevoPaciente = new Paciente(documento, nombres, telefono, correo, direccion);
        const pacienteGuardado = await nuevoPaciente.guardarPaciente();
        res.status(201).json(pacienteGuardado);
    } catch (error) {
        console.error('Error al guardar el paciente:', error);
        res.status(500).json({ error: 'Error interno del servidor al guardar el paciente.' });
    }
};

// Método para editar un paciente existente
PacienteControlador.editarPaciente = async (req, res) => {
    try {
        const { id } = req.params;
        const { t1, t2, t3, t4, t5 } = req.body;
        
        const datos = {};
        if (t1) datos.documento = t1;
        if (t2) datos.nombres = t2;
        if (t3) datos.telefono = t3;
        if (t4) datos.correo = t4;
        if (t5) datos.direccion = t5;
        
        if (Object.keys(datos).length === 0) {
            return res.status(400).json({ mensaje: 'No hay datos para actualizar' });
        }
        
        const resultado = await new Paciente().editarPaciente(id, datos);
        res.status(200).json(resultado);
    } catch (error) {
        console.error('Error al editar el paciente:', error);
        res.status(500).json({ error: 'Error interno del servidor al editar el paciente.' });
    }
};

// Método para eliminar un paciente por su ID
PacienteControlador.eliminarPaciente = async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await new Paciente().eliminarPaciente(id);
        if (resultado) {
            res.status(200).json({ message: 'Paciente eliminado correctamente.' });
        } else {
            res.status(404).json({ message: 'Paciente no encontrado para eliminar.' });
        }
    } catch (error) {
        console.error('Error al eliminar el paciente:', error);
        res.status(500).json({ error: 'Error interno del servidor al eliminar el paciente.' });
    }
};

module.exports = PacienteControlador;
