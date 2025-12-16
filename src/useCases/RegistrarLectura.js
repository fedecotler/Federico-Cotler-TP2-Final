const Sensor = require('../models/Sensor');
const Alerta = require('../models/Alerta');

class RegistrarLectura {
  constructor(sensorDAO, alertaDAO, mailService) {
    this.sensorDAO = sensorDAO;
    this.alertaDAO = alertaDAO;
    this.mailService = mailService;
  }

  ejecutar(lectura) {
    // Crear o actualizar sensor
    const sensor = new Sensor(lectura.id, lectura.tipo, lectura.valor, lectura.timestamp);
    
    if (this.sensorDAO.obtenerPorId(sensor.id)) {
      this.sensorDAO.actualizar(sensor);
    } else {
      this.sensorDAO.guardar(sensor);
    }

    // Verificar si hay alerta
    const alerta = this._verificarAlerta(sensor);
    
    if (alerta) {
      this.alertaDAO.guardar(alerta);
      this.mailService.enviarAlerta(alerta);
      return {
        id: sensor.id,
        tipo: sensor.tipo,
        valor: sensor.valor,
        timestamp: sensor.timestamp,
        alerta: alerta.mensaje
      };
    }

    return {
      id: sensor.id,
      tipo: sensor.tipo,
      valor: sensor.valor,
      timestamp: sensor.timestamp,
      alerta: null
    };
  }

  _verificarAlerta(sensor) {
    let mensaje = null;

    if (sensor.tipo === 'TEMPERATURA' && sensor.valor > 35) {
      mensaje = 'TEMPERATURA alta';
    } else if (sensor.tipo === 'HUMEDAD' && sensor.valor < 20) {
      mensaje = 'HUMEDAD baja';
    } else if (sensor.tipo === 'CO2' && sensor.valor > 1000) {
      mensaje = 'CO2 alto';
    }

    if (mensaje) {
      return new Alerta(sensor.id, sensor.tipo, sensor.valor, sensor.timestamp, mensaje);
    }

    return null;
  }
}

module.exports = RegistrarLectura;

