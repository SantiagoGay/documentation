# Información Fiscal del Comercio

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Configuración general** → **Fiscal y ARCA**  
> **¿Quién lo usa?:** Dueños, encargados y contadores  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Hoy es la sección **Fiscal y ARCA** de la Configuración general. Acá cargás los datos con los que facturás ante ARCA (ex AFIP):

1. **Datos fiscales:** razón social, CUIT, domicilio y condición frente al IVA.
2. **Puntos de venta:** la lista de los que ya están en el sistema.

No hay que subir ningún certificado: el permiso para facturar se da una sola vez en el sitio de ARCA, con los pasos de [ARCA y Facturación Electrónica](/user-guide/arca-y-facturacion).

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Configuración General** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🎨 Botones y Campos: ¿Qué es cada cosa?

| Campo / Botón | ¿Dónde está? | ¿Qué hace al completar / tocar? |
|---|---|---|
| 🏢 **Razón social** | Datos fiscales | El nombre con el que facturás. |
| 🏢 **CUIT / CUIL** | Datos fiscales | 11 dígitos, con o sin guiones. |
| 🏠 **Domicilio fiscal** | Datos fiscales | El que tenés registrado en ARCA. |
| 📋 **Condición frente al IVA** | Datos fiscales | Define qué letra de factura emitís. |
| 🔎 **Traer datos de ARCA al cargar clientes y proveedores** | Datos fiscales | Con la CUIT, completa sola la razón social y la condición de IVA de cada uno. |
| 🖼️ **URL del logo de la factura** | Facturación | El logo que sale arriba de tus comprobantes. |
| 💾 **Guardar los cambios** | Abajo | Guarda toda la sección. |

Los **Ingresos brutos** y la **Fecha de inicio de actividades** se cargan en cada [Punto de Venta](/user-guide/puntos-de-venta-pdv).

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Configurar los datos fiscales
1. Entrá a **Configuración** → **Configuración general** → **Fiscal y ARCA**.
2. Completá **Razón social**, **CUIT / CUIL** y **Domicilio fiscal**.
3. Elegí tu **Condición frente al IVA**.
4. Tocá **Guardar los cambios**.

✅ **Quedó bien si:** la tarjeta **Fiscal y ARCA** ya no dice **Falta completar** por estos datos.

### Paso 2: Saber qué factura sale

| Tu condición | Cliente | Sale |
|---|---|---|
| Monotributista o Exento | Cualquiera | C |
| Responsable Inscripto | Inscripto o Monotributista | A |
| Responsable Inscripto | Consumidor final o sin cliente | B |

Para una A, poné en la mesa un [cliente](/user-guide/clientes) con su CUIT y su condición de IVA **antes** de facturar.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| «Falta la CUIT de la organización.» | No están los datos fiscales. | Cargalos con el Paso 1. |
| Salió una B y tenía que ser A. | El cliente no estaba en la mesa, o le faltaba el CUIT. | Hacé la nota de crédito en [Tickets Fiscales](/user-guide/tickets-fiscales), corregí el cliente y facturá de nuevo. |
| La factura sale sin fecha de inicio de actividades. | Falta en el punto de venta. | Cargala en [Puntos de Venta](/user-guide/puntos-de-venta-pdv). |
