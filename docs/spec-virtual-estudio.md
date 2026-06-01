# Especificación Funcional – Plataforma Jurídica con IA

> **Orden de lectura:** después de leer y ejecutar esta especificación funcional, se deberá
> continuar con [`virtual-estudio-doctor-ia.md`](./virtual-estudio-doctor-ia.md).
> Ese documento define el comportamiento de Doctor IA para producir respuestas breves,
> enfocadas y sin información inventada. Si existe una contradicción sobre el comportamiento
> del asistente jurídico, prevalecen sus reglas específicas.
>
> Luego se deberá leer y ejecutar
> [`virtual-estudio-diseno-visual.md`](./virtual-estudio-diseno-visual.md). Ese documento
> define el diseño visual, la experiencia responsive y el carrusel fotográfico de la página
> principal antes de implementar componentes visuales.

> **Regla de ejecución:** implementar únicamente lo definido en este documento. No inventar
> funcionalidades, textos, dependencias ni decisiones de diseño. Si falta información
> imprescindible, solicitar una aclaración antes de continuar. No avanzar al siguiente
> documento hasta completar y verificar esta fase.

## 1. Objetivo del Sistema

Desarrollar una plataforma web jurídica que permita a usuarios consultar información legal, acceder a documentos jurídicos y analizar contratos mediante inteligencia artificial.

La plataforma deberá ofrecer:

* Glosario jurídico administrable.
* Biblioteca de documentos y modelos legales.
* Panel administrativo para gestión de contenido.
* Chatbot jurídico impulsado por IA.
* Análisis de contratos y explicación de cláusulas.
* Detección de cláusulas potencialmente riesgosas.
* Procesamiento de documentos escaneados mediante OCR.
* Exportación de informes en PDF.

El sistema deberá priorizar:

* simplicidad de uso
* privacidad documental
* seguridad de la información
* mantenibilidad
* modularidad
* escalabilidad funcional

---

# 2. Arquitectura General del Sistema

La plataforma utilizará una arquitectura frontend modular basada en ecosistemas especializados por función.

## Jerarquía tecnológica

```txt
Astro (arquitectura principal)
        ↓
Vue.js (ecosistema frontend principal)
        ↓
React (ecosistema complementario)
```

### Astro (Arquitectura Principal)

Astro actuará como framework principal de organización y composición del sistema.

Responsabilidades:

* organización general del proyecto
* composición de páginas
* estructura modular
* optimización del rendimiento
* integración entre ecosistemas frontend

---

### Ecosistema Vue.js (Principal)

Vue.js será el ecosistema frontend principal de la plataforma.

Será utilizado para:

* interfaz principal
* glosario jurídico
* biblioteca de documentos
* formularios
* navegación
* panel administrativo
* gestión de contenido
* vistas CRUD

---

### Ecosistema React (Complementario)

React podrá utilizarse en funciones específicas que requieran componentes interactivos avanzados o reutilización de experiencia previa.

Ejemplos de uso:

* chatbot jurídico con IA
* renderizado dinámico de respuestas
* visualización interactiva del análisis contractual
* componentes de experiencia de usuario avanzada

---

### Integración técnica prevista

La plataforma contará con una separación clara entre frontend y backend, donde Astro actúa como orquestador de la experiencia, Vue.js construye la interfaz principal y React agrega widgets interactivos puntuales.

Responsabilidades técnicas adicionales:

* backend basado en API REST o GraphQL para servicios de glosario, documentos, usuarios y análisis IA
* base de datos relacional (por ejemplo PostgreSQL) para contenido jurídico, categorías y usuarios
* consumo de servicios de IA/OCR mediante APIs externas o microservicios internos
* gestión de sesiones temporales para contratos privados sin persistencia automática
* conexión temporal a OpenAI mediante una API key personal aportada por cada usuario
* implementación de seguridad web básica (TLS, autenticación, autorización, protección CSRF/XSS)

---

## 3. Modelo General de Datos

La plataforma utilizará una base de datos relacional para organizar el contenido jurídico y administrativo.

### Categorías

Permitirá organizar contenido jurídico.

Ejemplos:

* Laboral
* Civil
* Comercial
* Penal
* Administrativo

Campos funcionales:

* identificador
* nombre
* descripción

---

### Glosario Jurídico

Permitirá administrar términos legales y definiciones explicadas en lenguaje claro.

Campos funcionales:

* identificador
* término jurídico
* definición
* categoría
* fecha de creación

Ejemplo:

**Término:** Cláusula leonina

**Definición:** cláusula contractual que beneficia de forma excesiva a una de las partes.

---

### Biblioteca de Documentos

Permitirá administrar documentos, plantillas y modelos jurídicos.

Campos funcionales:

