class LecturaValidator {
  static validar(lectura) {
    const errores = [];

    // Validar id: exactamente 8 caracteres alfanuméricos
    if (!lectura.id || typeof lectura.id !== 'string') {
      errores.push('El campo id es requerido y debe ser un string');
    } else if (!/^[A-Za-z0-9]{8}$/.test(lectura.id)) {
      errores.push('El id debe tener exactamente 8 caracteres alfanuméricos');
    }

    // Validar tipo: debe ser uno de TEMPERATURA, HUMEDAD, CO2
    const tiposValidos = ['TEMPERATURA', 'HUMEDAD', 'CO2'];
    if (!lectura.tipo || typeof lectura.tipo !== 'string') {
      errores.push('El campo tipo es requerido y debe ser un string');
    } else if (!tiposValidos.includes(lectura.tipo)) {
      errores.push(`El tipo debe ser uno de: ${tiposValidos.join(', ')}`);
    }

    // Validar valor: numérico válido
    if (lectura.valor === undefined || lectura.valor === null) {
      errores.push('El campo valor es requerido');
    } else if (typeof lectura.valor !== 'number' || isNaN(lectura.valor)) {
      errores.push('El campo valor debe ser un número válido');
    }

    // Validar timestamp: string
    if (!lectura.timestamp || typeof lectura.timestamp !== 'string') {
      errores.push('El campo timestamp es requerido y debe ser un string');
    }

    return {
      esValido: errores.length === 0,
      errores
    };
  }
}

module.exports = LecturaValidator;

