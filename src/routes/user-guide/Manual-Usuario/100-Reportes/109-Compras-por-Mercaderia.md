# Compras por Mercadería

> **Ubicación en el sistema:** Menú principal → **Reportes** → **Gastos y Compras** → **Compras por Mercadería**  
> **Perfil de usuario:** Dueños, encargados y auditores  

---

## ¿Qué es y para qué sirve esta pantalla?

Muestra cuánto compraste de cada mercadería, cuánto gastaste y a qué precio por unidad. La palabra «Mercadería» cambia según cómo la llames en Compras.

Para saber cuánta materia prima **tendrías que haber usado** según lo que vendiste, está **Consumo de Materias Primas** (Paso 3).

---

## Requisitos para empezar a usarlo

- Tener el permiso **Reportes Premium** (solapa **Reportes**) en [Permisos por Rol](/user-guide/permisos-por-rol) y el módulo de compras activo.
- Que las compras tengan el precio cargado y estén marcadas como recibidas: [Flujo de Compras](/user-guide/flujo-de-compras).
- Para el consumo, tener cargadas las [Recetas](/user-guide/recetas).

---

## Botones, Filtros y Métricas: ¿Qué es cada cosa?

| Elemento / Filtro | Ubicación | Función |
|---|---|---|
| **Ordenar** | Izquierda | Por **Precio** (lo que más plata llevó) o por **Cantidad**. |
| **Seleccione Producto** | Izquierda | Muestra una sola mercadería. |
| **Fechas, con su hora** | Izquierda | El período. De entrada muestra los últimos 6 días. |
| **Filtrar** | Izquierda | Aplica lo elegido. |
| **UM Stock** | Tabla | La unidad en que contás esa mercadería. |
| **Cantidad Recibida** | Tabla | Lo que entró de verdad. |
| **Costo** | Tabla | Lo que gastaste en total. |
| **$/Unitario** | Tabla | Lo que pagaste por unidad. |
| **$/Unitario c/ Desperdicio** | Tabla | Lo que te sale la unidad que podés usar. |
| **Cant x Día** / **Costo x Día** | Tabla | Cuánto entra y cuánto gastás por día. |

Este reporte no filtra por rubro ni por proveedor, y no se exporta.

---

## Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Ver en qué se fue la plata
1. Entrá a **Reportes** → **Gastos y Compras** → **Compras por Mercadería**.
2. En **Ordenar**, elegí **Precio**.
3. Elegí las fechas y tocá **Filtrar**.

✅ **Quedó bien si:** arriba dice **Total de Compras en N días** con los días que elegiste.

### Paso 2: Comparar precios entre fechas y proveedores
1. Entrá a **Reportes** → **Gastos y Compras** → **Precios de compra**: [cómo se usa](/user-guide/historial-de-compras).
2. Compará siempre **Costo unitario**: el precio de compra cambia según el envase.

### Paso 3: Descubrir faltantes
1. Entrá a **Reportes** → **Rentabilidad** → **Consumo de Materias Primas**.
2. Elegí las fechas, con su hora, y tocá **Filtrar**. Para bajarlo, tocá **Descargar Excel**.
3. Contá lo que hay de verdad de una materia prima y calculá cuánto gastaste.
4. Si gastaste más de lo que dice el reporte, buscá la causa: recetas mal cargadas, [desperdicios](/user-guide/desperdicios) sin anotar o faltantes.

Es un cálculo por receta: no ve lo que se tiró, se rompió o se llevaron.

---

## Consejos de Gestión y Buenas Prácticas

- **Aumentos:** cuando sube un insumo importante, revisá [cuánto te deja](/user-guide/rentabilidad-subproductos) cada plato que lo lleva.

---

## ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| Situación | Causa Posible | Solución |
|---|---|---|
| Falta una compra en la tabla. | No tiene precio, o nadie marcó que llegó. | Completá el precio en la [orden de compra](/user-guide/todas-las-ordenes-compra) y recibila. |
| Una mercadería sale repetida. | Está cargada dos veces con distinto nombre. | Unificala en [Mercaderías](/user-guide/mercaderias). |
| El costo unitario es altísimo o muy bajo. | Se puso el precio de una unidad en vez del total, o al revés. | Corregilo en la [orden de compra](/user-guide/todas-las-ordenes-compra). |
| En Consumo, escribís un nombre y no filtra. | Hoy ese filtro no funciona. | Bajá el Excel y buscá ahí. |
| En Consumo falta una materia prima. | Ningún producto vendido la tiene en su receta. | Sumala a la [receta](/user-guide/recetas). |
