# ARCA y Facturación Electrónica

<div id="arca-facturacion"></div>

> 🎯 **¿Para qué sirve esto?**  
> Para poder facturar desde el sistema. Los pasos 1 y 2 se hacen una sola vez en el sitio de ARCA (ex AFIP); el último, en el sistema: Menú principal → **Finanzas** → **Facturación AFIP** → **Puntos de Venta (PDVs)**.

---

## ⚠️ **REQUISITO OBLIGATORIO**

> **Recordá que para realizar este trámite debés poseer clave fiscal de nivel 3 en ARCA.**

Además, en el sistema:

- Tener cargados la razón social, el CUIT y la condición frente al IVA en [Información Fiscal](/user-guide/info-fiscal-comercio).
- Tener el permiso **AFIP** (solapa **Finanzas**) en [Permisos por Rol](/user-guide/permisos-por-rol).

---

## 🚀 **1. Habilitar el servicio de factura electrónica por web service**

<div id="habilitar-servicio"></div>

### **🌐 1.1 Ingreso a ARCA y acceso a Administrador**

<div id="ingreso-arca"></div>

#### **📋 Paso a paso:**

**🔹 PASO 1:** **Ingresar en el sitio de ARCA** (www.afip.gob.ar) y ubicar el botón de acceso directo con la Clave Fiscal, o ingresar a https://auth.afip.gob.ar/contribuyente/

![Ingreso a ARCA](images/afip/1-Inicio-sesion.webp)
_Pantalla de ingreso a ARCA con Clave Fiscal_

**🔹 PASO 2:** **Ingresar el CUIT**, presionar "Siguiente" luego ingresar la clave y seleccionar "Ingresar"

**🔹 PASO 3:** **Seleccionar la opción** "Administrador de relaciones"

![Administrador de Relaciones](images/afip/2-Administrador-relaciones.webp)
_Menú principal con opción de Administrador de Relaciones_

**🔹 PASO 4:** **En el caso que tengas más de un CUIT** asociado a tu cuenta de ARCA, aparecerá una pantalla donde tendrás que seleccionar el CUIT con el que deseas emitir facturas electrónicas

---

### **🔗 1.2 Crear nueva relación y seleccionar servicio**

<div id="crear-relacion"></div>

#### **📋 Paso a paso:**

**🔹 PASO 1:** **Seleccionar** "Nueva Relación"

![Nueva Relación](images/afip/3-Nueva-relacion.webp)
_Botón para crear una nueva relación_

**🔹 PASO 2:** **Seleccionar** "Buscar" en la opción "Servicio"

![Buscar Servicio](images/afip/4-Servicios.webp)
_Campo de búsqueda de servicios_

**🔹 PASO 3:** **Asegurate** que en el campo "Representado" figure el CUIT al que le estás habilitando el servicio

**🔹 PASO 4:** **Luego abrir** la opción "ARCA" y seleccionar la opción "WebServices"

![WebServices ARCA](images/afip/5-Web-service.webp)
_Menú desplegable de ARCA mostrando WebServices_

---

### **📑 1.3 Elegir servicio según tipo de factura**

<div id="elegir-servicio"></div>

**🔹 PASO ÚNICO:** **Seleccionar** el servicio "Facturación Electrónica". Sirve para las facturas A, B, C o M. Si hacés facturas de exportación o de turismo, consultá con soporte antes de seguir.

---

### **👤 1.4 Buscar y asignar representante**

<div id="asignar-representante"></div>

#### **📋 Paso a paso:**

**🔹 PASO 1:** **Seleccionar** "Buscar" en la opción "Representante"

![Buscar Representante](images/afip/6-Buscar-representante.webp)
_Campo para buscar representante_

**🔹 PASO 2:** **Ingresar el CUIT** 20303683268 y presionar "Buscar"

![Ingresar CUIT Representante](images/afip/7-Representante.webp)
_Ingreso del CUIT del representante autorizado_

**🔹 PASO 3:** **Revisar** que el CUIT sea el que escribiste: ARCA muestra al lado el nombre de su titular. Presionar "Confirmar"

