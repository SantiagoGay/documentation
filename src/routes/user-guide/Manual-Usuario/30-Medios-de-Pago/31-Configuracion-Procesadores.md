# Configuración de Procesadores de Pago

> **Ubicación en el sistema:** Menú principal → **Cobros electrónicos** → **Configuración › Cobros**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Hoy esta pantalla se llama **Configuración › Cobros**. Acá conectás las cuentas para cobrar con QR, link de pago o terminal, y elegís cuál se usa en cada caso.

---

## Requisitos Previos

- Tener el permiso **Configuración de Cobros** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol), con la acción de configurar.
- Tener una cuenta en MercadoPago, Payway o Banco Macro. La de MercadoPago la conecta solo el dueño.

---

## Guía de Uso

### Conectar MercadoPago

1. En **Cuentas conectadas**, junto a MercadoPago, tocá **Conectar**.
2. Tocá **Conectar con MercadoPago**.
3. Entrá con tu usuario de MercadoPago y autorizá. No hay que copiar claves.
4. Si te muestra varias cuentas, elegí una y tocá **Guardar elección**.

✅ **Quedó bien si:** al volver, la pantalla dice **Cuenta conectada**.

### Conectar Payway o Banco Macro

1. En **Cuentas conectadas**, tocá **Configurar** junto al nombre.
2. Cargá los datos que te dio la empresa. En Payway son el **Ambiente**, la **Public Key** y la **Secret Key**. Para cobrar de verdad, el ambiente es Producción.
3. Tocá **Guardar Configuración**.

✅ **Quedó bien si:** con Payway, dice **Credenciales guardadas y probadas: Payway respondió OK**.

### Activar y configurar un procesador de pago

Conectar la cuenta no alcanza: sin este paso no se cobra.

1. Tocá **Cambiar procesador por canal**.
2. Elegí el procesador en **Cobro con QR**, **Link de Pago** y **Terminal SmartPOS**.
3. Tocá **Guardar Configuración**.

✅ **Quedó bien si:** en **Procesador por canal**, el canal dice **Listo**.

### Desactivar un procesador de pago

1. Tocá **Cambiar procesador por canal**.
2. En el canal que no uses, elegí **Deshabilitado**.
3. Tocá **Guardar Configuración**. La cuenta sigue conectada.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Conectar** | Abre la conexión con MercadoPago. |
| **Configurar** | Abre los datos de Payway o Banco Macro. |
| **Cambiar procesador por canal** | Elige con qué se cobra el QR, el link y la terminal. |
| **Medios de cobro** | Lleva a los [medios que se cobran a mano](/user-guide/instrumentos-pago-manual). |
| **Terminales** | Lleva a las [terminales de Payway](/user-guide/terminales-payway). |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| Un canal dice **Sin asignar**. | Elegí el procesador en **Cambiar procesador por canal**. |
| No está **Conectar con MercadoPago**. | Solo la conecta el dueño. Pedíselo. |
| Payway rechazó las credenciales. | Copiá de nuevo la clave pública y la secreta, sin espacios. Tienen que ser las del ambiente elegido. |
| Los cobros con QR no suman en la caja. | Es normal: no son efectivo. Miralos en [Cobros](/user-guide/transacciones-de-cobro). |
