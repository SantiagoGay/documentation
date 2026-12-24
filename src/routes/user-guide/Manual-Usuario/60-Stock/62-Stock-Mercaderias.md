# Stock de Mercaderías

> **¿Dónde está en el sistema?:** Menú principal → **Stock** → **Stock** (o **Inventario** → **Stock Mercaderías**)  
> **¿Quién lo usa?:** Depósito, Encargados y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Las mercaderías que tenés bajo control y cuánto hay de cada una. Acá se hacen las dos cosas que mantienen el stock bien: **sumar** una mercadería la primera vez y **contarla** cada tanto.

Si en **Stock** ves una sola opción, tenés la pantalla nueva. Si ves varias, la anterior.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Stock** (solapa **Operaciones**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener la [mercadería](/user-guide/mercaderias) creada, con la equivalencia bien puesta.

---

## 🎨 Botones y Filtros: ¿Qué es cada cosa?

| Botón / Filtro | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ➕ **Sumar al stock** | Pantalla nueva | Pone una mercadería bajo control. En la anterior, **Stockear Mercaderia**. |
| 🔢 **Contar** | Pantalla nueva | Deja el stock en lo que contaste. En la anterior, **Reinicializar**, en la fila. |
| 💾 **Guardar conteo** | Al sumar o contar | Confirma la cantidad. |
| 📉 **Editar nivel minimo de Stock** | Pantalla anterior, **Acciones** | Carga desde qué cantidad avisa que falta. |
| 🚫 **Dejar de controlar** | Pantalla nueva, **Más opciones** | Saca la mercadería del control. En la anterior, **Acciones** → **Cerrar**. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Sumar una mercadería al stock
1. Contá cuánto hay de verdad.
2. Tocá **Sumar al stock**, buscá la mercadería y tocala.
3. En **¿En qué depósito?**, elegí dónde está.
4. En **¿Cuánto hay ahora?**, escribí lo que contaste.
5. Tocá **Guardar conteo**.

✅ **Quedó bien si:** aparece «Listo: quedó en…» con la cantidad.

En la pantalla anterior: **Stockear Mercaderia**, elegí mercadería y depósito, poné cuánto hay y **Guardar**.

⚠️ **Ojo:** si un plato tiene [receta](/user-guide/recetas), sumá los ingredientes, no el plato.

### Paso 2: Contar todo el depósito
1. Tocá **Contar** y, si aparece, elegí el **Depósito**.
2. Poné cuánto hay de cada producto. Si viene en caja, van aparte las cajas cerradas y las sueltas.
3. Tocá **Revisar y confirmar** y mirá las diferencias.
4. Tocá **Confirmar ajuste** y confirmá.

✅ **Quedó bien si:** aparece «Stock ajustado». Lo que no contaste no se toca.

⚠️ **Ojo:** contá con el local cerrado. Lo que se vende entre que contás y confirmás no se resta.

### Paso 3: Contar un solo producto
1. Tocá el producto y después **Contar**.
2. Poné cuánto hay y tocá **Guardar conteo**.

En la pantalla anterior: **Reinicializar**, en la fila, y completá **Cantidad Actual en Stock**.

### Paso 4: Repetirlo una vez por semana
Contá los productos que más se mueven. Si uno siempre da distinto, buscá la causa en [Movimientos](/user-guide/movimientos-de-stock).

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Muestra saldo negativo. | Se vendió más de lo que figuraba. | [Recibí las compras](/user-guide/flujo-de-compras) que falten y después contá. Cargar la factura sola no lo corrige. |
| Recibiste 2 cajas y sumó 2. | La **Equivalencia** quedó en 1. | Corregila en [Mercaderías](/user-guide/mercaderias) y contá. |
| Contaste mal y ya confirmaste. | Un conteo no se deshace. | Contá ese producto de nuevo. |
| **Confirmar ajuste** está apagado. | Te falta el permiso para ajustar el stock. | Pedíselo al dueño. |
