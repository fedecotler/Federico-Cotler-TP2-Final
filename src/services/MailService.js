class MailService {
  enviarAlerta(alerta) {
    // Implementación básica del servicio de mail
    // En un sistema real, aquí se enviaría un email
    console.log(`Alerta generada: ${alerta.mensaje} para sensor ${alerta.sensorId}`);
    return true;
  }
}

module.exports = MailService;

