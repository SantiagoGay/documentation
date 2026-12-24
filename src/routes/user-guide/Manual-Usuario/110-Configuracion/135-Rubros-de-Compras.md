# Rubros de Compras

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Tablas del Sistema** → **Rubros de Compras**  
> **¿Quién lo usa?:** Compradores y Administradores  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Agrupan lo que comprás y a quién se lo comprás (ejemplo: *Carnicería, Verdulería, Bebidas, Limpieza, Servicios*):

1. **Clasificación de insumos:** Ordenan las mercaderías y los proveedores.
2. **Carga de facturas:** La **Naturaleza** del rubro le dice al sistema qué proponer al cargar una factura.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Compras** (solapa **Operaciones**) con `gestionar_rubros` tildado, en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ➕ **Nuevo Rubro** | Esquina superior | Crea un grupo de compras. |
| 🏷️ **Naturaleza** | Formulario | **Materia prima**: va al stock y a las recetas. **Insumo operativo**: limpieza, descartables. **Servicio**: luz, gas, abonos. |
| ✏️ **Edit** | En la fila | Cambia el rubro. |
| 🗑️ **Delete** | En la fila | Borra el rubro. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Crear un rubro de compra
1. Tocá **Nuevo Rubro**.
2. Escribí el **Nombre** (ejemplo: *Panadería y Pastelería*).
3. Elegí la **Naturaleza**.
4. Elegí los proveedores que venden eso.
5. Tocá **Guardar**.

✅ **Quedó bien si:** ves «El rubro se guardó correctamente.»

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| Querés borrar un rubro que se usa. | El sistema no te avisa si tiene mercaderías. | Pasá antes esas mercaderías a otro rubro. |
| Compraste algo y no tiene rubro. | No se le asignó al cargarlo. | Ponéselo en [Mercaderías sin Rubro](/user-guide/mercaderias-sin-rubro). |
