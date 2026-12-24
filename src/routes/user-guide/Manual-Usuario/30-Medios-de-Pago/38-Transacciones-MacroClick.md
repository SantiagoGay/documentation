# Transacciones Macro Click de Pagos

> **Ubicación en el sistema:** Menú principal → **Finanzas** → **Ingresos y Cobros** → **Cobros**  
> **Usuarios habilitados:** Cajeros, Adicionistas y Encargados

---

## Descripción General

Hoy no hay una pantalla aparte: los cobros de Macro Click (Banco Macro) están en **Cobros**, junto con todos los demás. Los ves filtrando por procesador.

---

## Requisitos Previos

- Tener Banco Macro conectado y elegido para el QR o el link en [Configuración › Cobros](/user-guide/configuracion-procesadores).
- Tener el permiso **Configuración de Cobros** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol). Con verlo alcanza.

---

## Guía de Uso

### Verificar el estado de un pago recibido por MacroClick

1. Elegí el período. Arranca en **Últimos 7 días**.
2. En **Todos los procesadores**, elegí el de Banco Macro.
3. Si querés, escribí la mesa o el cliente, o el monto.
4. Tocá **Filtrar** y mirá la columna **Estado**.
5. Tocá el ojo (**Ver detalles**) para ver el cobro completo.

### Conciliar pagos con el resumen bancario

1. Poné las mismas fechas que el resumen del banco.
2. Filtrá por el procesador de Banco Macro.
3. Tocá **Exportar XLSX** y compará los montos.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Hoy / Ayer / Últimos 7 días / Este mes** | Cambian el período. |
| **Filtrar** | Aplica los filtros. **Limpiar** los borra. |
| **Ver detalles** (ojo) | Muestra el cobro completo, con su referencia externa. |
| **Exportar XLSX** | Baja la lista a Excel. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| El cliente dice que pagó y el cobro sigue pendiente. | Esperá unos minutos y volvé a filtrar. Si no cambia, confirmalo en la cuenta del banco antes de darlo por cobrado. |
| No aparecen los cobros de hoy. | Tocá **Hoy**, y revisá que el QR o el link usen Banco Macro en [Configuración › Cobros](/user-guide/configuracion-procesadores). |
| Al querer anularlo, dice **Este medio de pago no permite anular el cobro desde acá.** | El sistema no puede anular cobros de Banco Macro. Devolvé la plata desde la cuenta del banco. |
