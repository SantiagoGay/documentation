# Preguntas Frecuentes

<div id="preguntas-frecuentes"></div>

Buscá lo que ves en la pantalla y andá directo a la solución. Las de ventas son la 9 y la 17; las de caja, 7, 13, 14, 15 y 18; las de stock, 5 y 12.

---

## ⚠️ **ADVERTENCIA IMPORTANTE - Solución Universal**

<div id="solucion-universal"></div>

> 🚨 **SI LA PANTALLA SE TRABÓ, QUEDÓ EN BLANCO O NO CARGA:**
>
> 1. **Revisá que haya internet**
> 2. **Cerrá la aplicación o la pestaña** y volvé a abrirla
> 3. **Si sigue igual, reiniciá el equipo** y volvé a entrar
>
> Si lo que no da es un **número** (ventas, caja o stock), reiniciar no lo arregla: buscá la causa abajo.

---

## 🔧 Problemas Técnicos Resueltos

### 1. **Los tipos de pago no aparecen al cobrar una mesa**

<div id="tipos-pago-no-aparecen"></div>

**Problema:** Al cobrar no ves Visa, transferencia u otro medio.

**Solución:**

1. **Activalo:** en **Configuración** → **Tablas del Sistema** → [Medios de cobro](/user-guide/tipos-de-pago), tildá **Activo** en ese medio. Se guarda solo.
2. **QR, link o terminal integrada:** se activan aparte, en [Configuración de Procesadores](/user-guide/configuracion-procesadores).

---

### 2. **Los mozos no ven todas las mesas que deberían ver**

<div id="mozos-no-ven-mesas"></div>

**Problema:** Alguien ve solo algunas mesas, ninguna, o le dice **No tenés mozos asignados**.

**Solución:**

1. **Editá su usuario:** en [Usuarios del Sistema](/user-guide/usuarios-del-sistema), tocá el lápiz.
2. **Tildá sus mozos:** en **Mozos**, marcá los que tiene que ver. Para todos, **Seleccionar todos**.
3. **Guardá** y pedile que vuelva a entrar al salón.

---

### 3. **Las comandas no salen en la impresora de cocina**

<div id="comandas-no-imprimen"></div>

**Problema:** Tomás el pedido y la cocina no recibe el papel.

**Solución:**

1. **Mirá qué botón tocaste:** **Comandar** imprime. **Guardar sin imprimir** no.
2. **Revisá Fiscalberry:** tiene que estar abierto en la PC de las impresoras.
3. **Revisá el producto:** tiene que tener asignada la impresora de cocina. Cómo se hace está en [Configuración de Impresión](/user-guide/configuracion-impresion).
4. **Revisá la impresora:** encendida, con papel y conectada.

⚠️ **Ojo:** **Enviar Comanda** reimprime un pedido que ya salió. La cocina puede prepararlo dos veces.

---

### 4. **No imprime facturas fiscales o aparece "Error de Fiscalberry"**

<div id="error-fiscalberry"></div>

**Problema:** Pedís la factura y no sale nada en papel.

**Solución:**

1. **Revisá que Fiscalberry esté abierto** en la PC de la impresora. Es la causa más común.
2. **Revisá la impresora:** encendida y conectada. Probala desde [Impresoras](/user-guide/impresoras).
3. **Revisá si la factura se emitió:** buscala en [Tickets Fiscales](/user-guide/tickets-fiscales). Si está, reimprimila desde ahí; no la hagas de nuevo.

---

### 5. **El stock de mercadería no coincide con la realidad**

<div id="stock-incorrecto"></div>

**Problema:** Compraste 12 botellas y el sistema muestra otro número.

**Solución:**

1. **¿Subió 1 en vez de 12?** La **Equivalencia** quedó en 1. Corregila en [Mercaderías](/user-guide/mercaderias).
2. **¿No subió nada?** Falta [recibir la orden de compra](/user-guide/flujo-de-compras). Cargar la factura no suma stock.
3. **¿No baja al vender?** El producto no está [sumado al stock](/user-guide/stock-mercaderias).
4. **¿Bajan los platos y no los ingredientes?** Está sumado el plato: dejá de controlarlo y sumá sus ingredientes.
5. **Al final, contá:** corregir la causa no arregla lo que ya pasó. [Contá el producto](/user-guide/stock-mercaderias) y el stock queda en lo que escribís.

---

### 6. **No puedo crear una factura A porque falta el cliente**

<div id="falta-cliente-factura"></div>

**Problema:** La mesa sale con Factura B, o ARCA la rechaza.

**Solución:**

1. **Asigná el cliente a la mesa:** **Opciones** → **Cliente**.
2. **Si no existe, crealo** en [Clientes](/user-guide/clientes) con CUIT, nombre o razón social y su **Iva Responsabilidad**.
3. **Emití la factura.** La letra sale sola, según tus datos fiscales y los del cliente.

---

### 7. **El arqueo no cierra: hay diferencia entre sistema y caja real**

