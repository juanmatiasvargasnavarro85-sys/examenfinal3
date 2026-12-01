# examenfinal3

Pantalla de perfil implementada en React Native con Expo y TypeScript a partir de la imagen y las especificaciones de Figma proporcionadas.

## Ejecutar

Requiere Node 20.19.4 o superior; se recomienda Node 22 LTS.

```sh
npm install
npm run web
```

## Atomic Design

- Átomos: AppIcon, Avatar y LogoutButton.
- Moléculas: NotificationButton y SettingRow.
- Organismos: ProfileCard, SettingsMenu y BottomNavigation.
- Plantilla: ProfileLayout organiza contenido y navegación inferior.
- Página: ProfilePage integra los datos y las acciones.

## Entregas

1. Repositorio: https://github.com/juanmatiasvargasnavarro85-sys/examenfinal3
2. Diseño: https://www.figma.com/design/rIKsIGOm8TSv6rkPoR90CA/Sin-t%C3%ADtulo?node-id=1-2
3. Primer componente: `src/components/organisms/ProfileCard.tsx`.
4. Segundo componente: `src/components/organisms/SettingsMenu.tsx`.
5. Vista completa: `src/pages/ProfilePage.tsx`.

La documentación de los cinco pasos se encuentra en `outputs/ExamenFinal3_Documentacion.docx`; las capturas reales están en `docs/`.

## Comportamiento

Las notificaciones y las opciones abren diálogos de demostración. Logout pide confirmación y cambia al estado de sesión cerrada; se puede volver a la pantalla. Inicio y Reservas informan que esas vistas no forman parte de esta entrega. No hay servidor ni autenticación real.

La pantalla usa fondo #F6F6F6, tarjetas blancas, texto Inter, botón #EB4646 y perfil activo #32B768. El ancho máximo es 375 y la altura de referencia es 812. En dispositivos bajos el contenido puede desplazarse y la barra inferior permanece visible. El avatar se muestra mediante una ventana visual sobre la referencia local; el resto de la interfaz son componentes independientes.

## Verificar

```sh
npm run typecheck
npm run build:web
```

Validación realizada en navegador: carga de la pantalla, Language, notificaciones, cancelar y confirmar Logout, volver a la demostración y ancho móvil de 320 px sin desbordamiento horizontal.
