'use strict';

const webpush = require('web-push');
const { consultar, ejecutar } = require('../db/pool');
const { ApiError } = require('../errors/ApiError');

let configurado = false;

function configurar() {
  if (configurado) {
    return true;
  }
  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) {
    return false;
  }
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || 'mailto:clasify@example.com',
    publicKey,
    privateKey
  );
  configurado = true;
  return true;
}

function exigirSuscripcion(suscripcion) {
  if (!suscripcion || !suscripcion.endpoint || !suscripcion.keys?.p256dh || !suscripcion.keys?.auth) {
    throw ApiError.validacion('La suscripción push no es válida', 'suscripcion');
  }
}

async function guardar(idUsuario, suscripcion) {
  exigirSuscripcion(suscripcion);
  await ejecutar(
    `INSERT INTO suscripciones_push (id_usuario, endpoint, p256dh, auth)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE id_usuario = VALUES(id_usuario), p256dh = VALUES(p256dh), auth = VALUES(auth)`,
    [idUsuario, suscripcion.endpoint, suscripcion.keys.p256dh, suscripcion.keys.auth]
  );
}

async function eliminar(idUsuario) {
  await ejecutar('DELETE FROM suscripciones_push WHERE id_usuario = ?', [idUsuario]);
}

async function enviarAUsuario(idUsuario, payload) {
  if (!configurar()) {
    return;
  }
  const filas = await consultar(
    'SELECT endpoint, p256dh, auth FROM suscripciones_push WHERE id_usuario = ?',
    [idUsuario]
  );
  await Promise.all(
    filas.map(async (fila) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: fila.endpoint,
            keys: { p256dh: fila.p256dh, auth: fila.auth }
          },
          JSON.stringify(payload)
        );
      } catch (error) {
        if (error.statusCode === 404 || error.statusCode === 410) {
          await ejecutar('DELETE FROM suscripciones_push WHERE endpoint = ?', [fila.endpoint]);
        }
      }
    })
  );
}

async function notificarFavorito({ idAnuncio, idAutor, idActor }) {
  if (!idAutor || idAutor === idActor) {
    return;
  }
  const filas = await consultar('SELECT titulo FROM anuncios WHERE id = ?', [idAnuncio]);
  const titulo = filas[0]?.titulo ?? 'tu anuncio';
  await enviarAUsuario(idAutor, {
    title: 'Nuevo favorito',
    body: `Alguien ha guardado «${titulo}» en favoritos.`,
    url: `/tabs/anuncios/${idAnuncio}`
  });
}

async function notificarMensaje(idConversacion, idEmisor) {
  const filas = await consultar(
    `SELECT c.id_comprador, c.id_anuncio, a.id_autor
       FROM conversaciones c
       JOIN anuncios a ON a.id = c.id_anuncio
      WHERE c.id = ?`,
    [idConversacion]
  );
  if (filas.length === 0) {
    return;
  }
  const conversacion = filas[0];
  const destinatario = conversacion.id_comprador === idEmisor ? conversacion.id_autor : conversacion.id_comprador;
  await enviarAUsuario(destinatario, {
    title: 'Nuevo mensaje',
    body: 'Tienes un mensaje nuevo en Clasify.',
    url: `/tabs/mensajes/${idConversacion}`
  });
}

async function notificarValoracion({ idValorador, idValorado }) {
  if (!idValorador || idValorador === idValorado) {
    return;
  }
  await enviarAUsuario(idValorado, {
    title: 'Nueva valoración',
    body: 'Has recibido una valoración nueva.',
    url: `/tabs/usuarios/${idValorador}`
  });
}

module.exports = {
  guardar,
  eliminar,
  enviarAUsuario,
  notificarFavorito,
  notificarMensaje,
  notificarValoracion
};