<div id="arqueo-no-cierra"></div>

**Problema:** El sistema dice $ 50.000 y en el cajón hay $ 48.500: **falta plata**.

**Solución:**

1. **Gastos:** ¿pagaste algo en efectivo y no lo cargaste? [Cargalo](/user-guide/gasto-manual) como pagado en **Efectivo**.
2. **Gastos de otra persona:** salen de la caja de quien los cargó. Pasalos con **Pagos hechos** → **Cambiar de caja**.
3. **Medio equivocado:** un cobro con tarjeta que quedó como efectivo da faltante. [Corregilo](/user-guide/transacciones-de-cobro).
4. **Retiros sin anotar:** cargá un **Retiro** en el arqueo.

Si **sobra plata**, es al revés: un cobro en efectivo que quedó con otro medio, un cobro pendiente de aprobar o cambio que pusiste sin anotar. La cuenta completa, con un ejemplo, está en [Arqueos de Caja](/user-guide/arqueos-de-caja).

---

### 8. **Los productos con variantes no se cargan correctamente**

<div id="variantes-no-funcionan"></div>

**Problema:** Configuraste variantes (como «tipo de salsa») y al tomar el pedido no aparecen.

**Solución:**

1. **Revisá el producto:** tiene que tener asignado el grupo de variantes.
2. **Revisá el grupo:** tiene que tener opciones cargadas.
3. Los pasos están en [Variantes](/user-guide/variantes-grupo-sabores). Después, volvé a entrar al salón.

---

### 9. **Las estadísticas muestran números que no coinciden con la realidad**

<div id="estadisticas-incorrectas"></div>

**Problema:** El reporte dice que vendiste $ 100.000 y en la caja hay menos.

**Solución:**

1. **Es normal que no sean iguales:** **Ventas** suma las mesas del día en que se abrieron, aunque no estén cobradas. **Cobros** suma la plata que entró, con todos los medios. La **caja** cuenta solo efectivo.
2. **Buscá mesas sin terminar:** en [Histórico de Mesas](/user-guide/historico-de-mesas), filtrá por **Abierta** y por **Facturada**.
3. **Compará solo el efectivo:** en [Ventas por Tipo de Pago](/user-guide/ventas-por-tipo-de-pago), mirá la fila **Efectivo** contra los cobros en efectivo de los arqueos de ese día.
4. **Si falta alguno,** buscalo en **Finanzas** → **Caja** → **Cobros sin arqueo**.

💡 **Tip:** ese reporte corta a la medianoche y la caja no. Si tu turno la pasa, los cobros de la madrugada están en el día siguiente.

---

### 10. **El KDS no muestra los pedidos de algunas categorías**

<div id="kds-categorias-faltantes"></div>

**Problema:** Los platos principales aparecen en la pantalla de cocina, pero las ensaladas no.

**Solución:**

1. **Asignales un puesto:** en **Productos** → [Menú](/user-guide/menu), tildá los productos, tocá **Puesto** en la barra de abajo, elegilo y tocá **Confirmar**.
2. **Si el puesto no existe,** crealo en [Puestos de Comanda](/user-guide/puestos-de-comanda).
3. **Revisá qué puesto muestra esa pantalla** en [Comandas Activas](/user-guide/comandas-activas).

---

### 11. **Paxapos funciona lento en mi configuración**

<div id="software-lento"></div>

**Problema:** La plataforma tarda en cargar o responder.

**Solución:**

1. **Revisá internet:** abrí otra página para comparar.
2. **Cerrá** otras pestañas y programas.
3. **Recargá** con Ctrl + F5.

⚠️ **Ojo:** no borres los datos del navegador si trabajaste sin internet: puede haber cobros guardados que todavía no se enviaron.

---

### 12. **¿Cómo manejo inventario con múltiples depósitos?**

<div id="multiples-depositos"></div>

**Problema:** Tenés varios depósitos y no sabés cómo separar la mercadería.

**Solución:**

1. **Creá los depósitos** en [Depósitos](/user-guide/depositos).
2. **Al sumar cada producto al stock,** elegí en qué depósito está.
3. **Elegí de dónde sale cada venta:** en el producto, dentro de [Menú](/user-guide/menu), campo **Depósito**.
4. **Para pasar mercadería de uno a otro,** cargá una salida y una entrada en [Movimientos](/user-guide/movimientos-de-stock).

---

### 13. **No puedo abrir la caja al inicio del turno**

<div id="no-puedo-abrir-caja"></div>

**Problema:** La caja no aparece para abrirla, o da un error.

**Solución:**

1. **Revisá si ya está abierta:** en [Arqueos de Caja](/user-guide/arqueos-de-caja), mirá los arqueos abiertos. «No hay cajas configuradas» quiere decir que están todas abiertas. Si quedó del turno anterior, cerrala.
2. **Revisá la caja** en [Listado de Cajas](/user-guide/listado-de-cajas): tiene que estar tildado **Computa Ingresos** y tu usuario. Lo cambia el dueño.

