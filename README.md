# Sistema Distribuido: Gestión de Países (Agencia de Viajes) y Telefonía IP (Asterisk)

Proyecto de **Aplicaciones Distribuidas** que integra una base de datos relacional (**MySQL 8.0**), una API REST en **Node.js + Express + Knex + Joi**, una vista web ejecutada en el **host** y un servidor de telefonía IP **Asterisk** contenedorizado con **PJSIP** y **RTP**, todo orquestado mediante **Docker Compose**.

---

## Arquitectura del sistema

* **`ad_db` (MySQL 8.0):** almacena los datos de la base `pedidosr` con migraciones y seeds ejecutados por el backend al iniciar, y persiste los datos en el volumen `mysql_data` con verificación de salud (`healthcheck`).
* **`ad_backend` (Node.js + Express + Knex + Joi):** expone la API REST en el puerto `3000`, valida entradas con Joi (`400`), habilita CORS y responde `503 Service Unavailable` si no hay conexión con MySQL.
* **Vista Frontend (Host):** interfaz web servida fuera de Docker (por ejemplo, en Live Server) que consume `http://localhost:3000/api/pais` para listar, crear, editar, eliminar (con confirmación), mostrar errores de validación y alertar cuando el servicio no está disponible.
* **`ad_asterisk` (Asterisk en contenedor):** gestiona el registro SIP y el audio bidireccional entre clientes softphone (`1001` y `2001`) sobre la red del proyecto y los puertos UDP publicados.

### Puertos publicados en el host

| Servicio / Componente | Puerto(s) | Protocolo | Uso |
| :--- | :--- | :--- | :--- |
| `ad_backend` | `3000` | TCP | API REST (`/api`, `/api/salud`, `/api/pais`)[cite: 2] |
| `ad_asterisk` | `5060` | UDP | Señalización SIP (PJSIP) |
| `ad_asterisk` | `10000-10099` | UDP | Tráfico de medios / audio RTP |
| Vista Frontend (Host) | Puerto local (ej. `55459`) | TCP / HTTP | Interfaz web servida en la máquina host |

---

## Requisitos previos

* **Docker Desktop** con soporte para `docker compose`.
* **MicroSIP** en el PC (extensión `1001`) y **Linphone** en el celular (extensión `2001`), conectados en la misma red local alcanzable desde el host (`192.168.18.212`).
* Editor o servidor local en el host (como **Live Server** en VS Code) para abrir la carpeta `frontend/`[cite: 2, 3].

---

## Puesta en marcha desde cero

1. **Clonar o ubicarse en el directorio del proyecto:**
   ```powershell
   cd C:\examen-ad