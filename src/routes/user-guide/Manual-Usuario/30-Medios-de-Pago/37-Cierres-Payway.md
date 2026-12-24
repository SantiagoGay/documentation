# Cierres de Lote (Prisma Payway)

> **Ubicación en el sistema:** Menú principal → **Cobros electrónicos** → **Cierres Payway**  
> **Usuarios habilitados:** Encargados y Dueño

---

## Descripción General

Consultás los cierres de cada terminal de Payway y si salieron bien. Desde acá no se cierran: el cierre se hace en [Terminales de Pago (Payway)](/user-guide/terminales-payway).

---

## Requisitos Previos

- Que **Terminal SmartPOS** use Payway en [Configuración › Cobros](/user-guide/configuracion-procesadores). Si no, esta opción no aparece en el menú.
- Tener los permisos **Configuración de Cobros** (solapa **Sistema**) y **Gastos** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## Guía de Uso

### Realizar el cierre de lote al finalizar el día

1. Entrá a **Cobros electrónicos** → **Terminales de Pago (Payway)**.
2. Revisá que la terminal esté prendida, conectada y sin cobros pendientes.
3. Tocá **Cierre de Caja** y confirmá.
4. Si dice que está pendiente, confirmá el cierre en la terminal.

✅ **Quedó bien si:** dice **Cierre de caja COMPLETADO**.

Este cierre es de la terminal. El efectivo se cierra aparte, en [Arqueos de Caja](/user-guide/arqueos-de-caja).

### Consultar el histórico de cierres anteriores

1. Elegí **Fecha Desde** y **Fecha Hasta**.
2. Tocá **Buscar Cierres de Caja**.
3. Mirá el **Terminal ID** y el **Estado**: APPROVED es que salió bien, PENDING que falta confirmar y REJECTED que se rechazó.
4. Tocá **Ver** para el detalle.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Buscar Cierres de Caja** | Trae los cierres entre las fechas elegidas. |
| **Ver** | Muestra el detalle del cierre. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| El cierre quedó en PENDING. | Confirmalo en la terminal. Tiene que estar prendida, con internet y sin operaciones a medias. |
| El cierre quedó en REJECTED. | Revisá la terminal y repetilo desde [Terminales de Pago (Payway)](/user-guide/terminales-payway). |
| El cierre no coincide con las ventas del sistema. | El cierre trae solo lo de esa terminal. Compará con [Cobros](/user-guide/transacciones-de-cobro), filtrando por procesador, y fijate si hubo anulaciones. |
