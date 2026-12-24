# Configuración de Email (SMTP)

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Configuración general** → **Mensajería y notificaciones**  
> **¿Quién lo usa?:** Dueños y encargados  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Hoy es la sección **Mensajería y notificaciones** de la Configuración general:

1. **Email:** las facturas y los avisos ya salen por mail sin configurar nada. Los datos del servidor de correo (SMTP) los carga soporte.
2. **Avisos para vos:** qué te cuenta El Buchón por Telegram.
3. **Mensajes para tus clientes:** qué WhatsApp se manda en cada situación.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Configuración General** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol). Para los mensajes de WhatsApp hace falta también **Campañas CRM** (solapa **Crm**).
- Para recibir los avisos, tener [conectado tu Telegram](/user-guide/buchon-bot).

---

## 🎨 Botones y Campos: ¿Qué es cada cosa?

| Campo / Botón | ¿Dónde está? | ¿Qué hace al completar / tocar? |
|---|---|---|
| 🔔 **Alertas del Buchón** | Más abajo en la sección | Cada tilde es un aviso: cierre de caja, mesa eliminada, stock mínimo y otros. |
| 💬 **Administrar templates de WhatsApp** | Templates por situación | Elige qué mensaje sale en cada situación, por ejemplo una reserva confirmada. |
| 💾 **Guardar los cambios** | Abajo | Guarda toda la sección. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Que los mails salgan desde tu dominio
1. Pedíselo a soporte: esos datos no los ves en tu pantalla.
2. Tené a mano la dirección desde la que querés mandar, por ejemplo una de tu propio dominio.

### Paso 2: Elegir los avisos que te llegan
1. Bajá a **Alertas del Buchón**.
2. Tildá los que te sirven, por ejemplo **Notifica cierre de caja**.
3. Tocá **Guardar los cambios**.

### Paso 3: Elegir los mensajes de WhatsApp
1. En **Templates por situación**, tocá **Administrar templates de WhatsApp**.
2. En la situación que quieras, tocá **Configurar**.
3. Elegí el mensaje y guardá.

✅ **Quedó bien si:** la situación muestra el nombre del mensaje en vez de **sin configurar**.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Un cliente no recibe la factura. | El mail está mal cargado. | Corregilo en [Clientes](/user-guide/clientes) y mandala de nuevo desde [Tickets Fiscales](/user-guide/tickets-fiscales). |
| «La integración con el bot no está configurada.» | Falta conectar WhatsApp. | Pedíselo a soporte. |
| No te llega ningún aviso. | Falta conectar tu Telegram o tildar el aviso. | Seguí el Paso 2 y revisá [Buchón Bot](/user-guide/buchon-bot). |
