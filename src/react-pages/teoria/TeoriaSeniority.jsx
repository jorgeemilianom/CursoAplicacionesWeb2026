import { Link } from 'react-router-dom'
import '../docs/DocPage.css'

function TeoriaSeniority() {
  return (
    <div className="doc-page">
      <div className="doc-page__inner">

        <div className="doc-page__breadcrumb">
          <Link to="/docs">Docs</Link>
          <span>›</span>
          <span>Niveles de Seniority</span>
        </div>

        <div className="doc-page__header">
          <span className="doc-page__tipo doc-page__tipo--teoria">Teoría</span>
          <h1>Niveles de Seniority en Desarrollo Web</h1>
          <p>
            En la industria del software existe una escala de seniority que describe el nivel
            de experiencia, autonomía y responsabilidad de un developer. Entender en qué nivel
            estás y qué se espera del siguiente te ayuda a crecer con dirección.
          </p>
        </div>

        <div className="doc-page__content">

          <div className="doc-section">
            <h2>La escala de seniority</h2>
            <p>
              La progresión clásica en la industria va de menor a mayor responsabilidad:
            </p>
            <div className="alert alert--info">
              <span className="alert__icon">ℹ️</span>
              <span>
                <strong>Trainee → Jr → SSR → SR</strong>. Dentro de cada nivel existen sub-etapas
                (entry, mid, adv) que representan el grado de madurez dentro de ese rol.
              </span>
            </div>
            <p>
              El factor más importante para avanzar no es solo el tiempo, sino la
              <strong> capacidad de aprendizaje</strong>: qué tan rápido incorporás nuevos
              conocimientos, resolvés problemas que no viste antes y aplicás lo aprendido en contextos distintos.
            </p>
          </div>

          <div className="doc-section">
            <h2>Trainee</h2>
            <p>
              Es el punto de entrada a la industria. Un Trainee está aprendiendo los fundamentos
              mientras trabaja. Generalmente no tiene experiencia laboral previa en desarrollo.
            </p>
            <ul>
              <li>Está en proceso de aprender las herramientas básicas (Git, HTML, CSS, JS).</li>
              <li>Necesita guía constante y revisión de su código.</li>
              <li>Su objetivo es adquirir autonomía para tareas simples.</li>
              <li>Puede cumplir funciones de <strong>analista</strong>: investigar, documentar, testear.</li>
            </ul>
            <div className="alert alert--warning">
              <span className="alert__icon">⚠️</span>
              <span>No se espera que un Trainee entregue features completas solo. Se espera que aprenda y haga preguntas.</span>
            </div>
          </div>

          <div className="doc-section">
            <h2>Jr Developer</h2>
            <p>
              Ya sabe hacer desarrollos. Puede tomar una tarea concreta y llevarla adelante,
              y puede colaborar dentro de un equipo siguiendo las convenciones del proyecto.
            </p>
            <p>
              Dentro del nivel Jr existen tres sub-etapas:
            </p>
            <ul>
              <li><strong>Jr (entry):</strong> recién sale de la etapa Trainee. Resuelve tareas acotadas con supervisión ocasional.</li>
              <li><strong>Jr mid:</strong> más fluido. Resuelve bugs, implementa features pequeñas, empieza a hacer code review.</li>
              <li><strong>Jr adv:</strong> casi autónomo en tareas definidas. Empieza a proponer soluciones, no solo ejecutarlas.</li>
            </ul>
            <div className="alert alert--info">
              <span className="alert__icon">ℹ️</span>
              <span>Un Jr adv sólido está muy cerca de un SSR. La diferencia suele ser la amplitud de contexto y la capacidad de diseñar soluciones desde cero.</span>
            </div>
          </div>

          <div className="doc-section">
            <h2>SSR Developer (Semi-Senior)</h2>
            <p>
              El nivel SSR o Semi-Senior es el más amplio y donde más tiempo suele pasarse.
              Un SSR puede tomar una tarea ambigua, descomponerla y resolverla con poca supervisión.
            </p>
            <ul>
              <li><strong>SSR (entry):</strong> demuestra autonomía en features completas. Puede estimar tiempos con razonable precisión.</li>
              <li><strong>SSR mid:</strong> propone arquitecturas para módulos. Da feedback útil en code reviews. Empieza a mentorear Juniors.</li>
              <li><strong>SSR adv:</strong> lidera features complejas. Detecta problemas de diseño antes de que se conviertan en deuda técnica.</li>
            </ul>
            <p>
              La diferencia más visible entre un Jr adv y un SSR es la <strong>proactividad</strong>:
              el SSR no espera que le digan qué hacer, identifica qué necesita hacerse.
            </p>
          </div>

          <div className="doc-section">
            <h2>SR Developer (Senior)</h2>
            <p>
              Un Senior no solo escribe buen código: diseña sistemas, toma decisiones de arquitectura
              y eleva el nivel de todo el equipo. Su impacto va más allá de las tareas que toca personalmente.
            </p>
            <ul>
              <li><strong>SR mid:</strong> referente técnico del equipo. Define estándares, lidera discusiones técnicas, colabora con producto y diseño.</li>
              <li><strong>SR adv:</strong> visión de sistema completo. Puede diseñar la arquitectura de un producto nuevo, gestionar la deuda técnica estratégicamente y habilitar a otros a crecer.</li>
            </ul>
            <div className="alert alert--success">
              <span className="alert__icon">✅</span>
              <span>
                Un buen Senior hace que los developers a su alrededor sean mejores. Si subís tu nivel
                pero el equipo no mejora, todavía no llegaste.
              </span>
            </div>
          </div>

          <div className="doc-section">
            <h2>Resumen comparativo</h2>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Nivel</th>
                    <th>Autonomía</th>
                    <th>Alcance</th>
                    <th>Lo que se espera</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Trainee</td>
                    <td>Muy baja</td>
                    <td>Tareas guiadas</td>
                    <td>Aprender, preguntar, no bloquearse sin avisar</td>
                  </tr>
                  <tr>
                    <td>Jr</td>
                    <td>Parcial</td>
                    <td>Tareas definidas</td>
                    <td>Ejecutar y colaborar con supervisión ocasional</td>
                  </tr>
                  <tr>
                    <td>SSR</td>
                    <td>Alta</td>
                    <td>Features completas</td>
                    <td>Resolver ambigüedad, estimar, mentorear</td>
                  </tr>
                  <tr>
                    <td>SR</td>
                    <td>Total</td>
                    <td>Sistema / producto</td>
                    <td>Diseñar, decidir, multiplicar el equipo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="doc-section">
            <h2>¿Qué hace crecer el seniority?</h2>
            <p>
              El tiempo en la industria ayuda, pero no es suficiente. Lo que realmente acelera
              el crecimiento es:
            </p>
            <ul>
              <li><strong>Variedad de proyectos:</strong> enfrentarse a problemas distintos fuerza el aprendizaje.</li>
              <li><strong>Capacidad de aprendizaje:</strong> los mejores developers aprenden tecnologías nuevas rápido porque entienden los fundamentos.</li>
              <li><strong>Mentoría:</strong> tanto recibirla como darla. Explicarle algo a alguien consolida tu propio entendimiento.</li>
              <li><strong>Code review:</strong> leer y criticar código ajeno (con respeto) es una de las formas más efectivas de aprender.</li>
              <li><strong>Interés genuino:</strong> los que avanzan rápido son los que programan porque les gusta, no solo para cumplir el horario.</li>
            </ul>
          </div>

        </div>

        <div className="doc-page__nav">
          <Link to="/docs/teoria-tipos-de-web">← Tipos de Productos Web</Link>
        </div>

      </div>
    </div>
  )
}

export default TeoriaSeniority
