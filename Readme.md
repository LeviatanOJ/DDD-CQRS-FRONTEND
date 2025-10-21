# 🧠 Prueba Técnica — DDD/CQRS (NestJS + Kafka + Gateway + React Native/Expo)

Proyecto completo con arquitectura **DDD/CQRS** usando **NestJS**, **Kafka** y **PostgreSQL** en el backend, más una **app móvil** en **React Native (Expo)** que consume el Gateway mediante **HTTP → HTTPS (Cloudflare Tunnel)**.

---

## ⚙️ Tecnologías principales

| Capa                | Tecnología                       | Descripción                                                      |
| ------------------- | -------------------------------- | ---------------------------------------------------------------- |
| **Infraestructura** | Docker Compose                   | Levanta Kafka, Postgres, y los microservicios                    |
| **Backend**         | NestJS (Command, Query, Gateway) | Implementa CQRS + DDD con comunicación vía Kafka                 |
| **Frontend**        | React Native + Expo              | Interfaz móvil para CRUD de usuarios                             |
| **Comunicaciones**  | Cloudflare Tunnel                | Convierte HTTP local del Gateway a HTTPS (necesario para iPhone) |

---

## 🧩 Requisitos previos

- Docker Desktop
- Node.js **v20+**
- App **Expo Go** instalada en tu iPhone
- **cloudflared** instalado (para HTTPS):

  ```bash
  winget install Cloudflare.cloudflared
  ```

---

## 🚀 1. Levantar el backend

Desde la raíz del proyecto (donde está `docker-compose.yml`):

```bash
docker compose up -d
```

Esto levanta:

- PostgreSQL (write)
- PostgreSQL (read)
- Kafka + Zookeeper
- Command Service (NestJS)
- Query Service (NestJS)
- Gateway Service (NestJS)

Verifica que el Gateway responda:

```bash
curl http://localhost:3000/health
```

---

## 🔒 2. Exponer Gateway por HTTPS (requisito para iPhone/Expo Go)

En una nueva terminal:

```bash
cloudflared tunnel --url http://localhost:3000
```

Se mostrará una URL como:

```
https://xxxxx.trycloudflare.com
```

> **No cierres** esa terminal mientras trabajas.  
> Si se cierra, el túnel y la URL dejarán de funcionar.

---

## 📱 3. Frontend móvil (React Native + Expo)

### 3.1 Estructura

```
frontend/
  app/
    _layout.tsx
    users/
      ListScreen.tsx
      DetailScreen.tsx
      FormScreen.tsx
  shared/
    api/
      client.ts
      users.ts
    types/
      user.ts
    state/
      query.ts
  App.tsx
  app.config.ts
  .env
```

---

### 3.2 Variables de entorno

Crea el archivo `frontend/.env` con la URL de tu túnel HTTPS:

```
BASE_URL=https://xxxxx.trycloudflare.com
```

---

### 3.3 Configuración de Expo

Archivo `frontend/app.config.ts`:

```ts
import "dotenv/config";

export default {
  expo: {
    name: "DDD-CQRS",
    slug: "DDD-CQRS",
    extra: {
      BASE_URL: process.env.BASE_URL,
    },
  },
};
```

---

### 3.4 Instalación de dependencias

Desde la carpeta `frontend`:

```bash
npm install
npm i @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
npm i axios @tanstack/react-query
npx expo install expo-constants
```

---

### 3.5 Ejecución del frontend

```bash
npx expo start --tunnel
```

- Se abrirá el **Metro Bundler** con un código **QR**
- Escanéalo desde **Expo Go** en tu iPhone
- La app usará la variable `BASE_URL` de `.env`

---

## 🌐 4. Endpoints usados por la app

| Método | Endpoint                                  | Descripción        |
| ------ | ----------------------------------------- | ------------------ |
| GET    | `/users?text=&status=&page=1&pageSize=10` | Listar usuarios    |
| GET    | `/users/:id`                              | Consultar usuario  |
| POST   | `/users` o `/users/:id`                   | Crear usuario      |
| PATCH  | `/users/:id`                              | Actualizar usuario |
| DELETE | `/users/:id`                              | Eliminar usuario   |

> Los usuarios con `deleted=true` son filtrados en la app (no se muestran en la lista).

---

## 🧠 5. Scripts útiles

Puedes agregar estos scripts en `frontend/package.json`:

```json
{
  "scripts": {
    "start:tunnel": "cloudflared tunnel --url http://localhost:3000",
    "start:expo": "expo start --tunnel",
    "start:clean": "expo start --tunnel -c"
  }
}
```

---

## 🩺 6. Problemas comunes

| Error                         | Causa                                      | Solución                                           |
| ----------------------------- | ------------------------------------------ | -------------------------------------------------- |
| `Network Error`               | Gateway expuesto solo por HTTP             | Usa la URL `trycloudflare.com` (HTTPS)             |
| `>> BASE_URL = @env:BASE_URL` | Expo no leyó `.env`                        | Revisa `app.config.ts` y corre `npx expo start -c` |
| `No QueryClient set`          | Falta `QueryClientProvider`                | Verifica `App.tsx`                                 |
| `Couldn't register navigator` | Falta o duplicado de `NavigationContainer` | Debe estar solo en `app/_layout.tsx`               |
| `Worklets/Reanimated`         | Versiones incompatibles en Expo Go         | No uses Reanimated/Moti en este entorno            |

---

## 🧪 9. Flujo de prueba E2E

1. `docker compose up -d`
2. `cloudflared tunnel --url http://localhost:3000`
3. Copiar URL HTTPS → pegar en `frontend/.env`
4. `cd frontend && npx expo start --tunnel`
5. Escanear QR con **Expo Go**
6. Probar CRUD de usuarios:
   - Crear → Esperar proyección → Listar
   - Editar / Eliminar → Refresca automáticamente

---

## ✅ 11. Resumen

- Backend completo → `docker compose up -d`
- Gateway HTTPS → `cloudflared tunnel --url http://localhost:3000`
- Frontend → `cd frontend && npx expo start --tunnel`
- App móvil → Escanear QR en **Expo Go**

---
