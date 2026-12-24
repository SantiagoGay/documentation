# Turnos

Las franjas del día del local: almuerzo, merienda, cena. Con ellas se arma el reporte Ventas por Turnos.

> [!DONDE] Configuración › Tablas del Sistema › **Turnos**

No abren ni cierran nada, y no son los horarios del personal: esos están en [Turnos y Horarios](/user-guide/turnos-y-horarios-fichaje).

## Crear o cambiar un turno

1. Tocá **Nuevo Turno**, o **Editar** en uno que ya existe.
2. Escribí el nombre.
3. En **Hora inicio** y **Hora fin**, poné horas enteras, de 0 a 23.
4. Tocá **Guardar Turno**.

> [!LISTO] el turno aparece en la línea de tiempo, en su franja.

Puede cruzar la medianoche: una cena de 20 a 2 se carga así.

> [!OJO] No hagas que un turno empiece a la misma hora en que termina el anterior. El reporte cuenta la última hora completa: un turno de 12 a 16 llega hasta las 16:59. Empezá el siguiente a las 17, o esas ventas se cuentan dos veces.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| «Este turno se solapa con otro turno existente» | Las horas se pisan | Cambiá el inicio o el fin |
| Una venta no figura en ningún turno | Se abrió en una hora sin turno | Estirá uno de los turnos |
| La suma de los turnos da más que las ventas | Un turno empieza a la hora en que termina otro | Dejá una hora de diferencia |
