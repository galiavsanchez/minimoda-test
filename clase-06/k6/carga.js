// Clase 6 · Prueba de carga de GET /productos/buscar (q=remera)
// Se corre SOLO contra la API en tu compu: http://localhost:4000
// Uso:  k6 run -e VUS=1 carga.js   |   k6 run -e VUS=5 carga.js   |   k6 run -e VUS=20 carga.js

// 1. Módulos: solo los de k6 (nada de axios ni módulos de Node.js)
import http from 'k6/http';
import { check, sleep } from 'k6';

// 2. Dirección de la API por variable de entorno, con localhost por defecto
const BASE_URL = __ENV.BASE_URL || 'http://localhost:4000';

// 3. Cantidad de usuarios virtuales por variable de entorno (-e VUS=...), 20 por defecto
const VUS = Number(__ENV.VUS || 20);

export const options = {
  // 4. Perfil: rampa de 10 s, 30 s sostenidos y bajada de 5 s
  stages: [
    { duration: '10s', target: VUS }, // sube de 0 a VUS usuarios
    { duration: '30s', target: VUS }, // se mantiene en VUS usuarios
    { duration: '5s', target: 0 },    // baja a 0
  ],
  // 5. Umbrales: el criterio de aprobado de toda la corrida
  thresholds: {
    http_req_failed: ['rate<0.01'],   // menos de 1 % de errores
    http_req_duration: ['p(95)<300'], // p95 menor a 300 ms (contrato: paths./productos/buscar.get.description)
  },
};

export default function () {
  // 6. Lo que hace cada usuario: buscar «remera»
  const res = http.get(`${BASE_URL}/productos/buscar?q=remera`);

  // 7. Checks: las mismas dos aserciones de la colección
  check(res, {
    'estado 200': (r) => r.status === 200,
    'productos es una lista': (r) => {
      try {
        return Array.isArray(r.json('productos'));
      } catch (e) {
        return false;
      }
    },
  });

  // 8. Pausa de 1 s entre búsquedas
  sleep(1);
}
