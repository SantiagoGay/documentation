# Variantes

Lo que el mozo tiene que preguntar al tomar el pedido: gustos de helado, punto de la carne, tamaño. Se crea una vez y se usa en varios productos.

> [!DONDE] Productos › **Variantes**

## Crear una variante

1. Tocá **Crear Variante**.
2. Escribí el **Nombre de la Variante**, por ejemplo «Punto de la carne».
3. En **Cantidad Mínima**, poné 1 si es obligatorio elegir, o 0 si no.
4. En **Cantidad Máxima**, poné cuántas opciones se pueden elegir.
5. Tocá **Agregar Opción** y escribí la primera: «Jugoso».
6. Repetí con cada opción.
7. Tocá **Agregar Variante**.

> [!LISTO] ves «El Grupo de Sabor ha sido guardado» y las opciones aparecen en el listado.

En cada opción, el **Precio** se suma al del producto. Vacío es sin cargo. La **Impresora** viene en «La del producto»: cambiala solo si esa opción se prepara en otro lado.

![Listado de variantes con sus opciones y los productos que las usan](images/productos/43-variantes/01-listado.webp)

## Ponérsela a un producto

1. Andá a Productos › Menú.
2. Tocá el lápiz del producto.
3. En **Variantes del Producto**, tildá la variante.
4. Tocá **Guardar Producto**.

> [!LISTO] al agregar ese producto en una mesa, aparecen las opciones para elegir.

> [!OJO] Crearla no alcanza: hay que ponérsela a cada producto, en cada menú donde lo vendas.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| El mozo no ve las opciones | El producto no tiene la variante en ese menú | Tildala en el producto |
| «No hay opciones configuradas para esta variante» | La creaste sin opciones | Tocá **Editar** y agregalas |
| El mozo se olvida de preguntar | La cantidad mínima es 0 | Tocá **Editar** y poné 1 |
| La opción no llega a la cocina | Tiene otra impresora o el producto no tiene ninguna | Dejá «La del producto» y revisá la del producto |
