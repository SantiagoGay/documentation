# Comandas Activas (KDS - Pantalla de Cocina)

> **Ubicación en el sistema:** Menú principal → **Comandero** → **Comandas Activas**  
> **Usuarios habilitados:** Cocineros, Mozos, Cajeros, Adicionistas y Encargados

---

## Descripción General

Es la pantalla de la cocina: muestra los pedidos que hay que preparar, los más viejos primero. Se ven las comandas de las últimas 48 horas que todavía no se entregaron.

![Pantalla KDS de Comandas Activas](images/comandero/kds-pantalla-activas.png)
_Tarjetas de pedidos con el estado de cada producto. Los textos de los botones pueden variar_

---

## Requisitos Previos

- Tener el permiso **Comandas** (solapa **Ventas**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Que los productos tengan un **puesto** asignado. Sin puesto no aparecen acá, aunque se impriman. Ver [Puestos de Comanda](/user-guide/puestos-de-comanda).

---

## Guía de Uso

### Recepción de pedidos y visualización

El pedido aparece solo cuando en el salón tocan **Comandar**. Cada tarjeta muestra la mesa, el mozo, la hora y los productos. El reloj avisa a los 10 minutos y marca demora a los 20.

Si en la cocina hay varias pantallas, en cada una elegí tu puesto en **Todos los puestos**.

### Avance de estados de la comanda

1. Tocá un producto para pasarlo al estado que sigue.
2. Para avanzar todos juntos, tocá el botón de abajo, **Pasar a …**. Si elegiste un puesto, dice **Todo lo de … listo**.

✅ **Quedó bien si:** al terminar el último producto, la comanda se entrega sola y sale de la pantalla.

### Gestión de ítems individuales

Si te equivocaste, tocá **Deshacer** enseguida. Si ya no está, mantené apretado el producto y tocá **Volver al estado anterior**.

---

## Elementos de la Interfaz

| Elemento | Descripción |
|---|---|
| **Todos los sectores / Todos los puestos** | Filtran qué pedidos se ven en esta pantalla. **Ver todo** saca el filtro. |
| **Tarjeta de Comanda** | Un pedido, con su mesa, mozo, hora y productos. |
| **Pasar a …** | Avanza todos los productos de la tarjeta. |
| **Deshacer** | Vuelve atrás lo último. Dura unos segundos. |
| **Engranaje** | Sonido, pantalla completa, tema oscuro, tamaño y voz. |
| **Entregar todo** | Está en el engranaje, en «Zona peligrosa». |

⚠️ **Ojo:** **Entregar todo** saca de la pantalla todas las comandas pendientes del local, también las de los otros puestos. Para recuperarlas hay que ir una por una en [Comandas Terminadas](/user-guide/comandas-terminadas).

---

## Resolución de Problemas

| Situación | Solución |
|---|---|
| Se entregó una comanda por error. | Buscala en [Comandas Terminadas](/user-guide/comandas-terminadas) y tocá **Atrás**. |
| No aparece un pedido. | Tocá **Ver todo**. Si sigue sin aparecer, fijate en el salón que lo hayan mandado con **Comandar** y no con **Guardar sin imprimir**. |
| Nunca aparece un producto. | No tiene puesto. Asignáselo en el [Menú](/user-guide/menu). |
| Un producto aparece en otra pantalla. | Tiene otro puesto. Cambiáselo en el [Menú](/user-guide/menu). |
| Las comandas no salen solas al terminar. | Prendé **Entregar sola la comanda cuando todo está listo** en Configuración general, en Ventas y salón. |
