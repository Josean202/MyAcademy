# MyAcademy – Documentación del proyecto final

**Autor:** Josean Sepúlveda García  
**Institución:** Universidad Interamericana de Puerto Rico, Recinto de Fajardo  
**Curso:** COMP 2051  
**Correo electrónico:** josean0368@interfajardo.edu  
**Año:** 2026

## 1. Propósito del sitio web

MyAcademy es un sitio web educativo desarrollado para facilitar la organización académica de los estudiantes universitarios. Su propósito es centralizar en un solo lugar la información relacionada con los cursos, clases, tareas, exámenes y fechas importantes, permitiendo que el estudiante consulte sus responsabilidades y planifique su tiempo de manera organizada.

El proyecto surge de la necesidad de contar con una herramienta sencilla que permita dar seguimiento a las actividades pendientes y completadas. Es una adaptación web de la propuesta original de una aplicación móvil. Su diseño responsivo busca facilitar el acceso desde computadoras, tabletas y teléfonos móviles.

## 2. Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| HTML5 | Estructura semántica de las páginas, formularios, tablas, imágenes y navegación. |
| CSS3 | Diseño visual, colores, tipografía, distribución de elementos y adaptación a distintos tamaños de pantalla. |
| JavaScript | Interactividad, validación de formularios, calendario dinámico, filtros y gestión de actividades y cursos. |
| localStorage | Almacenamiento local de cursos y actividades en el navegador. |
| SVG | Formato del logotipo original de MyAcademy. |

El sitio utiliza JavaScript sin frameworks y no requiere instalar dependencias externas ni configurar una base de datos.

## 3. Instalación y ejecución

### Requisitos

- Una computadora con un navegador web moderno, como Chrome, Firefox, Edge o Safari.
- Visual Studio Code con la extensión Live Server, o Python 3 como alternativa para ejecutar un servidor local.
- El archivo ZIP del proyecto MyAcademy.

### Opción A: Visual Studio Code y Live Server

1. Descargar y descomprimir `MyAcademy_Final_Corregido.zip`.
2. Abrir Visual Studio Code.
3. Seleccionar **File > Open Folder** y abrir la carpeta `MyAcademy`.
4. Instalar la extensión Live Server si todavía no está instalada.
5. Localizar el archivo `index.html`.
6. Hacer clic derecho sobre el archivo y seleccionar **Open with Live Server**.
7. El sitio se abrirá en el navegador y se podrá navegar entre sus páginas.

### Opción B: servidor local con Python

Abrir una terminal dentro de la carpeta `MyAcademy` y ejecutar:

```bash
python -m http.server 8000
```

Si el sistema utiliza el comando `python3`, ejecutar `python3 -m http.server 8000`. Luego abrir `http://localhost:8000` en el navegador. Para detener el servidor, presionar Ctrl+C en la terminal.

Se recomienda utilizar un servidor local en lugar de abrir los archivos HTML directamente, ya que algunos navegadores restringen el almacenamiento compartido entre páginas abiertas mediante el sistema de archivos.

## 4. Estructura del proyecto

```text
MyAcademy/
├── index.html
├── calendario.html
├── tareas.html
├── cursos.html
├── agregar.html
├── autor.html
├── estilos.css
├── app.js
├── README.md
└── imagenes/
    └── logo.svg
```

| Archivo | Descripción |
|---|---|
| index.html | Página de inicio con resumen de cursos, actividades pendientes, próximas fechas y actividades del día. |
| calendario.html | Calendario interactivo que permite cambiar de mes y consultar actividades por fecha. |
| tareas.html | Listado de actividades con filtros, opciones para completar, reabrir y eliminar. |
| cursos.html | Consulta y registro de cursos, conteo de actividades pendientes y tabla de horarios. |
| agregar.html | Formulario para registrar actividades académicas con título, tipo, curso, fecha y detalles. |
| autor.html | Información del autor y del proyecto. |
| estilos.css | Hoja de estilos compartida por las páginas. |
| app.js | Lógica de interactividad y almacenamiento de datos. |
| README.md | Documentación del proyecto. |
| imagenes/logo.svg | Logotipo de MyAcademy. |

## 5. Funcionalidades y guía de uso

Para comenzar, el estudiante puede acceder a Inicio y consultar el resumen académico. En Cursos puede registrar una asignatura nueva. En Agregar actividad puede seleccionar un curso, introducir el título, tipo y fecha de la actividad, añadir detalles y guardar el registro. En Tareas puede filtrar las actividades, marcarlas como completadas, volver a marcarlas como pendientes o eliminarlas. En Calendario puede seleccionar una fecha para consultar las actividades correspondientes.

El sitio incluye formularios con validación, navegación entre páginas, enlaces internos para volver arriba, enlaces a otros portales y un enlace de correo electrónico del autor. También incorpora guías informativas diferenciadas, referencias por página, créditos de imágenes, una tabla semántica y elementos básicos de SEO.

## 6. Almacenamiento y limitaciones

Los cursos y actividades iniciales son ejemplos. Los cambios se almacenan mediante localStorage, por lo que permanecen en el mismo navegador y origen mientras no se eliminen los datos del sitio. No se requiere una cuenta de usuario ni un servidor de base de datos. La información no se sincroniza automáticamente entre dispositivos o navegadores. El proyecto es un prototipo académico y no se incluye un video.

## 7. Validación y publicación

Para completar los requisitos de entrega, se deben validar las seis páginas HTML mediante el [validador W3C](https://validator.w3.org/nu/) y la hoja de estilos mediante el [validador CSS](https://jigsaw.w3.org/css-validator/). Se recomienda corregir los errores que se identifiquen, guardar evidencia y comprobar el funcionamiento en diferentes navegadores y tamaños de pantalla.

El proyecto puede publicarse creando un repositorio en GitHub, subiendo el contenido de la carpeta MyAcademy y configurando GitHub Pages en **Settings > Pages**, seleccionando **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.

La validación oficial, las pruebas completas en navegadores y la publicación en GitHub quedan pendientes de confirmación.

## 8. Autor y créditos

Proyecto académico desarrollado por Josean Sepúlveda García para el curso COMP 2051 de la Universidad Interamericana de Puerto Rico, Recinto de Fajardo. El logotipo pertenece al proyecto original MyAcademy. Las referencias y los créditos correspondientes se incluyen en las páginas del sitio.

© 2026 Josean Sepúlveda García. MyAcademy.
