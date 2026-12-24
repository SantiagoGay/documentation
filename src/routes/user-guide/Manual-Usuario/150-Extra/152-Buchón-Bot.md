# Buchón Bot

<div id="buchon-bot"></div>

> 🎯 **¿Para qué sirve esto?**  
> Te avisa por Telegram lo que pasa en el local: cierres de caja, mesas eliminadas, stock que se termina. Las alertas se eligen en Configuración → Configuración general → **Mensajería y notificaciones**.

---

## ⚠️ **IMPORTANTE: Solo para el dueño**

Las alertas las eligen el **dueño y el encargado**. Hace falta el permiso **Configuración General** (solapa **Sistema**) en [Permisos por Rol](/user-guide/permisos-por-rol). Además, el bot tiene que estar activo en tu organización: lo activa el soporte.

---

## 📱 **¿Cómo funciona?**

```
🚨 Pasa algo en el sistema
   ↓
🤖 Buchón Bot lo detecta
   ↓
📲 Te llega un mensaje a Telegram
```

Cada alerta le llega a todos los que conectaron su Telegram en tu organización.

---

## 🔍 **¿Qué tipo de cosas te avisa?**

**🔹 Notifica cierre de caja**  
📨 _Qué te llega:_ cobros, gastos, retiros y si faltó o sobró plata

**🔹 Notifica cada mesa eliminada**  
📨 _Qué te llega:_ importe, mozo y quién la eliminó

**🔹 Notifica cada mesa abierta**  
📨 _Qué te llega:_ un mensaje por mesa. Son muchos

**🔹 Notifica cada vez que eliminan productos en una comanda**  
📨 _Qué te llega:_ el producto, cuánto había y cuánto quedó. Solo avisa cuando bajan la cantidad

**🔹 Notifica cada vez que el stock alcanza el mínimo**  
📨 _Qué te llega:_ qué mercadería se está por terminar

**🔹 Notifica OC pendientes de aprobación…**  
📨 _Qué te llega:_ órdenes de compra para autorizar, aprobadas y rechazadas

⚠️ **Ojo:** hoy no avisa si eliminan una comanda entera ni un renglón completo, aunque la casilla esté tildada. No lo uses como único control.

---

## ⚙️ **¿Cómo configurarlo?**

### **📲 Paso 1: Conectar Telegram**

1. En Telegram, buscá **@buchon_bot** y abrilo.
2. Escribí `/login`.
3. Tocá el enlace que te manda. Vence a los 10 minutos.
4. Entrá con tu mail y contraseña.
5. Tocá **Sí, vincular mi cuenta**.

✅ **Quedó bien si:** la pantalla dice **¡Listo!**. Ya podés volver a Telegram.

⚠️ **Ojo:** si te llega un enlace para vincular y no lo pediste, no confirmes: le darías tus datos a otra persona.

### **🔧 Paso 2: Configurar alertas**

1. Andá a **Configuración general** y tocá **Mensajería y notificaciones**.
2. En **Alertas del Buchón**, tildá las que quieras. Para empezar, alcanza con cierre de caja y mesa eliminada.
3. Tocá **Guardar los cambios**.

✅ **Quedó bien si:** al volver a entrar, las casillas siguen tildadas.

### **🎯 Paso 3: Ajustar umbrales**

El único límite que se ajusta es el **stock mínimo**, y se carga en cada mercadería, no en el bot:

1. Entrá a [Stock de Mercaderías](/user-guide/stock-mercaderias).
2. En la fila, tocá **Acciones** → **Editar nivel minimo de Stock**.
3. Poné la cantidad y guardá.

---

## 💡 **Casos de uso prácticos**

### **🏪 Para un restaurante:**

```
📲 Te avisa que cerró la caja y faltó plata
→ Revisás el arqueo en el momento, no al otro día
```

### **🍕 Para una pizzería:**

```
📲 Te avisa que la salsa de tomate llegó al mínimo
→ Hacés el pedido antes de quedarte sin nada
```

---

## 🚨 **¿Problemas comunes?**

- **"No me llegan mensajes"** → Revisá que la casilla esté tildada, tocá **Guardar los cambios** y fijate que tu Telegram esté conectado
- **"El enlace dice que no es válido"** → Venció o está cortado. Escribí `/login` de nuevo
- **"No me deja vincular"** → Entraste con PIN. Usá un usuario con mail y contraseña
- **"Llegan demasiados mensajes"** → Destildá **Notifica cada mesa abierta**
- **"Alertas falsas de stock"** → Revisá el stock mínimo y la cantidad cargada de esa mercadería

### **📞 ¿Necesitás ayuda?**

Si el bot no está activo en tu organización, pedíselo al soporte.