#### **⚠️ Nota importante:**

_Ignorá el mensaje de ARCA en rojo sobre el computador fiscal y la "Advertencia del Sistema" que aparece debajo sobre la delegación del servicio._

---

### **✅ 1.5 Confirmar la relación**

<div id="confirmar-relacion"></div>

#### **📋 Paso final:**

**🔹 PASO FINAL:** **Presionar "Confirmar"** nuevamente

![Confirmar Relación](images/afip/8-Confirmar-representante.webp)
_Botón de confirmación final de la relación_

✅ **Quedó bien si:** en el sistema, **Puntos de Venta (PDVs)** ya no avisa que ARCA no autoriza. Puede tardar unos minutos.

---

## 🏪 **2. Crear un nuevo punto de venta electrónico**

<div id="crear-punto-venta"></div>

### **🎯 Objetivo:**

Habilitar la opción "Administración de puntos de venta y domicilios".

---

### **⚙️ 2.1 Adherir el servicio desde administrador**

<div id="adherir-servicio"></div>

#### **📋 Paso a paso:**

**🔹 PASO 1:** **Ingresar a** "Administrador de relaciones"

![Administrador Relaciones](images/afip/2-Administrador-relaciones.webp)
_Acceso al administrador de relaciones_

**🔹 PASO 2:** **Seleccionar** "Adherir Servicio"

![Adherir Servicio](images/afip/3-Nueva-relacion.webp)
_Opción para adherir nuevo servicio_

**🔹 PASO 3:** **Abrir la opción** "ARCA", luego la opción "Servicios Interactivos" y buscar el servicio "Administración de puntos de venta y domicilios"

![Servicios Interactivos](images/afip/5-Web-service.webp)
_Navegación hacia servicios interactivos_

![Puntos de Venta](images/afip/10-Administrador-pdv.webp)
_Servicio de administración de puntos de venta_

**🔹 PASO 4:** **Confirmar** la operación

![Confirmar Adherir](images/afip/8-Confirmar-representante.webp)
_Confirmación de adhesión al servicio_

---

### **🔄 2.2 Reingresar y acceder a administración**

<div id="reingresar-arca"></div>

#### **📋 Paso a paso:**

**🔹 PASO 1:** **Para que este nuevo servicio quede habilitado** deberás salir del sitio de ARCA e ingresar nuevamente en www.afip.gob.ar y ubicar el botón de acceso directo con la Clave Fiscal, o ingresar a https://auth.afip.gob.ar/contribuyente/

![Reingresar ARCA](images/afip/1-Inicio-sesion.webp)
_Reingreso necesario para activar el nuevo servicio_

**🔹 PASO 2:** **En el buscador**, ingresar la opción "Administración de puntos de venta y domicilios"

![Servicios Habilitados](images/afip/9-Administrar-relaciones.webp)
_Lista de servicios habilitados mostrando la nueva opción_

**🔹 PASO 3:** **Seleccionar la empresa** e ingresar a "A/B/M de Puntos de Venta"

**🔹 PASO 4:** **Si se presenta un mensaje**, presionar "Cerrar"

---

### **➕ 2.3 Crear nuevo punto de venta**

<div id="crear-pvd"></div>

#### **📋 Paso a paso:**

**🔹 PASO 1:** **Seleccionar** "Agregar…"

**🔹 PASO 2:** **Ingresar los siguientes datos:**

![Formulario Punto Venta](images/afip/11-abm.webp)
_Formulario completo para crear punto de venta_

| Campo               | Descripción                                                                                           | Ejemplo                   |
| ------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------- |
| **Número**          | Código único del punto de venta, debe ser diferente a otros puntos de venta que ya tengas registrados | 3                         |
| **Nombre Fantasía** | Nombre descriptivo del punto de venta                                                                 | "Factura Electrónica"     |
| **Sistema**         | Ver tabla de opciones abajo                                                                           | Según tu condición fiscal |
| **Nuevo domicilio** | Seleccionar el domicilio fiscal asociado al punto de venta                                            | Tu domicilio fiscal       |

