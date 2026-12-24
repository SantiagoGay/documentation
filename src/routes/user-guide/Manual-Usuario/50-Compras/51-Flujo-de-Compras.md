# Flujo de Compras

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Mis pendientes** y **Comprar**  
> **¿Quién lo usa?:** Quien pide, quien compra, quien recibe y quien paga  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

El camino completo de una compra, de lo que falta a lo que se paga. No es una pantalla sola: cada paso tiene la suya, y **Mis pendientes** te dice qué está esperando que hagas.

| Qué compraste | Qué hacés |
|---|---|
| Luz, alquiler, flete, sueldo, una compra chica | [Cargás el gasto](/user-guide/gasto-manual) y listo |
| Mercadería que contás en el stock | El circuito completo de abajo |

⚠️ **Ojo:** el stock sube al **recibir** la orden de compra. Un gasto suelto no suma stock.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Compras** (solapa **Operaciones**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Cada persona ve solo los pasos que su rol puede hacer.

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Columna | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 📌 **Mis pendientes** | Compras y pagos | Muestra una tarjeta por cada cosa que espera algo tuyo. Tocá **Ver**. |
| ➡️ **Qué sigue** | Columna de **Órdenes de compra** | Trae el botón del próximo paso: autorizar, enviar, recibir, cargar el gasto o pagar. |
| 🚚 **Recibir** | **Comprar** → **Recibir mercadería** | Carga lo que llegó de una orden. |
| ✅ **Sí, llegó todo** | Al recibir | Suma al stock **lo que pediste**, sin revisar cantidades. |
| 💾 **Guardar y cargar el gasto** | Al recibir | Guarda lo que llegó y abre el gasto, ya unido a la orden. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Pedir y ordenar
1. Quien necesita algo lo anota en [Pedir Mercadería](/user-guide/pedir-mercaderia). Este paso es opcional.
2. Quien compra [crea la orden](/user-guide/crear-orden-compra) y se la manda al proveedor.

### Paso 2: Recibir la mercadería
1. Contá lo que llegó antes de tocar nada.
2. Entrá a **Compras y pagos** → **Comprar** → **Recibir mercadería**, buscá la orden y tocá **Recibir**.
3. Si está todo, tocá **Sí, llegó todo** y terminaste.
4. Si no, corregí **Llegó** en cada producto, en la unidad que dice al lado. Lo que no vino va en 0.
5. Tocá **Guardar recepción**, o **Guardar y cargar el gasto** si tenés la factura en la mano.

✅ **Quedó bien si:** dice «llegó todo lo pedido» y el stock subió esa cantidad.

⚠️ **Ojo:** si falta algo, no uses **Sí, llegó todo**: suma lo que pediste, no lo que contaste.

### Paso 3: Cargar lo que llega otro día
1. Abrí la misma orden y tocá **Recepción**, arriba de todo.
2. En **Llegó** (o **ahora llegaron…**), dejá solo lo que entró hoy. Viene cargado con lo que falta.
3. Tocá **Guardar recepción**.

### Paso 4: Cargar el gasto y pagar
1. Si no cargaste la factura al recibir, hacelo desde la orden, con el botón de **Qué sigue**.
2. Si no la pagaste en el momento, pagala desde [Pagar](/user-guide/pagos-egresos).

### Paso 5: Mostrar los pasos que no aparecen en el menú
El menú muestra solo lo que tu organización usó en los últimos 12 meses.

1. En **Mis pendientes**, tocá **Ver todos los pasos de compras**, al pie.
2. Tildá **Ver todos los pasos de compras, aunque no los use** y guardá.

Hace falta permiso para editar la configuración.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Cargaste la factura y el stock no subió. | Un gasto suelto no suma stock. | Usá la orden y recibila con el paso 2. |
| Recibiste 2 cajas y sumó 2 botellas. | La **Equivalencia** quedó en 1. | Corregila en [Mercaderías](/user-guide/mercaderias) y [contá](/user-guide/stock-mercaderias). |
| «…no está bajo control de stock». | Se recibió, pero ese producto no se cuenta. | [Sumalo al stock](/user-guide/stock-mercaderias) con lo que hay hoy. |
| Cargaste más de lo que llegó. | La recepción solo suma. | [Contá](/user-guide/stock-mercaderias) el producto. |
| Llegó algo que no pediste. | No estaba en la orden. | Tocá **Llegó algo que no estaba en la orden** y cargalo. |
| La orden sigue pidiendo el gasto. | La factura se cargó suelta. | Abrí el gasto, tocá **Más** → **Vincular con una orden de compra**. |
