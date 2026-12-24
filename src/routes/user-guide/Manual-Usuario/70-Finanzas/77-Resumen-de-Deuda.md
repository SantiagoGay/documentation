# Resumen de Deuda

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Consultar** → **Deuda con proveedores**  
> **¿Quién lo usa?:** Encargados, Administración y Dueños  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Cuánto le debés a cada proveedor y desde cuándo. En el menú se llama **Deuda con proveedores**. Es para mirar: se paga desde [Pagar](/user-guide/pagos-egresos).

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Gastos** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Filtros: ¿Qué es cada cosa?

| Botón / Filtro | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| 🔴 **Debe** | Columna de la tabla | En rojo, le debés. En verde, tenés saldo a favor. |
| 📆 **0-30 / 31-60 / 61-90 / Más de 90** | Columnas de la tabla | Hace cuántos días venció cada parte. |
| 📊 **Exportar** | Arriba | Baja la lista a Excel. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Consultar cuánto se le debe a un proveedor
1. Mirá el total, arriba de todo.
2. Buscá al proveedor en la tabla y mirá **Debe**.
3. Tocá su nombre para ver los gastos sin pagar.

### Paso 2: Ver la cuenta corriente completa
1. Entrá a [Proveedores](/user-guide/proveedores) y tocá **Ver proveedor**.
2. Tocá **Cuenta corriente**: muestra **Saldo a pagar**, **Vencido**, **Próximos 7 días** y **Saldo a favor**.
3. Para ver también lo pagado, en **Mostrar** elegí **Todos los comprobantes (también los pagados)**.

### Paso 3: Saber si la plata va a alcanzar
1. Entrá a **Finanzas** → **Proyección** → **Flujo de efectivo**.
2. Elegí **30**, **60** o **90 días** y buscá la primera fila en rojo de **Acumulado**.
3. Compará con lo que tenés hoy en caja y banco: **Acumulado** empieza en cero, no es tu saldo.

Una factura sin vencimiento no aparece en esa proyección.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Pagaste y la deuda no bajó. | El pago espera autorización, o fue por una parte. | Miralo en **Pagos a autorizar** o en **Pagos hechos**. |
| Un proveedor aparece dos veces. | Se cargó con dos nombres. | [Unificalos](/user-guide/proveedores). |
| Un saldo en verde. | Pagaste de más o hay una nota de crédito. | Nada: es plata a tu favor. |