* identificador
* título
* descripción
* categoría
* archivo asociado
* fecha de subida

Ejemplos:

* contrato de locación
* intimación laboral
* poder simple
* modelo de demanda

---

### Usuarios

Permitirá gestionar accesos y permisos.

Campos funcionales:

* identificador
* nombre
* correo electrónico
* rol
* estado de acceso
* fecha de creación

---

## 4. Roles y Permisos del Sistema

### Administrador

Permisos:

* gestionar glosario jurídico
* gestionar documentos
* administrar usuarios
* supervisar funcionamiento general del sistema
* revisar funcionamiento del servicio IA

---

### Editor

Permisos:

* crear contenido
* editar contenido jurídico
* cargar documentos
* actualizar categorías

Restricciones:

* sin administración de usuarios
* sin configuración general del sistema

---

### Usuario

Permisos:

* consultar glosario jurídico
* descargar documentos disponibles
* analizar contratos mediante IA
* exportar informes PDF

Restricciones:

* sin acceso al panel administrativo

---

# 5. Requerimientos Funcionales

## Módulo 1 – Glosario Jurídico

### F1.1 Consulta Pública

El usuario podrá visualizar términos jurídicos organizados por categorías.

El sistema deberá permitir:

* navegación simple
* búsqueda rápida
* lectura de definiciones claras

---

### F1.2 Buscador Reactivo

El usuario podrá buscar términos en tiempo real.

Características:

* búsqueda instantánea
* filtrado por palabra clave
* filtrado por categoría

---

### F1.3 Vista Detallada

Cada término jurídico deberá mostrar:

* nombre del término
* definición explicada
* categoría
* términos relacionados (si aplica)

---

## Módulo 2 – Biblioteca de Documentos

### F2.1 Consulta Pública

El usuario podrá visualizar documentos jurídicos disponibles.

Ejemplos:

* contratos
* modelos de escritos
* plantillas jurídicas

---

### F2.2 Descarga de Documentos

El usuario podrá descargar documentos autorizados.

El sistema deberá:

* abrir archivo disponible
* validar acceso si corresponde
* organizar documentos por categoría

---

### F2.3 Filtros

El sistema deberá permitir búsqueda mediante:

* categoría
* palabra clave
* fecha

---

## Módulo 3 – Panel Administrativo

### F3.1 Autenticación

El sistema contará con acceso autenticado para administradores y editores.

---

### F3.2 Gestión de Glosario

Permitirá:

* crear términos
* editar términos
* eliminar términos
* categorizar contenido

---

### F3.3 Gestión Documental

Permitirá:

* subir documentos
* editar información asociada
* actualizar archivos
* organizar contenido

---

### F3.4 Gestión de Usuarios

Permitirá:

* alta de usuarios
* edición de permisos
* control de acceso
* activación y desactivación

---

## Módulo 4 – Chatbot Jurídico con IA

### F4.1 Carga de Contratos

El usuario podrá cargar contratos o documentos jurídicos para análisis.

Formatos previstos:

* PDF
* Word
* documentos compatibles

---

### F4.2 Procesamiento Temporal

El sistema deberá:

1. recibir archivo
2. extraer contenido textual
3. analizar contenido
4. eliminar contexto temporal al finalizar sesión

El sistema no almacenará contratos privados por defecto.

---

### F4.3 Chat Jurídico

El usuario podrá:

* pedir explicaciones
* solicitar resúmenes
* consultar obligaciones
* comprender cláusulas
* realizar preguntas contextuales sobre el documento

Ejemplos:

> "¿Qué obligaciones tengo?"

> "Explícame esta cláusula"

> "¿Hay penalidades?"

---

### F4.4 Respuesta Progresiva

La respuesta de la IA deberá visualizarse progresivamente para mejorar experiencia de uso.

---

### F4.5 Memoria Temporal

El contexto del contrato existirá únicamente durante la sesión activa.

Al cerrar sesión o abandonar la plataforma:

* se eliminará el contrato temporal
* se eliminará el historial temporal del análisis

---

### F4.6 Conexión Personal con OpenAI

Cada usuario deberá utilizar su propia API key de OpenAI para consumir únicamente su saldo personal.

El sistema deberá:

1. solicitar exclusivamente la API key personal
2. enviar la clave al backend mediante una conexión segura
3. validar la clave con OpenAI antes de habilitar Doctor IA
4. conservar la clave únicamente en memoria temporal
5. evitar guardarla en archivos, base de datos o `localStorage`
6. permitir eliminarla manualmente mediante la acción **Borrar clave ahora**
7. eliminarla automáticamente al cerrar la vista o vencer el plazo de seguridad

El formulario no deberá solicitar el correo electrónico ni la contraseña de OpenAI.

---

### F4.7 Modal de Seguridad y Vencimiento

