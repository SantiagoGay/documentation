# Mapa de Mesas

> **Ubicación en el sistema:** Menú principal → **Ventas** → **Operación Diaria** → **Mapa de Mesas**  
> **Usuarios habilitados:** Mozos, Cajeros, Adicionistas y Encargados

---

## Descripción General

Ves el salón dibujado, con cada mesa en su lugar y su estado por color. Si usás **Salón (nuevo)**, esta opción no aparece en el menú: el plano está adentro de esa pantalla, en **Plano**.

---

## Requisitos Previos

- Tener el permiso **Mapa de Salón** (solapa **Ventas**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener el plano armado. De fábrica, lo arman el encargado y el dueño.

---

## Guía de Uso

### Monitorear el estado del salón

Mirá el color de cada mesa:

- Gris: libre.
- Azul: abierta.
- Naranja: ya le salió algún plato de la cocina.
- Dorado: cerrada, falta cobrar.
- Verde: cobrada, falta el **Checkout**.

Si hay una reserva próxima, el lugar muestra la hora.

### Abrir una mesa desde el mapa

1. Tocá un lugar libre.
2. Si pregunta **¿Qué Mozo abre la Mesa?**, elegí el mozo.
3. Si pide los cubiertos, poné cuántos son.

✅ **Quedó bien si:** se abre la mesa con el nombre de ese lugar, lista para cargar el pedido.

### Armar el plano

1. Tocá el engranaje.
2. Tocá **Desbloquear plano**.
3. Agregá con **Nuevo Sector** o **Nueva Mesa**, o arrastrá las mesas que ya están.
4. Tocá **Bloquear plano**.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Engranaje** | Cambia de sector, busca una mesa por número o cliente, y desbloquea el plano. |
| **Mesa Libre** | Al tocarla, se abre. |
| **Mesa Ocupada** | Al tocarla, entrás a la misma pantalla que en el [Salón de Ventas](/user-guide/salon-de-ventas): comandás, cobrás y hacés el Checkout. |
| **Nuevo Sector / Nueva Mesa** | Agregan al plano. Aparecen con el plano desbloqueado. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| No aparecen mesas en el plano. | Tocá el engranaje y elegí otro sector. Si están todos vacíos, falta armar el plano. |
| Los clientes se fueron y la mesa sigue en verde. | Está cobrada, pero no se terminó. Entrá y tocá **Checkout**. No la anules: borrarías la venta y sus cobros. |
| Dice **No hay Mozo activo para asignar a la Mesa**. | Revisá en [Mozos](/user-guide/mozos) que haya un mozo activo para tu usuario. |
