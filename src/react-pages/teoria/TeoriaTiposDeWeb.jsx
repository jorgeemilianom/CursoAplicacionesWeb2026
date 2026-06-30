import { Link } from 'react-router-dom'
import '../docs/DocPage.css'

function TeoriaTiposDeWeb() {
  return (
    <div className="doc-page">
      <div className="doc-page__inner">

        <div className="doc-page__breadcrumb">
          <Link to="/docs">Docs</Link>
          <span>›</span>
          <span>Tipos de Productos Web</span>
        </div>

        <div className="doc-page__header">
          <span className="doc-page__tipo doc-page__tipo--teoria">Teoría</span>
          <h1>Tipos de Productos Web</h1>
          <p>
            No todas las webs son iguales. Antes de elegir una tecnología, hay que entender
            qué tipo de producto estamos construyendo. Cada categoría tiene características,
            casos de uso y stacks tecnológicos distintos.
          </p>
        </div>

        <div className="doc-page__content">

          <div className="doc-section">
            <h2>CMS</h2>
            <p>
              Un <strong>CMS (Content Management System)</strong> es una plataforma que integra
              backend, frontend y base de datos en una sola solución. Permite crear y gestionar
              contenido sin escribir código.
            </p>
            <p>
              El ejemplo más popular es <strong>WordPress</strong>, que corre en un servidor y
              genera las páginas HTML en cada petición (renderizado del lado del servidor).
            </p>
            <ul>
              <li><strong>Tecnologías:</strong> WordPress, Drupal, Joomla</li>
              <li><strong>Ideal para:</strong> blogs, sitios institucionales, e-commerce básico</li>
              <li><strong>Ventaja:</strong> sin código, administración visual</li>
              <li><strong>Desventaja:</strong> poco control, rendimiento limitado, hosting con PHP + MySQL</li>
            </ul>
            <div className="alert alert--info">
              <span className="alert__icon">ℹ️</span>
              <span>WordPress mueve más del 40% de la web, pero no significa que sea la mejor opción para todo.</span>
            </div>
          </div>

          <div className="doc-section">
            <h2>Landing Page</h2>
            <p>
              Una <strong>Landing Page</strong> es una página única, estática y optimizada para
              convertir visitantes en clientes o leads. Su objetivo es uno solo: que el usuario
              realice una acción (comprar, suscribirse, descargar).
            </p>
            <ul>
              <li><strong>Tecnologías:</strong> HTML + CSS + JS, AstroJS</li>
              <li><strong>Ideal para:</strong> campañas de marketing, lanzamiento de productos, portfolios</li>
              <li><strong>Ventaja:</strong> carga ultra rápida, sin backend, fácil de deployar</li>
              <li><strong>Desventaja:</strong> no es interactiva, no persiste datos</li>
            </ul>
            <div className="alert alert--success">
              <span className="alert__icon">✅</span>
              <span>AstroJS es ideal para landing pages: genera HTML estático puro en build time, con rendimiento perfecto.</span>
            </div>
          </div>

          <div className="doc-section">
            <h2>Página Web</h2>
            <p>
              Una <strong>Página Web</strong> (o sitio web) es un conjunto de páginas con
              contenido estático o semi-estático. Puede tener múltiples secciones pero sin
              una lógica de aplicación compleja.
            </p>
            <ul>
              <li><strong>Tecnologías:</strong> HTML + CSS + JS, AstroJS</li>
              <li><strong>Ideal para:</strong> sitios corporativos, portfolios, documentación, blogs con contenido en archivos</li>
              <li><strong>Ventaja:</strong> sencillo, rápido, barato de hostear</li>
              <li><strong>Desventaja:</strong> sin estado de usuario ni interactividad avanzada</li>
            </ul>
          </div>

          <div className="doc-section">
            <h2>Web App</h2>
            <p>
              Una <strong>Web App</strong> es una aplicación que corre en el navegador y tiene
              lógica de negocio real: usuarios, autenticación, datos, interacciones complejas.
              Es el tipo de proyecto más común en el desarrollo web moderno.
            </p>
            <ul>
              <li><strong>Tecnologías:</strong> AstroJS, React, React + TypeScript</li>
              <li><strong>Ideal para:</strong> dashboards, plataformas, herramientas internas, SaaS</li>
              <li><strong>Ventaja:</strong> muy flexible, gran ecosistema</li>
              <li><strong>Desventaja:</strong> requiere más configuración y decisiones de arquitectura</li>
            </ul>
          </div>

          <div className="doc-section">
            <h2>SPA — Single Page Application</h2>
            <p>
              Una <strong>SPA</strong> carga una única página HTML y navega entre vistas
              actualizando el DOM dinámicamente, sin recargar el navegador. La navegación es
              instantánea porque todo el JavaScript ya está descargado.
            </p>
            <ul>
              <li><strong>Tecnologías:</strong> React, React + TypeScript</li>
              <li><strong>Ideal para:</strong> apps con mucha interactividad, dashboards, herramientas tipo escritorio</li>
              <li><strong>Ventaja:</strong> experiencia de usuario fluida, sin recargas</li>
              <li><strong>Desventaja:</strong> primer carga lenta (descarga todo el JS), mala indexación en buscadores sin SSR</li>
            </ul>
            <div className="alert alert--warning">
              <span className="alert__icon">⚠️</span>
              <span>Las SPAs tienen problemas de SEO porque los buscadores ven una página vacía. Para sitios que necesitan posicionamiento, considerar SSR o SSG.</span>
            </div>
          </div>

          <div className="doc-section">
            <h2>PWA — Progressive Web App</h2>
            <p>
              Una <strong>PWA</strong> es una web app que puede comportarse como una app nativa:
              instalable en el dispositivo, funciona offline (con Service Workers), tiene icono
              en el home screen y puede recibir notificaciones push.
            </p>
            <ul>
              <li><strong>Tecnologías:</strong> AstroJS, React + TypeScript</li>
              <li><strong>Ideal para:</strong> apps que necesitan funcionar sin internet, experiencia móvil nativa</li>
              <li><strong>Ventaja:</strong> una sola base de código para web y "app", sin pasar por app stores</li>
              <li><strong>Desventaja:</strong> acceso limitado a hardware del dispositivo comparado con apps nativas</li>
            </ul>
            <div className="alert alert--info">
              <span className="alert__icon">ℹ️</span>
              <span>Para ser PWA se necesita un <code>manifest.json</code> y un Service Worker registrado.</span>
            </div>
          </div>

          <div className="doc-section">
            <h2>Micro-FrontEnd</h2>
            <p>
              Los <strong>Micro-Frontends</strong> aplican el concepto de microservicios al
              frontend: dividen una aplicación grande en partes independientes, desarrolladas
              y deployadas por equipos distintos, posiblemente con tecnologías distintas.
            </p>
            <p>
              Un shell principal compone las piezas en runtime. Cada equipo puede usar su
              propio framework (React, Vue, etc.) sin afectar a los demás.
            </p>
            <ul>
              <li><strong>Tecnologías:</strong> AstroJS (como shell), React + TypeScript, React, Vue</li>
              <li><strong>Ideal para:</strong> aplicaciones enterprise, equipos grandes y distribuidos</li>
              <li><strong>Ventaja:</strong> autonomía de equipos, deployments independientes, tecnología heterogénea</li>
              <li><strong>Desventaja:</strong> complejidad operativa alta, overhead de comunicación entre módulos</li>
            </ul>
            <div className="alert alert--warning">
              <span className="alert__icon">⚠️</span>
              <span>Los micro-frontends resuelven problemas organizacionales, no técnicos. Solo tiene sentido en proyectos con múltiples equipos.</span>
            </div>
          </div>

          <div className="doc-section">
            <h2>Resumen comparativo</h2>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Complejidad</th>
                    <th>Tecnologías típicas</th>
                    <th>Caso de uso</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>CMS</td>
                    <td>Baja (sin código)</td>
                    <td>WordPress</td>
                    <td>Blog, sitio institucional</td>
                  </tr>
                  <tr>
                    <td>Landing Page</td>
                    <td>Baja</td>
                    <td>HTML/CSS/JS, Astro</td>
                    <td>Campaña de marketing</td>
                  </tr>
                  <tr>
                    <td>Página Web</td>
                    <td>Baja-Media</td>
                    <td>HTML/CSS/JS, Astro</td>
                    <td>Sitio corporativo, portfolio</td>
                  </tr>
                  <tr>
                    <td>Web App</td>
                    <td>Media-Alta</td>
                    <td>Astro, React, React TS</td>
                    <td>Dashboard, SaaS, plataforma</td>
                  </tr>
                  <tr>
                    <td>SPA</td>
                    <td>Media</td>
                    <td>React, React TS</td>
                    <td>App interactiva sin recargas</td>
                  </tr>
                  <tr>
                    <td>PWA</td>
                    <td>Media-Alta</td>
                    <td>Astro, React TS</td>
                    <td>App instalable, offline-first</td>
                  </tr>
                  <tr>
                    <td>Micro-FrontEnd</td>
                    <td>Alta</td>
                    <td>Astro, React TS, React, Vue</td>
                    <td>Enterprise, múltiples equipos</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        <div className="doc-page__nav">
          <Link to="/docs/teoria-custom-hooks">← Custom Hooks</Link>
        </div>

      </div>
    </div>
  )
}

export default TeoriaTiposDeWeb