---

### 14. **El arqueo no coincide al cerrar la caja**

<div id="arqueo-cierre-caja"></div>

**Problema:** Al cerrar la caja, lo que contaste y lo esperado no son iguales.

**Solución:**

1. **Contá billetes, no plata:** en **Contar Billetes** va la **cantidad**. Tres billetes de $ 10.000 se cargan como **3**, no como 30000.
2. **Dejá afuera tarjetas, transferencias, QR y propinas:** la caja cuenta solo efectivo.
3. **Revisá el importe inicial:** si abriste en $ 0 y había cambio, va a sobrar.
4. **Buscá qué falta cargar** con la pregunta 7.

Con la caja abierta se corrige en un minuto. Si ya la cerraste, el encargado puede **Reabrir** el arqueo.

---

### 15. **Olvidé registrar un ingreso o egreso de caja**

<div id="olvide-registrar-movimiento"></div>

**Problema:** Pusiste o sacaste plata del cajón y no lo anotaste.

**Solución:**

1. **Entrá al arqueo abierto:** [Arqueos de Caja](/user-guide/arqueos-de-caja) → el ojo.
2. **Tocá Ingreso o Retiro,** escribí el monto y registralo. Por defecto, lo hacen el encargado y el dueño.
3. **Si fue un pago a un proveedor,** no es un retiro: [cargalo como gasto](/user-guide/gasto-manual). Si hacés las dos cosas, se resta dos veces.

---

### 16. **Anulé una mesa por error y necesito recuperarla**

<div id="recuperar-mesa-anulada"></div>

**Problema:** Usaste **Anular Mesa** en la mesa equivocada.

**Solución:**

1. Entrá a **Finanzas** → **Facturación AFIP** → [Histórico de Mesas](/user-guide/historico-de-mesas).
2. Tildá **Incluir anuladas** y tocá **Buscar**.
3. En la fila, tocá **Restaurar**. Vuelven la venta, los pedidos y los cobros que se borraron con ella.

---

### 17. **Cobré y la mesa sigue en el salón**

<div id="mesa-sigue-en-salon"></div>

**Problema:** La mesa está cobrada, pero sigue ocupada y no suma en **Cobrado hoy**.

**Solución:**

1. Entrá a la mesa. Si está cobrada, la tarjeta está en verde.
2. Tocá **Checkout** y confirmá. Es el último paso de toda venta: **Cerrar**, **Cobrar** y **Checkout**.

Más en [Salón de Ventas](/user-guide/salon-de-ventas).

---

### 18. **Cargué un gasto en efectivo y no bajó mi caja**

<div id="gasto-no-baja-caja"></div>

**Problema:** El gasto está pagado, pero la caja da faltante por ese importe.

**Solución:**

1. **La causa:** el efectivo sale de la caja abierta de quien carga el gasto. Si no tenía ninguna, no sale de ninguna y no avisa.
2. **Pasalo a tu caja:** **Compras y pagos** → **Gastos y pagos** → **Pagos hechos** → menú de la fila → **Cambiar de caja**. Hacelo antes de cerrar.

Los demás casos están en [Gasto Manual](/user-guide/gasto-manual).

---

### 19. **Los ingresos/egresos no aparecen en el arqueo**

<div id="ingresos-egresos-no-aparecen"></div>

**Problema:** Registraste un movimiento y no lo ves en el arqueo.

**Solución:**

1. **Revisá la caja:** puede haber quedado en otra. En [Traspasos](/user-guide/traspasos-de-caja) están los de todas.
2. **Si vino de otra caja,** no suma hasta que alguien toque **Aceptar** en el arqueo que la recibe.
3. **Si es un cobro,** fijate si está pendiente de aprobar, o en **Cobros sin arqueo**.

---

### 20. **No encuentro un gasto que cargué**

<div id="no-encuentro-gasto"></div>

**Problema:** El gasto no está en la lista.

**Solución:**

1. La lista muestra los últimos 3 meses. Poné **Desde** y **Hasta**, o buscá por proveedor, en [Historial de Gastos](/user-guide/historial-de-gastos).

---

### 21. **No veo Órdenes de compra en el menú**

<div id="no-veo-ordenes-de-compra"></div>

**Problema:** Falta **Órdenes de compra** o **Solicitudes de compra**.

**Solución:**

1. El menú muestra solo lo que tu organización usó en los últimos 12 meses.
2. En **Compras y pagos** → **Mis pendientes**, tocá **Ver todos los pasos de compras** y tildá la opción. Está explicado en [Flujo de Compras](/user-guide/flujo-de-compras).

---

## 📞 ¿No encontraste tu respuesta?

Escribinos y contanos en qué pantalla estabas. Copiá el mensaje tal cual aparece.

_¡Click para chatear directamente con nuestro soporte técnico!_
<a href="https://wa.me/17867553113?" target="_blank">+1 (786) 755-3113</a>
