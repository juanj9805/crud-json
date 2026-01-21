Tema: Hardware
Colores: Negro(##242323) celeste(#10b9e4)
Convencion nombre variables: camelCase ej(esteEsUnEjemploUsandoCamel)   
Iconografia: google icons (https://fonts.google.com/icons)
Framework CSS: boostrapt(https://getbootstrap.com/)

Kevin --------------------------------------
#### Plataforma Pública (Landing – Clientes)

##### Objetivo
Mostrar un catálogo de productos de forma clara, permitiendo a los clientes consultar productos disponibles y contactar directamente por WhatsApp.

##### Funcionalidades
- Visualizar solo productos en estado “Publicado”. 
- Mostrar información básica del producto:(1-Nombre, 2-Precio, 3-Indicador visual de disponibilidad, 4-Botón de contacto por producto(Redirección a WhatsApp con mensaje predefinido  del nombre del producto))

##### Reglas de visualización
- Publicado → Visible en la landing.
- Borrador → No visible en landing.
- Agotado → visible sin opcion de compra.
___
--------------------------------------------

#### Plataforma Administrativa

##### Objetivo
Gestionar el catálogo de productos, el inventario y los accesos administrativos del sistema.

Juan barrera -----------------------------------------------
##### Acceso y Seguridad
- Acceso mediante inicio de sesión.
- Rutas protegidas con guard para evitar accesos no autorizados.
- Opción de cerrar sesión de forma segura.
------------------------------------------------------------

juan carmona -------------------------------------
##### Gestión de Productos
- Registrar nuevos productos.
- Editar productos existentes.
- Visualizar listado completo de productos.
- Cambiar estado de cada producto:(Publicado, Borrador, Agotado)

##### Gestión de Inventario
- Mantener actualizado el estado de disponibilidad.
- Marcar productos como agotados.
- Publicar o despublicar productos según inventario.
----------------------------------------------------

Juan barrera ---------------------------------------
##### Gestión de Administradores y Roles
- Un administrador principal ya creado por defecto.
- Crear nuevos administradores desde el panel.
- Definir roles y permisos (admin(crear productos, modifica y crea roles admin), (vendedor(crear productos, modifica))).
- Controlar accesos según rol.
- Visualizar lista de administradores registrados.
---------------------------------------------------


Juan guzman y sabin---------------------------------
##### Persistencia de Datos
Datos a almacenar
Productos
Estados de productos (Publicado, Borrador, Agotado)
Roles

##### Relación entre plataformas
Cualquier cambio de estado(prdocuto) se refleja automáticamente en el catálogo público.
----------------------------------------------------