#### **🏛️ Opciones para el campo "Sistema":**

| Tu condición fiscal        | Opción que debés seleccionar                       |
| -------------------------- | -------------------------------------------------- |
| **MONOTRIBUTISTA**         | "Factura Electrónica - Monotributo - Web Services" |
| **RESPONSABLE INSCRIPTO**  | "RECE para aplicativos y Web Services"             |

⚠️ **Ojo:** ARCA trae otra opción ya elegida en "Sistema". Si la dejás, el punto de venta no sirve para facturar desde el sistema y hay que crear otro.

---

### **✅ 2.4 Confirmar punto de venta**

<div id="confirmar-pvd"></div>

#### **📋 Paso final:**

**🔹 PASO FINAL:** **Seleccionar** "Aceptar" para confirmar la operación

---

### **🔄 2.5 Traer el punto de venta al sistema**

#### **📋 Paso a paso:**

**🔹 PASO 1:** **Entrar en el sistema** a **Finanzas** → **Facturación AFIP** → **Puntos de Venta (PDVs)** y bajar hasta **Puntos de venta en ARCA**. La lista se carga sola

**🔹 PASO 2:** **Tocar Adoptar** en el que creaste. Tiene que decir **Habilitado**

**🔹 PASO 3:** **Revisar los mozos tildados**, que son los que hoy no pueden facturar, y tocar **Asignar a los elegidos**

**🔹 PASO 4:** **Tocar Editar**, completar **Fecha de inicio de actividades** e **Ingresos brutos** y tocar **Guardar**

✅ **Quedó bien si:** el punto de venta dice **Habilitado** y que ya está en el sistema.

⚠️ **Ojo:** no hay modo de prueba. La primera factura que hagas es real y se anula con una nota de crédito desde [Tickets Fiscales](/user-guide/tickets-fiscales).

Más detalle en [Puntos de Venta](/user-guide/puntos-de-venta-pdv).

---

## 🎯 **Resumen del proceso completo**

```
🏛️ 1. Entrás a ARCA con clave fiscal nivel 3
   ↓
🔗 2. Habilitás el servicio de facturación electrónica
   ↓
👤 3. Asignás como representante al CUIT 20303683268
   ↓
🏪 4. Creás un punto de venta electrónico
   ↓
✅ 5. Lo adoptás en el sistema y lo asignás a los mozos

🎉 ¡Ya podés facturar electrónicamente!
```

---

## 🚨 **¿Problemas comunes?**

- **"No tengo clave fiscal nivel 3"** → Debés tramitarla en ARCA primero
- **"No aparece el servicio"** → Verificá que estés en la sección correcta de WebServices
- **"Error al asignar representante"** → Verificá que el CUIT 20303683268 esté bien escrito
- **"Falta la CUIT de la organización."** → Cargala en [Información Fiscal](/user-guide/info-fiscal-comercio)
- **"ARCA todavía no autoriza…"** → Falta la sección 1, o la hiciste recién: esperá unos minutos y volvé a entrar
- **"Tu organización no tiene puntos de venta para web service en ARCA."** → Creá uno con la sección 2 y revisá el campo "Sistema"
- **El punto de venta dice "Es de CAEA…"** → Creá otro en ARCA con el "Sistema" de la tabla del punto 2.3
- **Dice "Bloqueado"** → Desbloquealo en ARCA
- **Dice "Dado de baja"** → Ya no sirve: creá otro en ARCA
- **"No pudimos conectarnos con ARCA."** → Esperá unos minutos y tocá **Reintentar**

### **📞 ¿Necesitás ayuda?**

Este proceso es técnico y específico de ARCA. Si tenés dudas, consultá con:

- **Contador:** Para aspectos fiscales
- **Soporte técnico:** Para la conexión con el sistema, por <a href="https://wa.me/17867553113" target="_blank">WhatsApp al +1 (786) 755-3113</a>
- **ARCA:** Para problemas con la plataforma oficial