Después de validar la API key, el sistema mostrará un modal de seguridad.

El modal deberá:

* informar que la clave es temporal
* mostrar una cuenta regresiva visible de 5 minutos
* incluir la acción **Entendido** para continuar
* incluir la acción **Borrar clave ahora** para eliminarla inmediatamente

El chat deberá mostrar también el tiempo restante y permitir volver a abrir el modal.

El vencimiento será absoluto: enviar mensajes no reiniciará el contador. Al finalizar los 5 minutos, la clave se eliminará de la memoria y el usuario deberá ingresarla nuevamente para continuar.

---

### F4.8 Comportamiento Controlado de Doctor IA

Doctor IA deberá responder de manera breve, enfocada y orientativa. No deberá inventar cláusulas, normas, fechas ni hechos.

Las reglas detalladas, el prompt base y los casos de prueba se encuentran en la especificación específica de Doctor IA:

* [`virtual-estudio-doctor-ia.md`](./virtual-estudio-doctor-ia.md)

---

## Módulo 5 – Detección de Cláusulas Riesgosas

### F5.1 Auditoría Contractual

La IA deberá identificar posibles riesgos contractuales.

Ejemplos:

* penalidades excesivas
* renuncia de derechos
* obligaciones abusivas
* plazos ambiguos
* cláusulas poco claras
* rescisión unilateral
* responsabilidades desproporcionadas

---

### F5.2 Resultado del Análisis

El sistema deberá mostrar:

* nivel de riesgo
* fragmento detectado
* explicación simplificada
* recomendación orientativa

---

### F5.3 Advertencia Legal

La plataforma deberá informar:

> La interpretación realizada mediante IA tiene carácter orientativo y no reemplaza asesoramiento jurídico profesional.

---

## Módulo 6 – OCR para Documentos Escaneados

### F6.1 Detección Automática

El sistema verificará si un documento contiene texto legible.

Si el archivo no posee texto utilizable:

* deberá ejecutarse OCR automáticamente

---

### F6.2 Archivos Compatibles

El sistema podrá procesar:

* PDF escaneados
* JPG
* PNG

---

### F6.3 Validación de Calidad

El sistema deberá informar errores relacionados con:

* documento ilegible
* baja resolución
* texto insuficiente
* mala calidad de imagen

---

## Módulo 7 – Exportación de Informe PDF

### F7.1 Exportación

El usuario podrá exportar un informe del análisis contractual.

---

### F7.2 Contenido del Informe

El informe podrá incluir:

* nombre del documento
* fecha de análisis
* resumen ejecutivo
* cláusulas riesgosas detectadas
* explicaciones simplificadas
* observaciones
* advertencia legal

---

### F7.3 Privacidad

El informe será generado temporalmente y no persistirá automáticamente salvo configuración explícita del sistema.

---

## 8. Requisitos No Funcionales

La plataforma deberá cumplir requisitos no funcionales claros para sostener el funcionamiento operativo.

* Seguridad: cifrado TLS, control de acceso RBAC, validación de entrada, protección CSRF/XSS, manejo seguro de archivos cargados y tratamiento temporal de API keys personales sin persistencia.
* Privacidad: no almacenar contratos privados de usuarios por defecto, eliminar datos temporales al cerrar sesión o terminar la sesión, y evitar exportar información sensible sin confirmación.
* Rendimiento: carga inicial de páginas en menos de 2 segundos, búsqueda en glosario y biblioteca en menos de 1 segundo, tiempos de respuesta de análisis IA orientados a la experiencia de uso (<15 segundos para respuestas breves).
* Escalabilidad: separación entre frontend y backend, servicios desacoplados para IA/OCR, y posibilidad de escalar componentes según demanda.
* Mantenibilidad: código modular, reutilizable y documentado; uso de convenciones claras; y definición de pruebas unitarias y de integración para los módulos principales.
* Disponibilidad y recuperación: copias de seguridad periódicas de la base de datos, manejo de errores claros para el usuario y registro de eventos relevantes sin exponer datos sensibles.

## 9. Criterios de Aceptación

Se definirá un criterio de aceptación mínimo para cada módulo y función crítica del sistema.

