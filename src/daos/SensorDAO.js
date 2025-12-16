const Sensor = require('../models/Sensor');

class SensorDAO {
  constructor() {
    this.sensores = new Map();
  }

  guardar(sensor) {
    this.sensores.set(sensor.id, sensor);
    return sensor;
  }

  actualizar(sensor) {
    if (this.sensores.has(sensor.id)) {
      this.sensores.set(sensor.id, sensor);
      return sensor;
    }
    return null;
  }

  obtenerPorId(id) {
    return this.sensores.get(id) || null;
  }

  listarTodos() {
    return Array.from(this.sensores.values());
  }
}

module.exports = SensorDAO;

