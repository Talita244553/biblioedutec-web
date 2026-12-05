import { useEffect, useState } from 'react'
import './App.css'

const BASE_URL = import.meta.env.BASE_URL
/*
  FOTOGRAFÍAS EXTERNAS
  Se cargan directamente desde Internet.
  Los logotipos y el armadillo del ITSA permanecen en public/imagenes.
*/
const fotos = {
  portada:
    'https://images.unsplash.com/photo-1756032433560-56547efed550?auto=format&fit=crop&w=1200&q=85',

  proyecto:
    'https://images.unsplash.com/photo-1756037020659-6f9d3418f6b6?auto=format&fit=crop&w=1200&q=85',

  catalogo:
    'https://images.unsplash.com/photo-1760662084879-146e78d89119?auto=format&fit=crop&w=1000&q=85',

  libros:
    'https://images.unsplash.com/photo-1633362057656-f278a41327b5?auto=format&fit=crop&w=1000&q=85',

  lectura:
    'https://images.unsplash.com/photo-1652305489491-789257d2e95c?auto=format&fit=crop&w=1000&q=85',

  laptop:
    'https://images.unsplash.com/photo-1778735940467-1335c201966d?auto=format&fit=crop&w=1000&q=85',
}

const funciones = [
  {
    icono: '📚',
    categoria: 'CONSULTA',
    titulo: 'Catálogo bibliográfico',
    texto:
      'Explora los recursos bibliográficos y consulta información de los libros de la biblioteca.',
    imagen: fotos.catalogo,
    alt: 'Estanterías de libros en una biblioteca',
  },
  {
    icono: '🔎',
    categoria: 'TECNOLOGÍA QR',
    titulo: 'Escáner QR',
    texto:
      'Identifica libros mediante el escaneo de códigos QR desde tu dispositivo móvil.',
    imagen: fotos.laptop,
    alt: 'Estudiante utilizando tecnología para estudiar',
  },
  {
    icono: '📖',
    categoria: 'SERVICIOS',
    titulo: 'Préstamos',
    texto:
      'Consulta solicitudes, préstamos activos y el seguimiento de las devoluciones.',
    imagen: fotos.lectura,
    alt: 'Espacio de lectura dentro de una biblioteca',
  },
  {
    icono: '👥',
    categoria: 'ADMINISTRACIÓN',
    titulo: 'Usuarios y roles',
    texto:
      'Organiza el acceso a las herramientas de acuerdo con los roles de usuario.',
    imagen: fotos.portada,
    alt: 'Espacio universitario para estudiantes',
  },
  {
    icono: '📊',
    categoria: 'ORGANIZACIÓN',
    titulo: 'Reportes',
    texto:
      'Consulta información relacionada con los movimientos bibliotecarios.',
    imagen: fotos.libros,
    alt: 'Colección de libros organizados en estantes',
  },
  {
    icono: '🔔',
    categoria: 'COMUNICACIÓN',
    titulo: 'Notificaciones',
    texto:
      'Mantente informado sobre las actividades y avisos relacionados con los préstamos.',
    imagen: fotos.proyecto,
    alt: 'Interior de una biblioteca universitaria',
  },
]

const pantallas = [
  {
    numero: '01',
    titulo: 'Inicio',
    icono: '⌂',
    detalle:
      'Un espacio de bienvenida con acceso a las principales opciones de la aplicación.',
    color: 'screen-blue',
    imagen: fotos.portada,
  },
  {
    numero: '02',
    titulo: 'Catálogo',
    icono: '▤',
    detalle:
      'Una sección para explorar los recursos bibliográficos disponibles.',
    color: 'screen-violet',
    imagen: fotos.catalogo,
  },
  {
    numero: '03',
    titulo: 'Escáner QR',
    icono: '▦',
    detalle:
      'Una herramienta para identificar libros mediante sus códigos QR.',
    color: 'screen-cyan',
    imagen: fotos.laptop,
  },
  {
    numero: '04',
    titulo: 'Préstamos',
    icono: '▣',
    detalle:
      'Un espacio para consultar solicitudes y dar seguimiento a los préstamos.',
    color: 'screen-wine',
    imagen: fotos.lectura,
  },
]