* Glosario Jurídico: el usuario puede buscar términos, filtrar por categoría y ver una definición detallada para cada término.
* Biblioteca de Documentos: el usuario puede ver documentos disponibles, filtrar por categoría/fecha y descargar archivos autorizados.
* Panel Administrativo: administradores y editores pueden autenticarse y realizar operaciones CRUD correspondientes a su rol.
* Chatbot Jurídico con IA: el usuario puede cargar un documento, recibir un análisis contextual y hacer preguntas sobre obligaciones y cláusulas.
* Conexión Personal con OpenAI: el usuario puede validar su API key, visualizar el contador de 5 minutos y eliminar la clave manualmente. El sistema la descarta automáticamente al vencer el plazo sin persistirla.
* Control de Respuestas: Doctor IA cumple las reglas y los casos de prueba definidos en [`virtual-estudio-doctor-ia.md`](./virtual-estudio-doctor-ia.md).
* Detección de Cláusulas Riesgosas: la plataforma muestra nivel de riesgo, fragmentos identificados y recomendaciones orientativas.
* OCR: los archivos escaneados se procesan automáticamente cuando no contienen texto legible, y el sistema informa calidad insuficiente.
* Exportación PDF: el usuario puede generar y descargar un informe de análisis contractual con información relevante y advertencia legal.

Cada criterio deberá verificarse con al menos un caso de uso básico y una prueba funcional para asegurar que la función cumple su propósito.

---

# 6. Flujo General de Navegación

```txt
Inicio
 ├── Glosario Jurídico
 ├── Biblioteca de Documentos
 ├── Analizador de Contratos con IA
 │      └── Conexión temporal con API key personal
 └── Login
        └── Panel Administrativo
```

### Flujo de análisis contractual

```txt
Usuario carga contrato
        ↓
Validación del archivo
        ↓
Extracción de texto
        ↓
OCR (si corresponde)
        ↓
Análisis IA
        ↓
Detección de cláusulas riesgosas
        ↓
Visualización del resultado
        ↓
Exportación PDF (opcional)
```

### Flujo de conexión temporal con OpenAI

```txt
Usuario ingresa su API key personal
        ↓
Validación segura mediante backend
        ↓
Modal de seguridad con contador de 5 minutos
        ↓
Uso temporal de Doctor IA
        ↓
Eliminación manual o automática de la API key
```

---

# 7. Requerimientos No Funcionales

## Rendimiento

El sistema deberá:

* responder de forma fluida
* optimizar carga de contenido
* mantener navegación rápida
* minimizar procesamiento innecesario

---

## Seguridad

El sistema deberá:

* proteger información sensible
* validar archivos subidos
* restringir accesos administrativos
* prevenir accesos no autorizados

---

## Privacidad

El sistema deberá:

* no almacenar contratos privados por defecto
* utilizar procesamiento temporal
* eliminar contexto contractual luego de la sesión
* minimizar persistencia de datos sensibles
* no almacenar API keys personales en archivos, base de datos o localStorage

---

## Escalabilidad

La arquitectura deberá permitir:

* incorporación de nuevas áreas jurídicas
* ampliación de módulos
* incorporación de nuevos ecosistemas frontend
* expansión funcional del sistema IA

---

# 8. Manejo de Errores

El sistema deberá mostrar errores claros y comprensibles.

Casos previstos:

* archivo no soportado
* documento ilegible
* error OCR
* error de autenticación
* fallo temporal del sistema
* error del servicio IA
* API key ausente o inválida
* API key eliminada por vencimiento de seguridad
* archivo excede tamaño permitido

Ejemplos de mensajes:

> "El archivo seleccionado no es compatible."

> "No se pudo detectar texto legible en el documento."

> "El análisis no pudo completarse. Intente nuevamente."

> "Debe iniciar sesión para acceder a esta función."

> "No se pudo validar la API key. Revise que sea correcta."

> "La API key se eliminó automáticamente después de 5 minutos por seguridad."

---

# 9. Principios del Sistema

La plataforma priorizará:

* facilidad de uso
* seguridad jurídica y tecnológica
* privacidad documental
* mantenibilidad
* modularidad
* organización por ecosistemas especializados
* experiencia de usuario clara y pedagógica

---

# 10. Roadmap Futuro

Posibles extensiones futuras/ version de pago:

* comparación entre contratos
* referencias normativas automáticas
* análisis multi jurisdicción
* persistencia opcional de historial
* estadísticas del sistema
* mejoras del motor de IA
* ampliación documental

Identidad del Sistema
Nombre de la Plataforma

Virtual Estudio

Plataforma jurídica digital orientada a la consulta, administración documental y análisis contractual asistido mediante inteligencia artificial.

Asistente Jurídico con IA

Doctor IA

El sistema contará con un asistente jurídico conversacional denominado Doctor IA, especializado en:

explicación de contratos
interpretación orientativa de cláusulas
detección de cláusulas potencialmente riesgosas
lenguaje jurídico simplificado
asistencia contextual sobre documentos analizados

Las reglas específicas para limitar respuestas imprecisas, extensas o fuera de alcance se definen en:

[`virtual-estudio-doctor-ia.md`](./virtual-estudio-doctor-ia.md)

Doctor IA tendrá un enfoque pedagógico y orientativo, aclarando que sus respuestas no reemplazan asesoramiento jurídico profesional.
