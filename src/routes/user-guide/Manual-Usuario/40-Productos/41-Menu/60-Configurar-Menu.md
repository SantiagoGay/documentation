# Configurar Menú

> **Dónde está:** Productos → **Menú** → botón **⚙️ Configurar**. Para uno nuevo: selector de menú → **Nuevo Menú**
> **Para qué sirve:** define cómo se llama el menú, quién lo ve y si se publica como carta online.
> **Quién lo usa:** administradores.

---

## 🧭 Antes de entrar acá

Esta pantalla edita el menú en sí, no sus productos.

### Crear otro menú

1. En el selector de menú, tocá **Nuevo Menú**.
2. Escribí el **Alias del Menú** (una palabra corta) y el **Nombre del Menú**.
3. Tocá **Guardar Cambios**.

✅ **Quedó bien si:** aparece en el selector. Está vacío: falta cargarle productos.

### Copiarle los productos de otro menú

1. Elegí el menú nuevo en el selector y tocá **Importar**.
2. Abrí la solapa **Duplicar menú** y elegí el **Menú origen**.
3. Tocá **Duplicar menú**. Copia precio, categoría, puesto, variantes e impresoras.

---

![Formulario Configurar Menú](images/productos/41-menu-configurar/01-configurar-menu-completo.webp)

## 📄 Información General

| Campo | Qué es |
|---|---|
| **ID / Alias** | El identificador, que es parte de la dirección web: `/menus/<alias>`. **No se puede cambiar después.** |
| **Nombre del Menú** | El nombre visible. |
| **Categoría Principal** | Desde qué categoría se muestran los productos. |

---

## ⚡ Funcionalidades

| Opción | Qué hace |
|---|---|
| **Con Carrito de Compras** | El cliente puede armar y mandar un pedido. |
| **Login Obligatorio** | Hay que iniciar sesión para pedir. |
| **Pago Online Habilitado** | Cobra con el MercadoPago que tenga configurado la organización. |
| **Publicar en Pedimelo.online** | Hace público el menú en `/menus/<alias>`. |

✅ **Quedó publicado si:** en **⋯** aparecen **Ver menú público** y **Código QR del menú**. Los cambios tardan hasta 5 minutos en verse.

---

## 🛎️ Tipos de Servicio Disponibles

**Delivery**, **Take Away** y **Salón**. Aparecen solo si tildaste **Con Carrito de Compras**, y hay que marcar al menos uno.

---

## 🎨 Personalización Visual

| Campo | Qué es |
|---|---|
| **Imagen del Menú** | JPG o PNG. Tamaño recomendado 1200×630px. |
| **Color Principal** | Código hexadecimal o nombre en inglés. |

---

## 👥 Usuarios con Acceso al Menú

Tildá quién ve este menú en el salón y tocá **Guardar Cambios**.

| Qué tildás | Quién lo ve |
|---|---|
| A nadie | Todos. |
| A alguien | Los tildados **y también los que no tienen ningún menú asignado**. |

Para que un mozo vea un solo menú, tildalo en ese **y** tildá a alguien en los demás: los que no tienen a nadie los ven todos.

---

## 🔗 Cómo se conecta con el resto

- Vuelve a: [Menú](/user-guide/menu)
- Los usuarios se crean antes en [Usuarios del Sistema](/user-guide/usuarios-del-sistema) o [Usuarios con PIN](/user-guide/usuarios-con-pin)

---

## ⚠️ Cuidado con esto

> ⚠️ **El alias es definitivo.** Para usar otro hay que crear un menú nuevo.

> ⚠️ **Al tildar a un mozo en un menú, deja de ver los otros que tengan usuarios elegidos.** Si usa dos, tildalo en los dos.

---

## ❓ Preguntas frecuentes

**¿Necesito activar "Publicar en Pedimelo.online" para usar el menú en el salón?**
No. Esa opción es solo para mostrarlo en internet.

**¿Qué pasa si no marco ningún tipo de servicio?**
Con el carrito tildado, no te deja guardar. Sin carrito, no hace falta.
