'use strict';

const request = require('supertest');
const app = require('../src/app');
const { pool, consultar } = require('../src/db/pool');
const { prepararBaseDePruebas, limpiarTablas } = require('./ayudaBaseDeDatos');

const SUSCRIPCION = {
  endpoint: 'https://example.com/push/test-endpoint',
  keys: {
    p256dh: 'clave-p256dh-de-prueba',
    auth: 'clave-auth-de-prueba'
  }
};

let token;

async function registrar() {
  const respuesta = await request(app)
    .post('/clasify_api/auth/register')
    .send({ email: 'push@example.com', nombre: 'Push Test', password: 'Clasify123!' });
  token = respuesta.body.datos.token;
}

beforeAll(async () => {
  await prepararBaseDePruebas();
});

beforeEach(async () => {
  await limpiarTablas();
  await registrar();
});

afterAll(async () => {
  await pool.end();
});

describe('suscripciones push', () => {
  test('sin token devuelve 401', async () => {
    const respuesta = await request(app)
      .post('/clasify_api/usuarios/me/push-suscripciones')
      .send({ suscripcion: SUSCRIPCION });

    expect(respuesta.status).toBe(401);
  });

  test('guarda una suscripción válida', async () => {
    const respuesta = await request(app)
      .post('/clasify_api/usuarios/me/push-suscripciones')
      .set('Authorization', `Bearer ${token}`)
      .send({ suscripcion: SUSCRIPCION });

    expect(respuesta.status).toBe(201);
    expect(respuesta.body.datos.suscrito).toBe(true);

    const filas = await consultar(
      'SELECT endpoint FROM suscripciones_push WHERE endpoint = ?',
      [SUSCRIPCION.endpoint]
    );
    expect(filas).toHaveLength(1);
  });

  test('rechaza una suscripción incompleta', async () => {
    const respuesta = await request(app)
      .post('/clasify_api/usuarios/me/push-suscripciones')
      .set('Authorization', `Bearer ${token}`)
      .send({ suscripcion: { endpoint: 'https://example.com/incompleta' } });

    expect(respuesta.status).toBe(400);
    expect(respuesta.body.error.codigo).toBe('VALIDACION');
  });

  test('elimina la suscripción del usuario', async () => {
    await request(app)
      .post('/clasify_api/usuarios/me/push-suscripciones')
      .set('Authorization', `Bearer ${token}`)
      .send({ suscripcion: SUSCRIPCION });

    const respuesta = await request(app)
      .delete('/clasify_api/usuarios/me/push-suscripciones')
      .set('Authorization', `Bearer ${token}`);

    expect(respuesta.status).toBe(204);
    const filas = await consultar('SELECT id FROM suscripciones_push', []);
    expect(filas).toHaveLength(0);
  });
});
