class ListarSensores {
  constructor(sensorDAO) {
    this.sensorDAO = sensorDAO;
  }

  ejecutar() {
    return this.sensorDAO.listarTodos();
  }
}

module.exports = ListarSensores;

