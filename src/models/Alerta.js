class Alerta {
  constructor(sensorId, tipo, valor, timestamp, mensaje) {
    this.sensorId = sensorId;
    this.tipo = tipo;
    this.valor = valor;
    this.timestamp = timestamp;
    this.mensaje = mensaje;
  }
}

module.exports = Alerta;

