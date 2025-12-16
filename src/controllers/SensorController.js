const LecturaValidator = require('../validators/lecturaValidator');
const SensorFactory = require('../factories/SensorFactory');

class SensorController {
  constructor() {
    this.factory = new SensorFactory();
  }

  registrarLectura(req, res) {
    try {
      const lectura = req.body;

      // Validar datos
      const validacion = LecturaValidator.validar(lectura);
      if (!validacion.esValido) {
        return res.status(400).json({
          errorMsg: validacion.errores.join(', ')
        });
      }

      // Ejecutar caso de uso
      const casoDeUso = this.factory.crearRegistrarLectura();
      const resultado = casoDeUso.ejecutar(lectura);

      return res.status(200).json(resultado);
    } catch (error) {
      return res.status(500).json({
        errorMsg: 'Error interno del servidor: ' + error.message
      });
    }
  }

  listarSensores(req, res) {
    try {
      const casoDeUso = this.factory.crearListarSensores();
      const sensores = casoDeUso.ejecutar();

      return res.status(200).json(sensores);
    } catch (error) {
      return res.status(500).json({
        errorMsg: 'Error interno del servidor: ' + error.message
      });
    }
  }
}

module.exports = SensorController;

