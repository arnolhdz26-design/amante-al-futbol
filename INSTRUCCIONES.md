# AMANTE AL FÚTBOL — guía de instalación

¡Tu paquete está listo para probarlo! Incluye la portada, secciones, fichas biográficas iniciales, animaciones y un panel de administración.

## 1. Qué funciona ahora
- La portada y sus secciones funcionan como página estática.
- El apartado de Leyendas abre perfiles individuales con biografías y trayectoria resumida.
- El panel permite probar el editor y guardar borradores en el almacenamiento local del navegador.
- La vista previa y el diseño adaptable funcionan sin configurar servicios externos.

## 2. Qué necesita configuración para funcionar en Internet
GitHub Pages solo aloja los archivos. Para que el panel tenga acceso privado real, publique noticias para todos y almacene fotos, hay que conectar Supabase (plan gratuito sujeto a límites y condiciones vigentes).

### Crear el proyecto Supabase
1. Entra en https://supabase.com/ y crea una cuenta/proyecto.
2. En Authentication > Users, crea tu usuario administrador con tu propio correo y contraseña.
3. En SQL Editor, ejecuta el contenido de `supabase/schema.sql`.
4. En Project Settings > API, copia Project URL y la clave `anon`/publishable (NO la `service_role`).
5. Abre `assets/config.js` y pega esos dos valores en `supabaseUrl` y `supabaseAnonKey`.
6. Guarda el archivo y vuelve a subirlo a GitHub.

No compartas tu contraseña, códigos de acceso ni la clave `service_role`. El panel no necesita la clave secreta de servicio.

## 3. Publicar en GitHub Pages
1. Entra en GitHub e inicia sesión.
2. Crea un repositorio nuevo. Puedes llamarlo `amante-al-futbol`.
3. Sube el contenido de esta carpeta (no solo el ZIP) al repositorio.
4. En el repositorio, abre Settings > Pages.
5. En Build and deployment, elige Deploy from a branch; selecciona `main` y `/ (root)`, y guarda.
6. Espera a que GitHub muestre la dirección de tu web en Pages.

GitHub puede cambiar los nombres de botones o menús. Si te atascas, mándame una captura ocultando correo, contraseñas y datos privados.

## 4. Entrar al panel
Abre la dirección de tu web y añade `/admin.html` al final. Ejemplo: `https://TU-USUARIO.github.io/amante-al-futbol/admin.html`.
Después de configurar Supabase, entra con el usuario que creaste en Authentication.

## 5. Guardar y publicar
- **Guardar sin publicar** guarda un borrador en el navegador y dispositivo donde lo creaste. No se ve en la página pública.
- **Publicar noticia** (con Supabase configurado y sesión iniciada) guarda la noticia en la base de datos para que aparezca en la portada.
- En modo demostración, el botón Publicar NO publica en Internet: muestra un aviso para evitar confusiones.

## 6. Imágenes y derechos de autor
Usa fotos propias, con licencia que permita su uso o con autorización. Una imagen encontrada en Google no queda libre por estar allí; dar crédito no sustituye el permiso. Escribe artículos originales y comprueba los datos antes de publicarlos.

## 7. Marcadores en directo y datos deportivos
La sección de resultados está preparada visualmente, pero los marcadores en directo requieren un proveedor de datos deportivos y una integración adicional. No se muestran resultados inventados.

## 8. Sobre las leyendas
Las fichas incluidas son biografías iniciales resumidas, no historiales completos. Verifica clubes, temporadas, premios y palmarés con fuentes oficiales antes de ampliar cada perfil. No se han incluido fotografías de jugadores sin licencia.

## 9. Seguridad
- No publiques contraseñas, claves secretas ni códigos de verificación.
- No uses la clave `service_role` en `assets/config.js`.
- La URL `/admin.html` no es secreta: la seguridad la proporciona Supabase Authentication y las políticas de acceso de `schema.sql`.
- Mantén el proyecto y sus dependencias actualizados.

Este paquete no crea cuentas externas ni publica la web por sí solo. Tú controlas tus cuentas y autorizas cada paso de publicación.