const pasos = [
  {
    numero: '01',
    icono: '📲',
    titulo: 'Descarga',
    texto:
      'Obtén el instalador APK de BiblioEduTec para tu dispositivo Android.',
  },
  {
    numero: '02',
    icono: '📱',
    titulo: 'Instala',
    texto:
      'Realiza la instalación siguiendo las indicaciones de tu dispositivo.',
  },
  {
    numero: '03',
    icono: '📚',
    titulo: 'Explora',
    texto:
      'Conoce las herramientas y funciones que ofrece la aplicación.',
  },
]

const preguntas = [
  {
    pregunta: '¿Qué es BiblioEduTec?',
    respuesta:
      'Es un proyecto académico enfocado en apoyar la consulta y gestión de los recursos bibliográficos del Instituto Tecnológico Superior de Acayucan.',
  },
  {
    pregunta: '¿Cómo puedo descargar la aplicación?',
    respuesta:
      'Selecciona el botón Descargar aplicación Android. Se descargará el archivo APK para que puedas instalarlo en un dispositivo Android compatible.',
  },
  {
    pregunta: '¿Qué funciones ofrece?',
    respuesta:
      'La propuesta contempla herramientas como catálogo bibliográfico, escaneo de códigos QR, gestión de préstamos y funciones administrativas.',
  },
  {
    pregunta: '¿La página web es el sistema bibliotecario?',
    respuesta:
      'No. Esta página presenta el proyecto BiblioEduTec y permite descargar su aplicación Android. No es el sistema de gestión ni consulta de la biblioteca.',
  },
  {
    pregunta: '¿Puedo instalar el APK en cualquier dispositivo?',
    respuesta:
      'La aplicación está destinada a dispositivos Android. La instalación y compatibilidad dependen de la versión del sistema operativo y las características del dispositivo.',
  },
]

const enlaces = [
  { texto: 'Inicio', destino: '#inicio' },
  { texto: 'Proyecto', destino: '#proyecto' },
  { texto: 'Funciones', destino: '#funciones' },
  { texto: 'Aplicación', destino: '#aplicacion' },
  { texto: 'Información', destino: '#preguntas' },
]

function ImagenInternet({ src, alt, style = {} }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        ...style,
      }}
    />
  )
}

