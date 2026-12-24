# Clientes

> **Ubicación en el sistema:** Menú principal → **Ventas** → **Clientes** → **Clientes**  
> **Usuarios habilitados:** Cajeros, Adicionistas y Encargados

---

## Descripción General

Guardás los datos de tus clientes para facturarles, hacerles un descuento fijo y mandarles campañas de WhatsApp.

![Pantalla de búsqueda de Clientes con filtros avanzados](images/ventas/clientes-busqueda.png)
_Búsqueda de clientes por código, nombre, mail, documento o tag_

---

## Requisitos Previos

- Tener el permiso **CRM de clientes** (solapa **Crm**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Para las campañas, tener el permiso **Campañas CRM** (solapa **Crm**). De fábrica lo tienen el encargado y el dueño.

---

## Guía de Uso

### Registrar un nuevo cliente

1. Tocá **Crear Nuevo Cliente**.
2. Escribí el nombre.
3. Si le vas a facturar, elegí **Iva Responsabilidad** y **Tipo Documento**, y escribí el **Número de documento**.
4. Completá lo demás si lo necesitás: es opcional.
5. Tocá **Agregar**.

✅ **Quedó bien si:** lo encontrás en la lista al buscarlo por nombre.

⚠️ **Ojo:** para una Factura A, el cliente necesita el CUIT completo y su **Iva Responsabilidad** correcta. De eso depende el tipo de factura.

### Buscar y vincular un cliente a una venta

1. Completá uno solo de los datos: nombre, teléfono, documento o mail. Alcanza con una parte.
2. Tocá **Buscar**. Para empezar de nuevo, tocá **Limpiar**.

Para cargarlo en una venta, abrí la mesa en el [Salón de Ventas](/user-guide/salon-de-ventas) y tocá **Opciones** → **Cliente**. Si no existe, lo creás ahí mismo.

### Darle un descuento fijo

1. En la lista, tocá el lápiz (**Editar**).
2. Elegí el descuento, de los creados en [Descuentos](/user-guide/descuentos).
3. Tocá **Actualizar**.

Se aplica solo cuando elegís ese cliente en una mesa.

### Crear una campaña de WhatsApp

Primero agrupá a los clientes: en la ficha de cada uno (el ojo), agregá un tag en el panel **Tags**.

1. Entrá a **Ventas** → **Clientes** → **Campañas WhatsApp** y tocá **Crear campaña**.
2. Escribí el nombre, elegí los **Tags del segmento** y poné la **Vigencia**.
3. Tocá **Guardar**. Queda en borrador: todavía no se envió nada.
4. Abrí la campaña y revisá en **Público** a cuántos les llega.
5. Tocá **Iniciar envío** y confirmá.

✅ **Quedó bien si:** la campaña muestra cuántos van **enviados**, pendientes y con error.

⚠️ **Ojo:** al confirmar salen los WhatsApp a todos los destinatarios. No se puede deshacer.

![Pantalla de Campañas de WhatsApp](images/ventas/campanas-whatsapp.png)
_Listado de campañas con su estado y resultados_

### Ver quiénes son tus mejores clientes

1. Entrá a **Reportes** → **Clientes** → **Análisis de Clientes**. Pide el permiso **Reportes Premium** (solapa **Reportes**).
2. Elegí **Desde** y **Hasta**. Para contar el día de hoy, poné las 23:59.
3. Tocá **Buscar** y mirá **Total Consumo**, **Cant de Visitas** y **Visita más reciente**.

Solo cuentan las mesas que tenían un cliente cargado.

---

## Acciones Disponibles

| Acción | Descripción |
|---|---|
| **Crear Nuevo Cliente** | Abre el formulario de alta. |
| **Buscar** | Busca con los datos que completaste. |
| **Limpiar** | Borra los filtros. |
| **Ver** (ojo) | Abre la ficha del cliente, con sus tags. |
| **Editar** (lápiz) | Cambia los datos o el descuento. |
| **Borrar** (tacho) | Elimina el cliente. Pide confirmación. |
| **Crear campaña** | Arma un envío de WhatsApp. Está en **Campañas WhatsApp**. |
| **Configurar templates por situación** | Define qué mensaje se manda en cada caso. Está en **Campañas WhatsApp**. |

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| Dice **Escribí el número de CUIT o CUIL**. | Escribilo, o elegí **Sin identificar** en el tipo de documento. |
| La factura salió B y pedían A. | Hacé la nota de crédito en [Tickets Fiscales](/user-guide/tickets-fiscales), corregí el cliente y facturá de nuevo. |
| Dice **No tiene permiso para asignar un cliente con un descuento mayor a…** | Supera el tope de tu rol. Que lo asigne el encargado. |
| Creaste la campaña y no le llega a nadie. | Sigue en borrador. Abrila y tocá **Iniciar envío**. |
| Dice **No hay template configurado…** | Elegí uno en **Configurar templates por situación**. |
| Dice **El segmento no tiene destinatarios con teléfono**. | Cargales el teléfono a los clientes de ese tag. |
| No aparece un cliente que existe. | Tocá **Limpiar** y buscá con un solo dato. |
