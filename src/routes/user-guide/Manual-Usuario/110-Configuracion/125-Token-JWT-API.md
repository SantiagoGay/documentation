# Mi Token JWT API

Una clave para que otro programa se conecte a tu organización. Si nadie te la pidió, no la necesitás.

> [!DONDE] Configuración › Acceso y Seguridad › **Mi Token JWT API**

La ven quienes administran usuarios.

## Generar un token

1. En **Cantidad** y **Unidad**, elegí cuánto dura. El máximo es 1 año.
2. Tocá **Generar Token**.
3. Tocá **Copiar token**.
4. Pegalo en el programa que te lo pidió.

> [!LISTO] ves el token con la fecha en **Vence**.

> [!OJO] El token vale como tu usuario: quien lo tenga puede hacer lo mismo que vos. No lo mandes por chat ni por mail.

## Anular un token

1. Tocá **Ver / revocar mis tokens**.
2. Tocá **Revocar TODAS las sesiones**.

Se anulan todos tus tokens y también se cierra tu sesión en todos los dispositivos.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| El otro programa da error 401 | El token venció o lo anulaste | Generá otro y reemplazalo |
