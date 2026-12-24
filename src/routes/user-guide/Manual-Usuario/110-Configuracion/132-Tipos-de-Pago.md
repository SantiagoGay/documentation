# Tipos de Pago

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Tablas del Sistema** → **Medios de cobro**  
> **¿Quién lo usa?:** Administradores  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Hoy esta pantalla se llama **Medios de cobro**. Acá elegís con qué se puede cobrar en la caja (ejemplo: *Efectivo, Tarjeta Visa, Transferencia*):

1. **Configuración de medios de cobro:** Los más comunes ya están cargados: solo hay que activarlos.
2. **Pagos a proveedores:** También elegís con qué medios les pagás.

QR, link de pago y terminal integrada no van acá: se activan en [Configuración de Procesadores](/user-guide/configuracion-procesadores).

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Configuración de Cobros** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ☑️ **Activo** | En la fila | Muestra u oculta el medio al cobrar. Se guarda solo. |
| 💵 **Va a la caja** | En la fila | Decide si el cobro figura en el arqueo y pide caja abierta. **Como el cajón** quiere decir: solo si está tildado **Abre cajón**. |
| 🚚 **Proveedores** | En la fila | Permite usarlo para pagar a proveedores. |
| ➕ **Agregar medio personalizado** | Arriba | Crea un medio que no está en la lista. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Activar un medio
1. En la solapa **Para cobrar**, buscá el medio.
2. Tildá **Activo**.

✅ **Quedó bien si:** el medio aparece entre las opciones al cobrar.

### Paso 2: Registrar una opción de cobro que no está
1. Tocá **Agregar medio personalizado**.
2. Escribí el **Nombre** (ejemplo: *Voucher Empresa X*).
3. En **¿Qué es?**, elegí la opción que corresponde.
4. Tocá **Guardar**.

⚠️ **Ojo:** solo **Efectivo** suma en la plata que tiene que haber en la caja. Si cobrás una tarjeta o una transferencia como Efectivo, el arqueo te da faltante.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| El cajero no ve el medio de pago en la pantalla de cobro. | No está activo. | Tildá **Activo** en la solapa **Para cobrar**. |
| No podés borrar un medio: «Tiene … cobros registrados». | Ya se usó para cobrar. | Destildá **Activo**. |
| No podés cambiar **Va a la caja** en Efectivo. | El efectivo siempre va a la caja. | Dejalo así. |
