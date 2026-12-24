# ARCA y facturación

Conectá ARCA (ex AFIP) para emitir facturas electrónicas. Se hace una sola vez, con clave fiscal nivel 3.

> [!DONDE] Configuración › Configuración general › **Fiscal y ARCA**.

## Cargar tus datos fiscales

1. En **Datos fiscales**, completá **Razón social**, **CUIT / CUIL** y **Domicilio fiscal**.
2. Elegí tu **Condición frente al IVA**.
3. Tocá **Guardar los cambios**.

<div id="habilitar-servicio"></div>

## Autorizar la facturación en ARCA

1. Entrá a [ARCA](https://auth.afip.gob.ar/contribuyente/) con tu clave fiscal y abrí **Administrador de Relaciones**.
2. Tocá **Nueva Relación**.

   ![Botones Adherir Servicio y Nueva Relación en ARCA](images/afip/3-Nueva-relacion.webp)

3. En **Servicio**, tocá **BUSCAR**.
4. Elegí **ARCA** › **WebServices** › **Facturación Electrónica**.
5. En **Representante**, tocá **BUSCAR**.

   ![Botón Buscar del representante en ARCA](images/afip/6-Buscar-representante.webp)

6. Escribí el CUIT `20303683268` y tocá **BUSCAR**.
7. Tocá **CONFIRMAR**, y otra vez **CONFIRMAR** en la pantalla que sigue.

Si aparece en rojo un aviso de «Computador Fiscal», seguí igual.

<div id="crear-punto-venta"></div>

## Crear el punto de venta en ARCA

1. En el buscador de ARCA, escribí **Administración de puntos de venta y domicilios** y abrilo.
2. Elegí tu empresa y entrá a **A/B/M de Puntos de Venta**.
3. Tocá **Agregar…**.
4. Poné un **Número** que no uses y un **Nombre Fantasía**.
5. En **Sistema**, elegí el de la tabla.
6. Elegí el domicilio y tocá **Aceptar**.

| Si sos | Sistema |
|---|---|
| Monotributista | **Factura Electrónica - Monotributo - Web Services** |
| Responsable Inscripto | **RECE para aplicativos y web services** |

> [!DATO] ¿No aparece en el buscador? En **Administrador de Relaciones**, tocá **ADHERIR SERVICIO** y elegilo en **ARCA** › **Servicios Interactivos**. Después salí y volvé a entrar.

## Empezar a facturar

Traé el punto de venta con **Adoptar** y asignalo a los mozos: [Puntos de Venta](/user-guide/puntos-de-venta-pdv).

> [!OJO] No hay modo de prueba. Toda factura es real. Para anularla hace falta una [nota de crédito](/user-guide/tickets-fiscales#anular-una-factura).

## Saber qué letra sale

| Vos | Cliente | Sale |
|---|---|---|
| Monotributista o Exento | Cualquiera | C |
| Responsable Inscripto | Inscripto o Monotributista | A |
| Responsable Inscripto | Consumidor final o sin cliente | B |

Para una A, cargá el cliente con su CUIT **antes** de facturar.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| «Falta la CUIT de la organización.» | Faltan los datos fiscales | Cargalos |
| «ARCA todavía no autoriza…» | Falta autorizar, o recién lo hiciste | Esperá 5 minutos y reintentá |
| «…no tiene puntos de venta para web service…» | Falta crearlo | Creá uno con los pasos de arriba |