function App() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [preguntaAbierta, setPreguntaAbierta] = useState(0)
  const [pantallaActiva, setPantallaActiva] = useState(null)
  const [mostrarArriba, setMostrarArriba] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [seccionActiva, setSeccionActiva] = useState('#inicio')

  useEffect(() => {
    const elementos = document.querySelectorAll('.reveal')

    if (!('IntersectionObserver' in window)) {
      elementos.forEach((elemento) =>
        elemento.classList.add('visible')
      )
      return
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible')
            observador.unobserve(entrada.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    elementos.forEach((elemento) => observador.observe(elemento))

    return () => observador.disconnect()
  }, [])

  useEffect(() => {
    const controlarScroll = () => {
      const desplazamiento = window.scrollY
      const alturaTotal =
        document.documentElement.scrollHeight - window.innerHeight

      const porcentaje =
        alturaTotal > 0
          ? Math.min(
              100,
              Math.max(0, (desplazamiento / alturaTotal) * 100)
            )
          : 0

      setProgreso(porcentaje)
      setMostrarArriba(desplazamiento > 450)

      const secciones = enlaces
        .map((enlace) => document.querySelector(enlace.destino))
        .filter(Boolean)

      let actual = '#inicio'

      secciones.forEach((seccion) => {
        if (seccion.getBoundingClientRect().top <= 150) {
          actual = `#${seccion.id}`
        }
      })

      setSeccionActiva(actual)
    }

    controlarScroll()

    window.addEventListener('scroll', controlarScroll, {
      passive: true,
    })
    window.addEventListener('resize', controlarScroll)

    return () => {
      window.removeEventListener('scroll', controlarScroll)
      window.removeEventListener('resize', controlarScroll)
    }
  }, [])

  useEffect(() => {
    const cerrarConEscape = (evento) => {
      if (evento.key === 'Escape') {
        setPantallaActiva(null)
        setMenuAbierto(false)
      }
    }

    window.addEventListener('keydown', cerrarConEscape)

    return () =>
      window.removeEventListener('keydown', cerrarConEscape)
  }, [])

  useEffect(() => {
    document.body.style.overflow =
      pantallaActiva || menuAbierto ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [pantallaActiva, menuAbierto])

  const cerrarMenu = () => setMenuAbierto(false)

  const irArriba = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* BARRA DE PROGRESO */}
      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${progreso}%` }}
        />
      </div>

      {/* NAVEGACIÓN */}
      <header className="navbar">
        <div className="container nav-content">
          <a href="#inicio" className="brand" onClick={cerrarMenu}>
            <img
              src={`${BASE_URL}imagenes/logo_itsa.png`}
              alt="Logotipo del ITSA"
              className="brand-itsa"
            />

            <span className="brand-divider" />

            <span className="brand-name">
              Biblio<span>EduTec</span>
              <small>Biblioteca digital</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuAbierto}
          >
            {menuAbierto ? '✕' : '☰'}
          </button>

          <nav
            className={menuAbierto ? 'nav-menu active' : 'nav-menu'}
            aria-label="Navegación principal"
          >
            {enlaces.map((enlace) => (
              <a
                key={enlace.destino}
                href={enlace.destino}
                onClick={cerrarMenu}
                className={
                  seccionActiva === enlace.destino ? 'nav-active' : ''
                }
              >
                {enlace.texto}
              </a>
            ))}

            <a
              href="#descarga"
              className="nav-download"
              onClick={cerrarMenu}
            >
              Descargar APK <span>↓</span>
            </a>
          </nav>
        </div>
      </header>

      {menuAbierto && (
        <button
          className="menu-backdrop"
          type="button"
          aria-label="Cerrar menú"
          onClick={cerrarMenu}
        />
      )}

      <main>
        {/* PORTADA */}
        <section className="hero" id="inicio">
          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />
          <div className="hero-grid-pattern" />

          <div className="container hero-grid">
            <div className="hero-text reveal">
              <div className="institution-label">
                <span className="status-dot" />
                INSTITUTO TECNOLÓGICO SUPERIOR DE ACAYUCAN
              </div>

              <p className="eyebrow">
                <span>✦</span> TECNOLOGÍA AL SERVICIO DE LA EDUCACIÓN
              </p>

              <h1>
                Tu biblioteca,
                <br />
                <span>en tus manos.</span>
              </h1>

              <p className="hero-description">
                Conoce BiblioEduTec, una propuesta tecnológica que busca
                facilitar la consulta y gestión de los recursos bibliográficos
                mediante una aplicación móvil.
              </p>

              <div className="hero-actions">
                <a href="#descarga" className="btn btn-primary">
                  Descargar aplicación <span>↓</span>
                </a>

                <a href="#proyecto" className="btn btn-outline">
                  Conocer el proyecto <span>→</span>
                </a>
              </div>

              <div className="hero-tags">
                <span>✦ Innovación</span>
                <span>✦ Educación</span>
                <span>✦ Tecnología</span>
              </div>

              <div className="hero-bottom-note">
                <span className="hero-note-line" />
                <span>Una propuesta para la comunidad educativa</span>
              </div>
            </div>

            <div className="hero-art reveal" style={{ position: 'relative' }}>
              {/* FOTOGRAFÍA EXTERNA DE BIBLIOTECA */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '8%',
                  right: '2%',
                  width: '88%',
                  height: '78%',
                  overflow: 'hidden',
                  borderRadius: '34px',
                  boxShadow: '0 25px 65px rgba(8, 20, 55, 0.28)',
                  zIndex: 0,
                }}
              >
                <ImagenInternet
                  src={fotos.portada}
                  alt="Estudiante estudiando en una biblioteca"
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(135deg, rgba(16, 32, 82, 0.05), rgba(26, 35, 126, 0.36))',
                  }}
                />
              </div>

              <div className="hero-circle" />
              <div className="hero-ring" />
              <div className="hero-ring hero-ring-second" />

              <div className="hero-armadillo">
                <img
                 src={`${BASE_URL}imagenes/logo_armadillo1.png`}
                  alt="Armadillo representativo del ITSA"
                />
              </div>

              <div className="floating-note note-top">
                <span>📚</span>
                <div>
                  <strong>Conocimiento</strong>
                  <small>Al alcance de todos</small>
                </div>
              </div>

              <div className="floating-note note-bottom">
                <span>📱</span>
                <div>
                  <strong>Experiencia móvil</strong>
                  <small>Biblioteca digital</small>
                </div>
              </div>

              <div className="hero-caption">
                <span className="caption-dot" />
                <div>
                  <strong>BiblioEduTec</strong>
                  <span>Innovación bibliotecaria</span>
                </div>
              </div>
            </div>
          </div>

          <a href="#proyecto" className="hero-scroll">
            <span>DESCUBRE MÁS</span>
            <span className="scroll-arrow">↓</span>
          </a>
        </section>

        {/* IDENTIDAD INSTITUCIONAL */}
        <section className="institution-bar">
          <div className="container institution-bar-content">
            <img
             src={`${BASE_URL}imagenes/logo_itsa2.png`}
              alt="Identidad institucional ITSA"
            />

            <div className="institution-bar-text">
              <strong>
                Instituto Tecnológico Superior de Acayucan
              </strong>
              <span>Ingeniería en Sistemas Computacionales</span>
            </div>

            <div className="institution-bar-tag">
              <span>✦</span> PROYECTO ACADÉMICO
            </div>
          </div>
        </section>

        {/* PROYECTO */}
        <section className="section project-section" id="proyecto">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">01 / NUESTRO PROYECTO</span>
              <h2>
                La biblioteca evoluciona.
                <br />
                <span>La tecnología la acompaña.</span>
              </h2>
              <p>
                Una propuesta de transformación digital orientada a fortalecer
                los procesos bibliotecarios de nuestra institución.
              </p>
            </div>

            <div className="project-grid">
              <div className="project-visual reveal">
                <div
                  className="project-visual-card"
                  style={{
                    backgroundImage: `linear-gradient(135deg, rgba(13, 28, 75, 0.86), rgba(26, 35, 126, 0.64)), url("${fotos.proyecto}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="project-card-top">
                    <span className="project-card-dot" />
                    <span>BIBLIOEDUTEC / ITSA</span>
                  </div>

                  <div className="project-icon">📚</div>

                  <span className="project-small-label">
                    CONOCIMIENTO SIN LÍMITES
                  </span>

                  <h3>
                    El conocimiento
                    <br />
                    conecta con la
                    <br />
                    tecnología.
                  </h3>

                  <div className="project-card-bottom">
                    <span>INNOVACIÓN EDUCATIVA</span>
                    <span>01 — 2026</span>
                  </div>

                  <div className="project-decoration">B</div>
                </div>
              </div>

              <div className="project-copy reveal">
                <span className="section-kicker">
                  INNOVACIÓN EDUCATIVA
                </span>

                <h2>
                  Una nueva manera de acercarse a los recursos bibliográficos.
                </h2>

                <p>
                  BiblioEduTec es un proyecto académico enfocado en el
                  desarrollo de una solución digital para apoyar la gestión
                  de los recursos bibliográficos del Instituto Tecnológico
                  Superior de Acayucan.
                </p>

                <p>
                  Su propósito es ofrecer herramientas que faciliten la
                  consulta de libros, el control de préstamos y la organización
                  de la información bibliotecaria.
                </p>

                <p>
                  A través de una aplicación móvil, se busca contribuir a una
                  experiencia práctica y accesible para la comunidad educativa.
                </p>

                <div className="project-highlight">
                  <span>✦</span>
                  <p>
                    Tecnología aplicada a las necesidades del entorno
                    educativo.
                  </p>
                </div>

                <a href="#funciones" className="text-link">
                  Explorar características <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FUNCIONES */}
        <section className="section features-section" id="funciones">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">
                02 / HERRAMIENTAS DIGITALES
              </span>
              <h2>
                Todo comienza con
                <br />
                <span>una mejor experiencia.</span>
              </h2>
              <p>
                Conoce las principales herramientas que contempla la propuesta
                BiblioEduTec.
              </p>
            </div>

            <div className="features-grid">
              {funciones.map((funcion, indice) => (
                <article
                  className="feature-card reveal"
                  key={funcion.titulo}
                  style={{ transitionDelay: `${indice * 70}ms` }}
                >
                  {/* FOTOGRAFÍA DE CADA FUNCIÓN */}
                  <div
                    style={{
                      height: '145px',
                      width: '100%',
                      overflow: 'hidden',
                      borderRadius: '15px',
                      marginBottom: '22px',
                    }}
                  >
                    <ImagenInternet
                      src={funcion.imagen}
                      alt={funcion.alt}
                      style={{
                        transition: 'transform 450ms ease',
                      }}
                    />
                  </div>

                  <div className="feature-card-top">
                    <span className="feature-icon">{funcion.icono}</span>
                    <span className="feature-index">
                      0{indice + 1}
                    </span>
                  </div>

                  <span className="feature-category">
                    {funcion.categoria}
                  </span>

                  <h3>{funcion.titulo}</h3>
                  <p>{funcion.texto}</p>

                  <div className="feature-card-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* IDENTIDAD INSTITUCIONAL */}
        <section className="mascot-section">
          <div className="mascot-decoration" />

          <div className="container mascot-grid">
            <div className="mascot-image reveal">
              <div className="mascot-image-ring" />
              <img
                src={`${BASE_URL}imagenes/logo_armadillo1.png`}
                alt="Armadillo representativo del ITSA"
              />
            </div>

            <div className="mascot-copy reveal">
              <span className="section-kicker">
                IDENTIDAD INSTITUCIONAL
              </span>

              <h2>
                Innovación con
                <br />
                <span>identidad tecnológica.</span>
              </h2>

              <p>
                BiblioEduTec forma parte de una iniciativa académica vinculada
                con la formación en Ingeniería en Sistemas Computacionales y
                el aprovechamiento de la tecnología en el entorno educativo.
              </p>

              <a href="#descarga" className="btn btn-light">
                Conocer la aplicación <span>→</span>
              </a>
            </div>
          </div>
        </section>

        {/* APLICACIÓN */}
        <section className="section application-section" id="aplicacion">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">
                03 / EXPERIENCIA MÓVIL
              </span>

              <h2>
                Una experiencia
                <br />
                <span>pensada para Android.</span>
              </h2>

              <p>
                Explora estas ilustraciones representativas de las áreas
                principales de la aplicación. No son capturas reales de
                pantalla.
              </p>
            </div>

            <div className="app-screen-grid">
              {pantallas.map((pantalla) => (
                <button
                  type="button"
                  className="app-screen-card reveal"
                  key={pantalla.numero}
                  onClick={() => setPantallaActiva(pantalla)}
                  aria-label={`Ver información de ${pantalla.titulo}`}
                >
                  <div className={`screen-preview ${pantalla.color}`}>
                    <div className="screen-top">
                      <span>BiblioEduTec</span>
                      <span>● ● ●</span>
                    </div>

                    {/* IMAGEN EXTERNA DE LA SECCIÓN */}
                    <div
                      style={{
                        height: '105px',
                        width: '100%',
                        overflow: 'hidden',
                        borderRadius: '12px',
                        marginBottom: '12px',
                      }}
                    >
                      <ImagenInternet
                        src={pantalla.imagen}
                        alt={`Fotografía ilustrativa de ${pantalla.titulo}`}
                      />
                    </div>

                    <div className="screen-illustration">
                      <div className="screen-symbol">
                        {pantalla.icono}
                      </div>

                      <strong>{pantalla.titulo}</strong>
                      <span>{pantalla.detalle}</span>

                      <div className="screen-lines">
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>

                    <div className="screen-bottom">
                      <span>⌂</span>
                      <span>▤</span>
                      <span>▣</span>
                    </div>
                  </div>

                  <div className="screen-card-footer">
                    <span>{pantalla.numero}</span>
                    <strong>{pantalla.titulo}</strong>
                    <span className="screen-open">↗</span>
                  </div>
                </button>
              ))}
            </div>

            <p className="screens-note">
              <span>✦</span>
              Las fotografías son ilustrativas. Las vistas no representan
              capturas reales de la aplicación.
            </p>
          </div>
        </section>

        {/* CÓMO COMENZAR */}
        <section className="section steps-section">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">
                04 / COMIENZA AQUÍ
              </span>
              <h2>
                Tres pasos para
                <br />
                <span>conocer BiblioEduTec.</span>
              </h2>
              <p>
                Descarga el instalador y conoce la propuesta desde tu
                dispositivo Android.
              </p>
            </div>

            <div className="steps-grid">
              {pasos.map((paso, indice) => (
                <article
                  className="step-card reveal"
                  key={paso.numero}
                  style={{ transitionDelay: `${indice * 100}ms` }}
                >
                  <div className="step-number">{paso.numero}</div>
                  <div className="step-icon">{paso.icono}</div>
                  <h3>{paso.titulo}</h3>
                  <p>{paso.texto}</p>
                  {indice !== pasos.length - 1 && (
                    <span className="step-arrow">→</span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DESCARGA */}
        <section className="download-section" id="descarga">
          <div className="download-glow download-glow-one" />
          <div className="download-glow download-glow-two" />
          <div className="download-grid-pattern" />

          <div className="container download-content reveal">
            <div className="download-emblem">B</div>

            <span className="download-kicker">
              BIBLIOEDUTEC / APLICACIÓN ANDROID
            </span>

            <h2>
              El conocimiento
              <br />
              comienza en tus manos.
            </h2>

            <p>
              Descarga el instalador de BiblioEduTec y conoce la propuesta
              de biblioteca digital del Instituto Tecnológico Superior
              de Acayucan.
            </p>

            <a
             href={`${BASE_URL}descargas/app-debug.apk`}
              download="BiblioEduTec.apk"
              className="btn btn-download"
            >
              <span className="download-icon">↓</span>

              <span>
                Descargar APK
                <small>Aplicación para Android</small>
              </span>

              <span className="download-arrow">↗</span>
            </a>

            <div className="download-details">
              <span>✓ Archivo de instalación APK</span>
              <span>
                ✓ Compatible con dispositivos Android compatibles
              </span>
            </div>

            <p className="download-disclaimer">
              La instalación puede requerir autorización para instalar
              aplicaciones desde esta fuente. Verifica la compatibilidad
              de tu dispositivo.
            </p>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES */}
        <section className="section faq-section" id="preguntas">
          <div className="container faq-grid">
            <div className="faq-intro reveal">
              <span className="section-kicker">05 / INFORMACIÓN</span>

              <h2>
                Resolvemos
                <br />
                tus dudas.
              </h2>

              <p>
                Conoce más sobre BiblioEduTec, sus características y la
                descarga de su aplicación.
              </p>

              <div className="faq-logo">
                <img
                  src={`${BASE_URL}imagenes/logo_itsa.png`}
                  alt="Instituto Tecnológico Superior de Acayucan"
                />
              </div>

              <span className="faq-institution">
                Instituto Tecnológico Superior de Acayucan
              </span>
            </div>

            <div className="faq-list">
              {preguntas.map((item, indice) => (
                <article
                  className="faq-item reveal"
                  key={item.pregunta}
                >
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={preguntaAbierta === indice}
                    onClick={() =>
                      setPreguntaAbierta(
                        preguntaAbierta === indice ? null : indice
                      )
                    }
                  >
                    <span className="faq-question-number">
                      0{indice + 1}
                    </span>

                    <span className="faq-question-text">
                      {item.pregunta}
                    </span>

                    <span className="faq-plus">
                      {preguntaAbierta === indice ? '−' : '+'}
                    </span>
                  </button>

                  {preguntaAbierta === indice && (
                    <div className="faq-answer">
                      <p>{item.respuesta}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* PIE DE PÁGINA */}
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <img
                src={`${BASE_URL}imagenes/logo_itsa.png`}
                alt="Logotipo del ITSA"
              />

              <div>
                <h3>
                  Biblio<span>EduTec</span>
                </h3>
                <p>
                  Tecnología e innovación al servicio de la educación.
                </p>
              </div>
            </div>

            <div className="footer-links">
              <span className="footer-links-title">EXPLORA</span>

              <a href="#inicio">Inicio</a>
              <a href="#proyecto">Proyecto</a>
              <a href="#funciones">Funciones</a>
              <a href="#aplicacion">Aplicación</a>
              <a href="#descarga">Descargar APK</a>
            </div>

            <div className="footer-project">
              <span className="footer-links-title">INSTITUCIÓN</span>
              <strong>
                Instituto Tecnológico Superior de Acayucan
              </strong>
              <span>Ingeniería en Sistemas Computacionales</span>
              <span>Proyecto académico</span>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} BiblioEduTec. Todos los derechos
              reservados.
            </span>

            <a href="#inicio" onClick={irArriba}>
              Volver al inicio ↑
            </a>
          </div>
        </div>
      </footer>

      {/* VENTANA DE INFORMACIÓN */}
      {pantallaActiva && (
        <div
          className="modal-backdrop"
          onClick={() => setPantallaActiva(null)}
          role="presentation"
        >
          <div
            className="screen-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="screen-modal-title"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setPantallaActiva(null)}
              aria-label="Cerrar ventana"
            >
              ✕
            </button>

            <span className="modal-number">
              SECCIÓN {pantallaActiva.numero}
            </span>

            <div className="modal-symbol">
              {pantallaActiva.icono}
            </div>

            <h3 id="screen-modal-title">
              {pantallaActiva.titulo}
            </h3>

            <p>{pantallaActiva.detalle}</p>

            <button
              type="button"
              className="btn btn-primary modal-button"
              onClick={() => setPantallaActiva(null)}
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {/* VOLVER ARRIBA */}
      {mostrarArriba && (
        <button
          className="back-to-top"
          type="button"
          onClick={irArriba}
          aria-label="Volver al inicio"
        >
          ↑
        </button>
      )}
    </>
  )
}

export default App
