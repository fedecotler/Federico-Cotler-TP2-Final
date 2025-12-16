const SensorDAO = require('../daos/SensorDAO');
const AlertaDAO = require('../daos/AlertaDAO');
const MailService = require('../services/MailService');
const RegistrarLectura = require('../useCases/RegistrarLectura');
const ListarSensores = require('../useCases/ListarSensores');

class SensorFactory {
  constructor() {
    // Instancias singleton de DAOs y servicios
    this.sensorDAO = new SensorDAO();
    this.alertaDAO = new AlertaDAO();
    this.mailService = new MailService();
  }

  crearRegistrarLectura() {
    return new RegistrarLectura(this.sensorDAO, this.alertaDAO, this.mailService);
  }

  crearListarSensores() {
    return new ListarSensores(this.sensorDAO);
  }
}

module.exports = SensorFactory;

