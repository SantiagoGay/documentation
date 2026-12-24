# Instrumentos de Pago Manual

> **Ubicación en el sistema:** Menú principal → **Configuración** → **Tablas del Sistema** → **Medios de cobro**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Hoy esta pantalla se llama **Medios de cobro**. Acá elegís con qué se puede cobrar a mano (efectivo, tarjetas, transferencia) y con qué pagás a proveedores. El QR, el link y la terminal integrada no van acá: se activan en [Configuración › Cobros](/user-guide/configuracion-procesadores).

---

## Requisitos Previos

- Tener el permiso **Configuración de Cobros** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol), con la acción de configurar.

---

## Guía de Uso

### Activar un medio

Los más comunes ya están cargados. Al empezar vienen activos solo **Efectivo**, **Tarjeta Visa**, **Tarjeta Visa Débito** y **Transferencia**.

1. En la solapa **Para cobrar**, buscá el medio.
2. Tildá **Activo**. Se guarda solo.

✅ **Quedó bien si:** el medio aparece entre las opciones al cobrar una mesa.

### Agregar un nuevo instrumento de pago

1. Tocá **Agregar medio personalizado**.
2. Escribí el **Nombre**.
3. En **¿Qué es?**, elegí la opción que corresponde.
4. Tocá **Guardar**.

### Editar un instrumento existente

1. Cambiá lo que necesites en su fila. Se guarda solo.
2. Para la comisión, la acreditación o una imagen propia, tocá el engranaje.

### Elegir qué medios van a la caja

La columna **Va a la caja** decide si el cobro figura en el arqueo y pide caja abierta:

- **Como el cajón:** va solo si está tildado **Abre cajón**.
- **Sí** o **No:** para las excepciones.

⚠️ **Ojo:** solo **Efectivo** suma en la plata que tiene que haber en la caja. No uses Efectivo para cobros con tarjeta o transferencia: te va a dar faltante.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Agregar medio personalizado** | Crea un medio que no está en la lista. |
| **Activo** | Muestra u oculta el medio al cobrar. |
| **Abre cajón** | Abre el cajón de la plata al cobrar con ese medio. |
| **Va a la caja** | Decide si el cobro entra en el arqueo. |
| **Fiscal** | Factura directo al cobrar con ese medio. |
| **Proveedores** | Permite usarlo para pagarles. Los elegidos se ven en **Para pagar proveedores**. |
| **Borrar** (tacho) | Elimina un medio que nunca se usó. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| El cajero no ve un medio al cobrar. | Tildá **Activo** en su fila. |
| Dice **Tiene … cobros registrados. Desactivalo en vez de borrarlo.** | Un medio ya usado no se borra. Destildá **Activo**. |
| Dice **Elegí qué es este medio de cobro.** | Falta elegir una opción en **¿Qué es?**. |
| No podés desactivar **Efectivo** ni cambiar si va a la caja. | Es así: Efectivo siempre está activo y siempre va a la caja. |
