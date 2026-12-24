# Impresoras

Acá cargás cada impresora del local: cocina, barra, caja. Después elegís qué productos salen en cada una.

> [!DONDE] Configuración › Impresoras › **Impresoras**. Antes tiene que estar [Fiscalberry](/user-guide/fiscalberry) instalado en la PC.

## Agregar una impresora

1. Tocá **Nueva Impresora**.
2. Escribí el **Nombre**, por ejemplo «Cocina».
3. En **Driver**, elegí cómo está conectada (mirá la tabla).
4. Completá el dato que te pide.
5. Elegí el **Ancho de papel**: 80mm o 58mm.
6. Tocá **Agregar**.

| Está conectada… | Elegí en Driver | Completá |
|---|---|---|
| por cable de red o wifi | **Impresora de Red** | la IP; el puerto 9100 ya viene |
| a la PC y Windows la muestra | **Impresora instalada en Windows** | el nombre, igual que en Windows |
| a un celular o tablet Android | **Impresora Bluetooth** | la dirección MAC |

Si te aparece **Alias**, dejalo vacío. En **Paxaprinter** dejá «Default».

> [!LISTO] ves «The printer has been saved.» y la impresora aparece como tarjeta.

## Probarla

1. En la tarjeta, tocá **Test de impresión**.
2. Mirá la impresora.

> [!LISTO] sale el papel. El aviso «Se ha enviado la impresión de prueba.» solo dice que se mandó.

## Elegir qué productos salen ahí

1. Andá a Productos › Menú y tildá los productos.
2. En la barra de abajo, tocá **Impresora** y elegila.
3. Tocá **Confirmar**.

> [!LISTO] la tarjeta de la impresora dice cuántos productos tiene. Si dice «Sin productos relacionados», no va a salir ninguna comanda.

## Cambiar la IP o reemplazar un equipo

1. Tocá **Editar** en la tarjeta.
2. Si **Alias** tiene algo escrito, borralo: si no, la IP nueva no se guarda.
3. Cambiá la IP o el nombre.
4. Tocá **Agregar**: acá también guarda.
5. Hacé un **Test de impresión**.

> [!OJO] No la borres para cargarla de nuevo: los productos se quedan sin impresora.

## Imprimir dos copias de cada comanda

1. Andá a Configuración › Configuración general › Impresión.
2. En **Comandas duplicadas a imprimir**, poné 1.
3. Tocá **Guardar los cambios**.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| El test no sale | La PC está apagada, o la IP o el nombre están mal | Revisá Fiscalberry y corregí el dato |
| El test sale y la comanda no | El producto no tiene esa impresora | Asignásela |
| El texto sale cortado | El ancho no es el del papel | Editala y cambiá **Ancho de papel** |
| La comanda sale dos veces | Pediste copias | Poné 0 en **Comandas duplicadas a imprimir** |
