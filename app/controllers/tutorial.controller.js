const db = require("../models");
const Tutorial = db.tutorials;
const Op = db.Sequelize.Op;

// 1. Crear y Guardar un nuevo Tutorial
exports.create = (req, res) => {
  // Validar solicitud
  if (!req.body.title) {
    res.status(400).send({
      message: "¡El contenido no puede estar vacío!"
    });
    return;
  }

  // Crear un Tutorial
  const tutorial = {
    title: req.body.title,
    description: req.body.description,
    published: req.body.published ? req.body.published : false
  };

  // Guardar Tutorial en la base de datos
  Tutorial.create(tutorial)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Ocurrió un error al crear el Tutorial."
      });
    });
};

// 2. Recuperar todos los Tutoriales de la base de datos.
exports.findAll = (req, res) => {
  const title = req.query.title;
  var condition = title ? { title: { [Op.like]: `%${title}%` } } : null;

  Tutorial.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Ocurrió un error al recuperar los tutoriales."
      });
    });
};

// 3. Encontrar un solo Tutorial por ID
exports.findOne = (req, res) => {
  const id = req.params.id;

  Tutorial.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `No se encontró Tutorial con id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error al recuperar Tutorial con id=" + id
      });
    });
};

// 4. Actualizar un Tutorial por ID (¡LÓGICA CORREGIDA!)
exports.update = (req, res) => {
  const id = req.params.id;

  Tutorial.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      // Sequelize update devuelve una matriz con el número de filas afectadas [1] o [0]
      if (num == 1) { 
        res.send({
          message: "Tutorial actualizado con éxito."
        });
      } else {
        // En lugar de 200 OK, enviamos 404 Not Found si no se afectó ninguna fila.
        res.status(404).send({ 
          message: `No se pudo actualizar el tutorial con id=${id}. Tal vez el Tutorial no se encontró.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error al actualizar el tutorial: " + err.message
      });
    });
};

// 5. Eliminar un Tutorial por ID
exports.delete = (req, res) => {
  const id = req.params.id;

  Tutorial.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Tutorial eliminado con éxito."
        });
      } else {
        res.status(404).send({
          message: `No se pudo eliminar el Tutorial con id=${id}. Tal vez no se encontró.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "No se pudo eliminar el Tutorial con id=" + id
      });
    });
};

// 6. Eliminar todos los Tutoriales
exports.deleteAll = (req, res) => {
  Tutorial.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Tutoriales se eliminaron con éxito!` });
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Ocurrió un error al eliminar todos los tutoriales."
      });
    });
};