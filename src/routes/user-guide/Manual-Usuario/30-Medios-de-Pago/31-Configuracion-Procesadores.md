# Configuración › Cobros

Conectás las cuentas para cobrar con QR, link de pago o terminal, y elegís cuál se usa en cada caso.

> [!DONDE] Cobros electrónicos › **Configuración › Cobros**

Por defecto, los botones los ven solo el encargado y el dueño.

## Conectar MercadoPago

Lo hace el dueño. No hay que copiar claves.

1. En **Cuentas conectadas**, junto a MercadoPago, tocá **Conectar**.
2. Tocá **Conectar con MercadoPago**.
3. Entrá con tu usuario de MercadoPago y autorizá.

> [!LISTO] al volver, la pantalla dice **Cuenta conectada**.

Si te muestra varias cuentas, elegí una y tocá **Guardar elección**.

## Conectar Payway o Banco Macro

1. En **Cuentas conectadas**, tocá **Configurar** junto al nombre.
2. Cargá los datos que te dio la empresa.
3. Tocá **Guardar Configuración**.

En Payway, son el **Ambiente**, la **Public Key** y la **Secret Key**. Para cobrar de verdad, el ambiente es Producción.

## Elegir con qué se cobra cada canal

Conectar la cuenta no alcanza: sin este paso no se cobra.

1. Tocá **Cambiar procesador por canal**.
2. Elegí el procesador en **Cobro con QR**, **Link de Pago** y **Terminal SmartPOS**.
3. En lo que no uses, dejá **Deshabilitado**.
4. Tocá **Guardar Configuración**.

> [!LISTO] en **Procesador por canal**, el canal dice **Listo**.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| El canal dice **Sin asignar** | No elegiste procesador | Elegilo en **Cambiar procesador por canal** |
| No está **Conectar con MercadoPago** | Solo la conecta el dueño | Pedíselo |
| Los cobros con QR no suman en la caja | No son efectivo | Es normal: miralos en [Cobros](/user-guide/cobros) |
