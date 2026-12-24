# Gestión de Impresoras

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Impresoras** → **Impresoras**  
> **¿Quién lo usa?:** Dueños y encargados  

---

## 🎯 ¿Qué es y para qué sirve esta pantalla?

Acá cargás cada impresora del local (cocina, barra, caja) y después elegís qué productos salen en cada una.

Para que algo salga en papel hace falta **Fiscalberry**, el programa que imprime. Se instala una vez, en la PC que está prendida cuando trabajás.

---

## 🔑 Requisitos para empezar a usarlo

- Tener el permiso **Impresoras** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol).
- Tener la impresora prendida, con papel y conectada a la red o a la PC.
- Tener Fiscalberry instalado y conectado (Paso 1).

---

## 🎨 Botones y Pantallas: ¿Qué es cada cosa?

| Botón / Campo | ¿Dónde está? | ¿Qué hace al tocarlo? |
|---|---|---|
| ➕ **Nueva Impresora** | Esquina superior | Carga una impresora. |
| 🔌 **Driver** | Al cargarla | Cómo está conectada: red, Windows, Bluetooth. |
| 📏 **Ancho de papel** | Al cargarla | 80mm o 58mm, según el rollo. |
| 🖨️ **Test de impresión** | En cada impresora | Manda una prueba. |
| ✏️ **Editar** | En cada impresora | Cambia la IP, el nombre o el ancho de papel. |
| 🗑️ **Borrar** | En cada impresora | La saca, y sus productos quedan sin impresora. |

---

## 📑 Guía Paso a Paso: ¿Cómo se usa?

### Paso 1: Instalar Fiscalberry en la PC
1. Descargá [el instalador para Windows](https://github.com/paxapos/fiscalberry/releases/latest/download/FiscalberrySetup.exe), abrilo y seguí los pasos. Para Linux o Android está en **Configuración general** → **Impresión** → **Descargar Fiscalberry**.
2. En Fiscalberry, tocá **Abrir vinculación** e iniciá sesión con tu usuario.
3. Ponele un nombre a la PC y tocá **Adoptar Servidor de Impresión**.
4. Volvé a Fiscalberry y tocá **Ya completé la vinculación - Verificar**.
5. Elegí esa PC como servidor en [Configuración de Impresión](/user-guide/configuracion-impresion).

✅ **Quedó bien si:** Fiscalberry dice «Listo para imprimir».

### Paso 2: Dar de alta una impresora
1. Tocá **Nueva Impresora** y escribí el **Nombre** (ejemplo: *Cocina*).
2. En **Driver**, elegí cómo está conectada:

| Está conectada… | Elegí | Completá |
|---|---|---|
| Por cable de red o wifi | **Impresora de Red** | La IP. El puerto 9100 ya viene. |
| A la PC, y Windows la muestra | **Impresora instalada en Windows** | El nombre, igual que en Windows. |
| A un celular o tablet Android | **Impresora Bluetooth** | La dirección MAC. |

3. Elegí el **Ancho de papel** y tocá **Agregar**. Si aparece **Alias**, dejalo vacío.
4. En la impresora nueva, tocá **Test de impresión**.

✅ **Quedó bien si:** sale el papel. El aviso «Se ha enviado la impresión de prueba.» solo dice que se mandó.

### Paso 3: Elegir qué productos salen ahí
1. Entrá a [Menú](/user-guide/menu) y tildá los productos.
2. En la barra de abajo, tocá **Impresora**, elegila y tocá **Confirmar**. Reemplaza a la que tenían.

✅ **Quedó bien si:** la impresora dice cuántos productos tiene.

### Paso 4: Cambiar la IP o reemplazar un equipo
1. Tocá **Editar**. Si **Alias** tiene algo escrito, borralo: si no, la IP nueva no se guarda.
2. Cambiá el dato, tocá **Agregar** (acá también guarda) y hacé un **Test de impresión**.

⚠️ **Ojo:** no la borres para cargarla de nuevo: habría que asignar otra vez todos los productos.

---

## ⚠️ ¿Qué hacer si algo no sale bien? (Problemas Comunes)

| ¿Qué te pasa? | ¿Por qué puede ser? | ¿Cómo se soluciona? |
|---|---|---|
| No imprime nada. | La PC está apagada o Fiscalberry está cerrado. | Prendela y abrí Fiscalberry. La X solo lo oculta; **Salir (deja de imprimir)** lo apaga. |
| El ticket de prueba no sale. | La IP o el nombre están mal, o la impresora está apagada o sin papel. | Revisá la impresora y corregí el dato con **Editar**. |
| La prueba sale y la comanda no. | El producto no tiene impresora. | Asignásela con el Paso 3. |
| El texto sale cortado a la derecha. | El ancho no es el del rollo. | Editala y cambiá **Ancho de papel**. |
