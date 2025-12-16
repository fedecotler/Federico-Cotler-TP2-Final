class AlertaDAO {
  constructor() {
    this.alertas = [];
  }

  guardar(alerta) {
    this.alertas.push(alerta);
    return alerta;
  }
}

module.exports = AlertaDAO;

