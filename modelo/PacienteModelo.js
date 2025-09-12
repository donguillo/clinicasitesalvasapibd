const db = require('./bd/Conexion');

class PacienteModelo {
 constructor(documento, nombres, telefono, correo, direccion) {
    this.documento = documento;
    this.nombres = nombres;
    this.telefono = telefono;
    this.correo = correo;
    this.direccion = direccion;
  }

   // Muestra todos los pacientes ordenados por su ID de forma descendente.
  async mostrarTodos() {
    try {
      const result = await db.query('SELECT * FROM paciente ORDER BY idpaciente DESC');
      return result.rows;
    } catch (error) {
      console.error('Error al obtener los pacientes:', error);
      throw error;
    }
  }
    // Busca un paciente por su ID.
  async buscarporId(id) {
    try {
      const result = await db.query('SELECT * FROM paciente WHERE idpaciente = $1', [id]);
      return result.rows;
    } catch (error) {
      console.error('Error al obtener el paciente:', error);
      throw error;
    }
  }

   // Busca pacientes por cualquier campo utilizando un criterio de búsqueda.
  // Permite buscar coincidencias parciales con LIKE.
  async buscarPorCriterio(criterio) {
    try {
      const query = `
        SELECT * FROM paciente 
        WHERE 
          documento::text LIKE $1 OR
          LOWER(nombres) LIKE $1 OR
          telefono LIKE $1 OR
          LOWER(correo) LIKE $1 OR
          LOWER(direccion) LIKE $1
        ORDER BY idpaciente DESC
      `;
      const searchTerm = `%${criterio.toLowerCase()}%`;
      const result = await db.query(query, [searchTerm]);
      return result.rows;
    } catch (error) {
      console.error('Error al buscar pacientes:', error);
      throw error;
    }
  }
   // Guarda un nuevo paciente en la base de datos.
  async guardarPaciente() {
    const query = `
      INSERT INTO paciente (documento, nombres, telefono, correo, direccion)
      VALUES ($1, $2, $3, $4, $5) RETURNING idpaciente
    `;
    const values = [this.documento, this.nombres, this.telefono, this.correo, this.direccion];

    try {
      const result = await db.query(query, values);
      this.idpaciente = result.rows[0].idpaciente;
      return this;
    } catch (error) {
      console.error('Error al guardar el paciente:', error);
      throw error;
    }
  }
  // Edita los datos de un paciente existente.
  async editarPaciente(id, datos) {
    const fields = Object.keys(datos);
    const values = Object.values(datos);

    if (fields.length === 0) {
      throw new Error('No se proporcionaron datos para actualizar');
    }

    const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
    const query = `UPDATE paciente SET ${setClause} WHERE idpaciente = $${fields.length + 1}`;

    values.push(id);

    try {
      await db.query(query, values);
      return { message: 'Paciente actualizado correctamente' };
    } catch (error) {
      console.error('Error al actualizar el paciente:', error);
      throw error;
    }
  }

   // Elimina un paciente de la base de datos.
  async eliminarPaciente(id) {
    try {
      const result = await db.query('DELETE FROM paciente WHERE idpaciente = $1', [id]);
      return result.rowCount > 0;
    } catch (error) {
      console.error('Error al eliminar el paciente:', error);
      throw error;
    }
  }

}

module.exports = PacienteModelo;
