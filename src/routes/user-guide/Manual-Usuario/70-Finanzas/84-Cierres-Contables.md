# Cierres Contables

> **¿Dónde está en el sistema?:** Menú principal → **Finanzas** → **Cierres Contables**  
> **¿Quién lo usa?:** Encargados, Dueños y Contadores  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Juntás los gastos de un período, los trabás para que nadie los cambie y bajás los archivos para el contador. No tiene que ver con el [cierre de caja](/user-guide/arqueos-de-caja) y no toca las ventas.

---

## 🔑 Requisitos para empezar a usarlo

- Tener los permisos **Cierres Contables** y **AFIP** (los dos en la solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Usar factura electrónica: sin eso, la entrada no aparece.

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 📎 **Aplicar a un cierre** | En **Gastos**, barra de abajo | Mete en un cierre los gastos tildados. |
| 📚 **Libro IVA Compras** | En cada cierre | Baja el Excel para el contador. |
| 📄 **TXT comprobantes** y **TXT de alícuotas** | En cada cierre | Bajan los archivos para importar en ARCA. |
| ↩️ **Quitar del cierre** | Dentro del cierre | Suelta un gasto. Solo el dueño. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Armar el cierre
Se arma desde la lista de gastos, no desde acá.

1. Entrá a **Compras y pagos** → **Gastos y pagos** → **Gastos**.
2. Filtrá con **Desde** y **Hasta**, y tocá **Buscar**.
3. Tildá los gastos y tocá **Aplicar a un cierre**.
4. Escribí el **Nombre del cierre nuevo** (ejemplo: *Cierre de abril*) y tocá **Guardar**.

✅ **Quedó bien si:** dice «El cierre fue guardado correctamente» y cuántos gastos entraron.

⚠️ **Ojo:** entran solo los gastos que tildaste, no todo el mes.

### Paso 2: Bajar los archivos para el contador
1. En **Cierres Contables**, buscá el cierre.
2. Tocá **Libro IVA Compras**.
3. Si te los piden, bajá también los dos **TXT**.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| No podés editar un gasto. | Está en un cierre. | Lo corrige el dueño desde [Gastos](/user-guide/historial-de-gastos). |
| Falta un gasto en el Libro IVA. | No se tildó al armar el cierre. | El dueño lo tilda en **Gastos** y lo suma al cierre que ya existe. |
| Un gasto cerrado sigue a pagar. | El cierre no cambia lo que se debe. | Pagalo desde [Pagar](/user-guide/pagos-egresos). |
| Eliminaste un cierre. | **Eliminar** suelta todos sus gastos y no se deshace. | Volvé a armarlo. |
