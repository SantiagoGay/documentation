# Módulo Delivery (Pedidos Online)

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Configuración general** → **Delivery y pedidos online**  
> **¿Quién lo usa?:** Dueños y encargados  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Acá configurás tu carta online (pedimelo.online):

1. **Tu carta:** el link y el QR para tus clientes.
2. **Los pedidos:** cuándo los recibís y si van directo a cocina.
3. **El envío:** cuánto cobrás por kilómetro.

---

## 🔑 Requisitos para empezar a usarlo

- Que tu organización tenga el módulo de delivery. Lo activa soporte.
- Tener el permiso **Delivery** (solapa **Ventas**), con la acción **configurar**, en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Campos: ¿Qué es cada cosa?

| Campo / Botón | ¿Dónde está? | ¿Qué hace al completar / tocar? |
|---|---|---|
| 🔗 **Link de tu carta** | Tu carta online | **Copiar** para mandarlo, **Ver QR** para imprimirlo. |
| 🛒 **Modo del catálogo online** | Pedidos online | **Solo Menú** muestra la carta; **Activar Pedidos Online** deja comprar. |
| 🟢 **Delivery abierto** | Pedidos online | Tildado, recibís pedidos. Destildado, tus clientes ven que no se aceptan. |
| 🕐 **Horario y fechas de atención** | Pedidos online | El horario que ven tus clientes. |
| 👨‍🍳 **Cómo entran las comandas que piden tus clientes** | Pedidos online | **Pendientes**: alguien del local las confirma. **Aprobadas**: van directo a cocina. |
| 🛵 **Valor por Km.** | Entrega y cobertura | Lo que cobrás de envío por kilómetro. |
| ⏱️ **Tiempo promedio de demora (segundos)** | Entrega y cobertura | 40 minutos son 2400. |
| 👤 **Mozo donde irán ventas por delivery** | Entrega y cobertura | El mozo al que quedan asignadas esas ventas. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Empezar a recibir pedidos
1. En **Modo del catálogo online**, elegí **Activar Pedidos Online**.
2. Tildá **Delivery abierto** y completá **Horario y fechas de atención**.
3. En **Mozo donde irán ventas por delivery**, elegí un mozo activo.
4. Tocá **Guardar los cambios**.

✅ **Quedó bien si:** al abrir el link de tu carta, los productos tienen el botón para comprar.

### Paso 2: Cobrar el envío
1. En **Valor por Km.**, poné cuánto cobrás por kilómetro.
2. Completá la demora en segundos.
3. Tocá **Guardar los cambios**.

Con varias sucursales, el envío, el radio y el monto mínimo se ajustan en **Configuración general** → **Sucursales**.

### Paso 3: Dejar de recibir pedidos por un rato
1. Destildá **Delivery abierto** y tocá **Guardar los cambios**.

⚠️ **Ojo:** cuando se pase el apuro, volvé a tildarlo. No se prende solo.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| La carta se ve pero no deja comprar. | Está en **Solo Menú (sin botones para comprar)**. | Elegí **Activar Pedidos Online**. |
| Los clientes ven que no se aceptan pedidos. | **Delivery abierto** está destildado. | Tildalo y guardá. |
| Un pedido aparece en **Sin mozo**. | El mozo elegido está inactivo. | Elegí un mozo activo. |
| El costo de envío no se calcula. | Falta el valor por km o la ubicación del local. | Cargá **Latitud** y **Longitud** en [Organización](/user-guide/config-del-comercio), o en **Sucursales** si tenés varias. |
