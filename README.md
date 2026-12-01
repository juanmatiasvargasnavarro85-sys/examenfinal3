# examenfinal3

## Paso 3: primer componente

Implementación del botón **Logout** observado en el diseño de referencia:
[Figma, marco 1:2](https://www.figma.com/design/rIKsIGOm8TSv6rkPoR90CA/Sin-t%C3%ADtulo?node-id=1-2).

Tecnologías: React Native, Expo y TypeScript.

### Atomic Design

`src/components/atoms/LogoutButton.tsx` es un **átomo**: una acción individual
que puede reutilizarse en distintas pantallas. Recibe la acción por `onPress`,
permite cambiar el texto con `label` y deshabilitar la interacción con `disabled`.
Incluye estados visuales normal, presionado y deshabilitado, y etiqueta accesible.

Se conservaron el texto blanco y el fondo rosado del botón observado. Los
valores de color y tamaño son aproximados a la referencia visual; se utiliza
una altura mínima de 44 para facilitar la interacción táctil.

### Ejecutar

Requisito: Node.js 20.19.4 o superior (se recomienda Node.js 22 LTS).

```sh
npm install
npm run web
```

Para un dispositivo móvil: `npm start` y usar un cliente compatible con Expo
SDK 54, o una compilación de desarrollo. El simulador iOS requiere macOS y Xcode.

### Uso del componente

```tsx
import { LogoutButton } from './src/components/atoms/LogoutButton';

<LogoutButton onPress={cerrarSesion} />
```

`App.tsx` contiene una demostración aislada: al presionar el botón aparece un
mensaje de confirmación. No hay autenticación integrada; en la aplicación real
se conecta `onPress` con la función de cierre de sesión.

### Verificación

```sh
npm run typecheck
npm run build:web
```

Para comprobar la interacción, abrir la demostración y presionar **Logout**.
Debe aparecer “Botón presionado correctamente.”

Documentación: [Pressable de React Native](https://reactnative.dev/docs/pressable).
