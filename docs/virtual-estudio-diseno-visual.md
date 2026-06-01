# Virtual Estudio - Diseño Visual y Experiencia de Usuario

> **Orden de lectura:** este documento deberá leerse y ejecutarse después de
> [`spec-virtual-estudio.md`](./spec-virtual-estudio.md) y
> [`virtual-estudio-doctor-ia.md`](./virtual-estudio-doctor-ia.md).
> Completa la secuencia de especificaciones necesarias para construir Virtual Estudio.

> **Regla de ejecución:** implementar únicamente lo definido en este documento. No inventar
> funcionalidades, textos, dependencias ni decisiones de diseño. Si falta información
> imprescindible, solicitar una aclaración antes de continuar. No considerar completa esta
> fase hasta implementar y verificar todos sus requisitos.

## 1. Objetivo

Definir una identidad visual clara, profesional y accesible para Virtual Estudio.

La interfaz deberá transmitir confianza y facilitar el acceso rápido a las funciones jurídicas principales. El diseño evitará elementos decorativos excesivos que dificulten la lectura o distraigan del análisis documental.

---

## 2. Identidad Visual

Virtual Estudio deberá utilizar una estética jurídica contemporánea:

* fondos claros para las pantallas de trabajo
* texto principal en azul oscuro o gris grafito
* acentos en verde petróleo para acciones principales
* acentos dorados discretos para destacar información institucional
* bordes suaves y sombras ligeras
* tipografía legible con jerarquía clara
* iconos simples para acciones conocidas

El diseño no deberá utilizar:

* fondos recargados detrás de formularios extensos
* animaciones rápidas o repetitivas
* textos con bajo contraste
* tarjetas innecesarias dentro de otras tarjetas
* imágenes genéricas que no representen el ámbito jurídico

---

## 3. Página Principal

La primera pantalla deberá permitir comprender y usar la plataforma sin recorrer una landing extensa.

### Encabezado

El navegador principal deberá incluir:

* logotipo y nombre **Virtual Estudio**
* Inicio
* Glosario
* Biblioteca
* Analizar contrato
* Ingresar o perfil del usuario

En dispositivos móviles, los enlaces deberán mostrarse dentro de un menú desplegable.

### Hero con Carrusel de Fondo

La página principal deberá incluir un hero visual de altura controlada, dejando visible el comienzo de la siguiente sección.

El fondo utilizará un carrusel de imágenes fotográficas relacionadas con la actividad jurídica:

1. escritorio profesional con documentos legales, lapicera y luz natural
2. biblioteca jurídica contemporánea con libros y espacio de lectura
3. profesional revisando un contrato en un entorno de oficina sobrio

Las imágenes deberán:

* ser horizontales y de alta calidad
* permitir leer claramente el texto superpuesto
* conservar el objeto principal visible en escritorio y móvil
* evitar rostros identificables en primer plano
* evitar marcas comerciales y texto incrustado
* usar una capa oscura uniforme para garantizar contraste

El hero deberá mostrar:

```txt
Virtual Estudio
Herramientas jurídicas claras, documentos útiles y análisis contractual asistido.

[Analizar contrato] [Explorar biblioteca]
```

### Animación del Carrusel

El carrusel deberá:

* cambiar de imagen cada 6 segundos
* utilizar una transición suave de opacidad de aproximadamente 800 ms
* permitir avanzar o retroceder manualmente
* mostrar indicadores discretos de posición
* pausar el cambio automático cuando el usuario interactúe con sus controles
* respetar `prefers-reduced-motion`
* mantener una imagen fija cuando el usuario prefiera reducir movimiento

La animación no deberá desplazar contenido ni modificar la altura del hero.

---

## 4. Accesos Principales

Debajo del hero se mostrarán accesos directos a las funciones más utilizadas:

* **Analizar un contrato:** carga temporal de documentos y acceso a Doctor IA.
* **Consultar glosario:** búsqueda de términos jurídicos explicados con claridad.
* **Explorar biblioteca:** modelos y documentos organizados por categoría.

Cada acceso deberá incluir:

* icono representativo
* título breve
* descripción de una línea
* acción clara

---

## 5. Pantallas de Trabajo

Las pantallas internas deberán priorizar la lectura y la productividad.

### Glosario

* buscador visible en la parte superior
* filtros por categoría
* lista escaneable de términos
* panel de detalle con definición y términos relacionados

### Biblioteca

* buscador y filtros compactos
* listado de documentos con tipo, categoría y fecha
* acción clara de descarga
* estados vacíos comprensibles

### Analizador de Contratos

* área de carga de archivos claramente delimitada
* estado visible del procesamiento
* documento y respuesta de Doctor IA organizados para lectura
* advertencia legal siempre visible
* acción para iniciar un nuevo análisis y borrar el contexto anterior

### Panel Administrativo

* navegación lateral compacta
* tablas para gestión de contenido
* formularios simples
* confirmación antes de eliminar registros
* estados de carga, éxito y error

---

## 6. Modal de API Key Personal

La conexión con OpenAI deberá respetar las reglas de seguridad definidas en la especificación principal.

El modal deberá:

* solicitar únicamente la API key personal
* explicar que la clave no se guarda en archivos ni base de datos
* informar que el consumo corresponde al saldo del usuario
* mostrar el contador de seguridad de 5 minutos
* incluir **Entendido** y **Borrar clave ahora**
* mantener contraste alto y lectura sencilla

El chat deberá mostrar un indicador compacto:

```txt
OpenAI conectado
La clave se elimina en 4:59
```

---

## 7. Diseño Responsive

La interfaz deberá adaptarse a:

* móvil desde 320 px
* tablet
* escritorio
* pantallas amplias

En móvil:

* el hero deberá reducir su altura
* los textos deberán conservar contraste y legibilidad
* los accesos principales deberán mostrarse en una columna
* los controles del carrusel deberán ser táctiles
* los formularios deberán ocupar el ancho disponible
* no deberá existir desplazamiento horizontal

---

## 8. Accesibilidad

El sistema deberá:

* usar HTML semántico
* permitir navegación mediante teclado
* incluir etiquetas accesibles en controles con iconos
* mantener contraste suficiente
* mostrar foco visible
* ofrecer textos alternativos para imágenes informativas
* respetar `prefers-reduced-motion`
* evitar que el carrusel impida leer o usar la interfaz

---

## 9. Recursos Visuales

Los archivos del carrusel deberán ubicarse en:

```txt
public/virtual-estudio/hero-desk.webp
public/virtual-estudio/hero-library.webp
public/virtual-estudio/hero-contract.webp
```

Si las imágenes no están disponibles durante el desarrollo, se deberá utilizar un fondo sólido temporal. No deberán utilizarse imágenes remotas como dependencia permanente de producción.

---

## 10. Criterios de Aceptación

El diseño visual se considerará completo cuando:

* la página principal muestre la marca Virtual Estudio en la primera pantalla
* el carrusel utilice tres imágenes jurídicas relevantes
* las imágenes cambien suavemente sin mover el contenido
* los controles manuales funcionen con mouse, teclado y pantalla táctil
* la preferencia de movimiento reducido detenga la animación automática
* los accesos principales sean visibles debajo del hero
* las pantallas internas conserven una estética consistente
* la interfaz funcione correctamente desde 320 px de ancho
