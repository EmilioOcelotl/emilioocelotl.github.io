export const projects = [

  {
    "href": "gran.html",
    "imgSrc": "./img/gran-placa-r.png",
    "imgAlt": "Dibujo de la placa circular de Gran, con seis perillas alrededor de la pantalla",
    "title": "Gran",
    "year": "2026",
    "description": "Sintetizador granular que dibuja los granos que suenan",
    "details": {
      "fullDescription": "<p>Gran es un sintetizador granular que corre en una ESP32-S3, un microcontrolador que no tiene un sistema operativo como Linux, Mac o Windows. No depende de un servidor y se conecta con 5V por USB.</p><p>La pantalla es redonda y dibuja los granos que están sonando. El ángulo es la posición en la muestra. Se toca con seis perillas, para dispersión, densidad, ventana, tono, desafine y amplitud, y con dos encoders: uno recorre la muestra y el otro cambia de muestra. Los sonidos se cargan desde una microSD.</p><p>Está diseñado bajo la misma lógica que <a href='https://www.npmjs.com/package/treslib'>treslib</a>, la librería de mi tesis, y con los mismos parámetros que su granulador. De ahí hereda también una premisa, el uso de computadoras de bajo coste, en un contexto en el que no es difícil imaginar que los servidores ya no podrán sostenerse como lo hacen ahora. Me imagino un futuro de mini computadoras, parecidas a las cyberdecks, que permiten hacer conexiones locales y comunicar flujos sonoros, visuales y textuales.</p>",
      "images": [
        {
          "src": "./img/gran-placa-ficha.png",
          "caption": "Placa especulativa para una versión posterior. 2026."
        }
      ]
    }
  },

  {
    "href": "minimapper.html",
    "imgSrc": "./img/minimapper-tarjeta-r.jpg",
    "imgAlt": "MiniMapper",
    "title": "MiniMapper",
    "year": "2026",
    "description": "Herramienta de videomapping que corre directo en el navegador",
    "details": {
      "fullDescription": "<p>MiniMapper es una herramienta de videomapping generativo en tiempo real. Cada superficie es un parche Bezier deformable que recibe como textura gráficos de Hydra, un sketch de p5, video, imágenes, la cámara u otra ventana de la computadora. Funciona en el navegador, sin instalar nada. Las sesiones pueden guardarse en cualquier momento.</p><p>Este proyecto surge de la fricción que implica instalar y usar software de mapping comercial. MiniMapper se fue construyendo en dos escalas: decisiones que marcaron el rumbo general de la herramienta, y rumbos específicos que se probaron con estudiantes en un laboratorio.</p><p>Entre agosto y noviembre de 2026 la usó el laboratorio durante todo el semestre, y el código pasó de 2,473 a 6,355 líneas. Casi todo salió de lo que pidieron los equipos del laboratorio. Un enlace de Giphy que no cargaba llevó a que el campo de enlace traduzca lo que da el botón de compartir. Ahora la cámara, las manos, la silueta y el micrófono dan lecturas que se usan desde el código, y el lienzo puede repartirse entre dos proyectores, con el color de cada uno ajustado por separado.</p><p>El 12 de diciembre de 2026 dimos un taller con Marianne Teixido en Surrey Quays, Londres. Fueron tres horas, sin experiencia previa y con la computadora de cada quien.</p><p>El objetivo fue acortar la distancia entre el software que opera como caja negra y los programas pequeños y personalizables: los que disminuyen las complicaciones técnicas y las curvas de aprendizaje, y dejan el foco en las decisiones creativas.</p><p>Sitio: <a href='https://minimapper.ocelotl.cc/'>minimapper.ocelotl.cc</a></p><p>Repositorio: <a href='https://github.com/EmilioOcelotl/minimapper'>github.com/EmilioOcelotl/minimapper</a></p>",
      "images": [
        "./img/minimapper-portada.jpg",
        "./img/minimapper-codigo.jpg",
        "./img/minimapper-edicion.jpg",
        "./img/minimapper-calibracion.jpg",
        {
          "src": "./img/minimapper-taller-londres.jpg",
          "caption": "Cartel del taller. Surrey Quays, Londres, diciembre de 2026."
        }
      ]
    }
  },

  {
    "href": "rotor.html",
    "imgSrc": "./img/rotor-r.jpg",
    "imgAlt": "ROTOR",
    "title": "Rotor",
    "year": "2026",
    "description": "Pieza acusmática en cinco movimientos hecha con una lavadora",
    "details": {
      "fullDescription": "<p>Rotor es una pieza acusmática en cinco movimientos, de 13 minutos y 41 segundos, hecha con tres grabaciones de una lavadora en la Ciudad de México, en diciembre de 2023. La forma es un palíndromo, R O T O′ R′, como el rotor que hace girar el tambor.</p><p>El acorde sale del zumbido. La red de 60 Hz pasa por el motor y da 120 Hz, y el pedal va una octava abajo. La tercera toma gira con un periodo de 1.02 a 1.13 segundos durante sus siete minutos y medio; la pieza sigue ese giro y nunca se queda en un tempo.</p><p>I es el motor y el pedal. II, dub sin piso. III, los arranques de las otras dos tomas. IV es II al revés, el tambor que va y viene. V se vuelve a llenar, frena y para, y acaba en la cola del eco.</p><p>La grabé en una sola toma en SuperCollider, con código al vuelo, y la partí como un CD, sin fades en los cortes.</p><p>Bandcamp: <a href='https://emilioocelotl.bandcamp.com/album/rotor'>emilioocelotl.bandcamp.com/album/rotor</a></p>",
      "images": [
        {
          "src": "./img/rotor-r.jpg",
          "caption": "Portada, hecha con Hydra. 2026."
        }
      ],
      "videoEmbed": "<iframe style=\"border: 0; width: 100%; max-width: 700px; height: 307px;\" src=\"https://bandcamp.com/EmbeddedPlayer/album=1235466676/size=large/bgcol=333333/linkcol=00b5b2/artwork=small/tracklist=true/transparent=true/\" seamless><a href=\"https://emilioocelotl.bandcamp.com/album/rotor\">Rotor by Emilio Ocelotl</a></iframe>"
    }
  },

  {
    "href": "tea.html",
    "imgSrc": "./img/tres-grafo2-r.jpg",
    "imgAlt": "TRES ESTUDIOS ABIERTOS",
    "title": "Tres Estudios Abiertos",
    "year": "2026",
    "description": "Tesis de doctorado que corre en el navegador",
    "details": {
      "fullDescription": "<p>¿Qué aportes puede realizar la escritura de código a los nuevos modos del performance audiovisual y a la escritura de un documento reflexivo que integra sonido, gráficos y texto en el contexto de la investigación artística? Esa es la pregunta central de esta tesis, inscrita en el Programa de Maestría y Doctorado en Música de la UNAM.</p><p>Es una investigación académica y una pieza artística que corre en el navegador.</p><p>La tesis se organiza en tres partes. La Parte I es el archivo principal: la tesis académica en sentido convencional, con introducción, conceptos operativos, arquitectura del sistema, iteraciones experimentales y conclusiones. La Parte II es el archivo transversal: nodos temáticos que atraviesan la tesis por debajo de su estructura. La Parte III son los archivos comprimidos: versiones generativas de la tesis.</p><p><code>tres-app</code> es el sitio principal del proyecto. Lee la base de datos SQLite de Trilium Notes, donde se escribe la tesis, y produce un PDF (Parte I) y una visualización 3D navegable (Parte II). Corre en un servidor casero con Express, pm2 y Docker; la base se sincroniza con un script bash y cron.</p><p>La visualización 3D es un grafo force-directed construido con Three.js y d3-force-3d. Cada nota es una esfera con halo emisivo.</p><p>Los casos de estudio son también instancias de este sistema experimental: <a href='https://anti.ocelotl.cc'>anti</a> (ofuscación audiovisual, JavaScript + SuperCollider), <a href='https://github.com/EmilioOcelotl/THREE.studies-II'>THREE.studies-II</a> (sonido y gráficos en el navegador, Three.js + SuperCollider) y <a href='https://risosc.ocelotl.cc'>risosc</a> (impresiones risográficas con NFC y síntesis granular). Comparten <a href='https://github.com/EmilioOcelotl/treslib'>treslib</a>, librería escrita en paralelo a la tesis.</p><p>El proyecto puede consultarse en: <a href='https://api.ocelotl.cc'>api.ocelotl.cc</a></p><p>Repositorio de código: <a href='https://github.com/EmilioOcelotl/tres-app'>github.com/EmilioOcelotl/tres-app</a></p><p>Abajo, un recorrido de seis minutos por <em>Una caminata por la base de datos</em>, la primera edición de los <a href='https://api.ocelotl.cc/comprimidos'>archivos comprimidos</a>. Cada nota suena según su texto, y al hacer scroll suena la que queda en el centro de la pantalla. El texto se lee mejor en pantalla completa.</p>",
      "images": [
        "./img/tres-grafo2-r.jpg",
        "./img/tres-grafo-r.jpg",
        "./img/tres-comprimido-r.jpg",
        "./img/tres-comprimido-codigo-r.jpg"
      ],
      "localVideo": "https://nube.ocelotl.cc/tea-videos/tea-caminata-es.mp4",
      "videoPoster": "./img/tea-caminata-poster.jpg"
    }
  },

  {
    "href": "decoding-gesture.html",
    "imgSrc": "./img/decoding-gesture-interfaz-r.png",
    "imgAlt": "Decoding Gesture",
    "title": "Decoding Gesture",
    "year": "2026",
    "description": "Performance audiovisual octofónico con código al vuelo, con Marianne Teixido",
    "details": {
      "fullDescription": "<p>Decoding Gesture es un performance audiovisual octofónico con código al vuelo, hecho con Marianne Teixido. Dura ocho minutos. El cuerpo de la intérprete, seguido con una cámara de profundidad, controla la síntesis neuronal de una voz asémica que se granula y se reparte entre ocho bocinas. Marianne compone el sonido; la composición visual es de las dos y yo hice la captura, la interfaz proyectada y el puente hacia SuperCollider.</p><p>Estrenada el 14 de agosto de 2026 en el auditorio del CMMAS, Morelia.</p><p>Sitio de la obra: <a href='https://teixido.cc/dg/'>teixido.cc/dg</a></p>",
      "images": [
        {
          "src": "./img/decoding-gesture-interfaz-r.png",
          "caption": "Las dos manos dicen AGARRADA y las dos fuentes se mueven con ellas. A los lados, las trazas de x, y y dispersión de cada mano. Captura del sistema corriendo, septiembre de 2026."
        },
        {
          "src": "./img/decoding-gesture-sala.jpg",
          "caption": "Desde el fondo de la sala. A esta distancia el anillo se lee entero y el texto ya no. La mano izquierda está en PERDIDA y su fuente sigue sonando, anclada donde quedó. CMMAS, Morelia, 2026."
        },
        {
          "src": "./img/decoding-gesture-perdida-r.png",
          "caption": "Las dos manos dicen PERDIDA y quedan en ceniza. El anillo sigue encendido entero porque las fuentes se quedaron ancladas donde se soltaron. Captura del sistema corriendo, septiembre de 2026."
        },
        {
          "src": "./img/decoding-gesture-media.jpg",
          "caption": "La pantalla como fondo de escena. Marianne Teixido a la derecha. CMMAS, Morelia, 2026."
        }
      ],
      "localVideo": "./videos/decoding-gesture.mp4",
      "videoPoster": "./img/decoding-gesture-poster.jpg"
    }
  },

  {
    "href": "ciudad-monstruo.html",
    "imgSrc": "./img/ciudad-monstruo-cuadrada-r.png",
    "imgAlt": "El mapa de la Ciudad de México con los cuatro gestos de color de Ciudad Monstruo",
    "title": "Ciudad Monstruo",
    "year": "2026",
    "description": "Sistema para cuatro personas que tocan sobre el mapa de la ciudad",
    "details": {
      "fullDescription": "<p>Ciudad Monstruo es un sistema para cuatro personas que tocan al mismo tiempo sobre el mapa de la Ciudad de México, cada una desde su laptop.</p><p>Ciudad Monstruo se hace con La Sonora que Sueña y vive en <a href='https://sonirica.com/ciudad-monstruo/'>sonirica.com/ciudad-monstruo</a>. Radionautas de Ciudad Monstruo, la pieza con el colectivo, dura nueve minutos. Fue seleccionada para Mecánicas Inmersivas (CENART, Fonoteca Nacional, INBAL, ESM) y se estrenó el 22 de octubre de 2026 en el Foro Experimental Black Box del CENART.</p><p>Video del estreno: <a href='https://sonirica.com/en-vivo/mecanicas-inmersivas-3/'>sonirica.com/en-vivo/mecanicas-inmersivas-3</a></p><p>La primera versión era una herramienta de composición. Sigue en <a href='https://0xacab.org/ocelotl/ciudad-monstruo'>0xacab.org/ocelotl/ciudad-monstruo</a>.</p><p>Repositorio: <a href='https://codeberg.org/sonirica/ciudad-monstruo'>codeberg.org/sonirica/ciudad-monstruo</a></p>",
      "images": [
        {
          "src": "./img/ciudad-monstruo-sticker-r.png",
          "caption": "El sticker: el mapa con los cuatro gestos anclados en alcaldías. Mercurio en Miguel Hidalgo, letrero en Iztapalapa, sodio de Gustavo A. Madero a Milpa Alta y jardinera de Cuajimalpa a Tláhuac."
        }
      ]
    }
  },

  {
    "href": "piranhalab.html",
    "imgSrc": "./img/profeticas-r.png",
    "imgAlt": "PiranhaLab",
    "title": "PiranhaLab",
    "year": "2019–2026",
    "description": "Laboratorio de arte, tecnología y cultura libre",
    "details": {
      "fullDescription": "<p>Laboratorio de experimentación entre arte, tecnología y educación, activo en Ciudad de México desde 2019. Co-fundado con Marianne Teixido; colabora actualmente también Dorian Sotomayor.</p><p>Produce infraestructura cultural experimental: instalaciones sonoras, herramientas de código abierto, talleres de soberanía tecnológica y archivo distribuido. Los talleres cubren live coding, síntesis sonora y documentación del territorio.</p><p>Proyecto beneficiario del Programa de Apoyo a la Docencia, Investigación y Difusión de las Artes.</p><p>Sitio: <a href='https://piranhalab.cc'>piranhalab.cc</a></p>",
      "images": [
        "./img/profeticas-r.png",
        "./img/tecnologias-cotidianas.jpeg"
      ]
    }
  },

  {
    "href": "risosc.html",
    "imgSrc": "./img/risosc4.jpg",
    "imgAlt": "risosc",
    "title": "RisOSC",
    "year": "2025-2026",
    "description": "Impresiones risográficas con identificadores NFC y esculturas 3D",
    "details": {
      "fullDescription": "<p>Escrituras sobre lo escaso multiplicado y lo efímero único.</p><p>Cuando un visitante acerca una impresión risográfica a un lector NFC, se genera una visualización única con Three.js e Hydra y se captura un snapshot comprimido en base de datos. La instalación tiene seis partes: las visualizaciones web, un servidor con WebSockets, el firmware ESP32 que maneja el lector, un exportador de mallas 3D, los scripts que dejan corriendo la proyección en sala y un dashboard para revisar lo que pasó durante la muestra.</p><p>Presentada en <em>Algorítmica Íntima</em>, Centro de Cultura Digital, Ciudad de México, 2025-2026.</p><p>Después de la exhibición, el material capturado se volvió su propio objeto: <a href='https://risosc.ocelotl.cc'>risosc.ocelotl.cc</a> organiza los 618 snapshots en un mosaico denso donde cada celda controla un motor de síntesis granular en tiempo real. Brillo, contraste y complejidad del snapshot modulan los parámetros del granulador.</p><p>Código: <a href='https://github.com/EmilioOcelotl/risosc'>github.com/EmilioOcelotl/risosc</a></p>",
      "images": [
        {
          "src": "./img/risoscccd.jpeg",
          "caption": "La instalación en Algorítmica Íntima: pantalla, impresiones y lector NFC. Centro de Cultura Digital, 2025."
        },
        {
          "src": "./img/risosc2.jpeg",
          "caption": "Impresión risográfica con las cuatro texturas. 2025."
        },
        {
          "src": "./img/risosc3.jpeg",
          "caption": "Las cuatro impresiones enmarcadas sobre la proyección. Centro de Cultura Digital, 2025."
        },
        {
          "src": "./img/risosc5.jpeg",
          "caption": "El lector: ESP32 y módulo PN532 en caja de acrílico. 2025."
        },
        {
          "src": "./img/risosc4.jpg",
          "caption": "Visualización activa: malla deformada por una textura de Hydra. 2025."
        },
        {
          "src": "./img/risosc-mosaico-r.png",
          "caption": "Mosaico con los 618 registros capturados durante la muestra. risosc.ocelotl.cc, 2026."
        },
        {
          "src": "./img/risosc-granulador-r.png",
          "caption": "Una celda activa controla el granulador: brillo, contraste y complejidad en tiempo real. 2026."
        },
        {
          "src": "./img/risosc-snapshot-r.png",
          "caption": "Un registro de 80×80 pixeles en cuatro tonos de gris, ampliado. 2026."
        },
        {
          "src": "./img/risosc-mosaico-nfc2-r.png",
          "caption": "El mosaico filtrado por una etiqueta NFC. 2026."
        },
        {
          "src": "./img/risosc-dashboard-r.png",
          "caption": "El dashboard: eventos por hora del día y distribución por etiqueta NFC. risosc.ocelotl.cc/dashboard, 2026."
        }
      ],
      "embed3d": "<div class=\"sketchfab-embed-wrapper\"><iframe title=\"risosc-01\" frameborder=\"0\" allowfullscreen mozallowfullscreen=\"true\" webkitallowfullscreen=\"true\" allow=\"autoplay; fullscreen; xr-spatial-tracking\" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src=\"https://sketchfab.com/models/9d273c827c854b1485c24fa8a1543669/embed?ui_theme=dark\"></iframe><p style=\"font-size: 13px; font-weight: normal; margin: 5px; color: #4A4A44;\"><a href=\"https://sketchfab.com/3d-models/risosc-01-9d273c827c854b1485c24fa8a1543669?utm_medium=embed&utm_campaign=share-popup&utm_content=9d273c827c854b1485c24fa8a1543669\" target=\"_blank\" rel=\"nofollow\" style=\"font-weight: bold; color: #1CAAD9;\">risosc-01</a> by <a href=\"https://sketchfab.com/emilioocelotl?utm_medium=embed&utm_campaign=share-popup&utm_content=9d273c827c854b1485c24fa8a1543669\" target=\"_blank\" rel=\"nofollow\" style=\"font-weight: bold; color: #1CAAD9;\">emilioocelotl</a> on <a href=\"https://sketchfab.com?utm_medium=embed&utm_campaign=share-popup&utm_content=9d273c827c854b1485c24fa8a1543669\" target=\"_blank\" rel=\"nofollow\" style=\"font-weight: bold; color: #1CAAD9;\">Sketchfab</a></p></div>"
    }
  },

  {
    "href": "av-ccrma.html",
    "imgSrc": "./img/residencia-r.jpg",
    "imgAlt": "stanford2024",
    "title": "Audio-Visual Sessions",
    "year": "2024",
    "description": "Compositores de posgrado de Stanford junto con M. Teixido y E. Ocelotl",
    "details": {
      "fullDescription": "<p>Residencia artística realizada en el Center for Computer Research in Music and Acoustics (CCRMA), Stanford, junto con Marianne Teixido, del 8 al 17 de enero de 2024.</p><p>Durante nuestra estancia trabajamos con seis estudiantes de composición y presentamos dos conciertos: uno en CCRMA Stage y otro en Elliott Program Center.</p><p>Los estudiantes con los que colaboramos fueron: Celeste Betancur, Brian Brown, Tatiana Catanzaro, Anna Golubkova, Lemon Guo y Nick Shaheed.</p>",
      "images": [
        "./img/residencia-r.jpg",
        "./img/ccrma2024-1-r.jpg",
        "./img/ccrmaCel-r.jpg",
        "./img/sd-r.jpeg"
      ],
      "localVideo": "./videos/ccrma-web.mp4",
      "videoEmbed": "<iframe width='560' height='315' src='https://www.youtube.com/embed/fjBn5qU85QI?si=QpEU2ODarxtDuPZE' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>"
    }
  },

  {
    "href": "synthaxis.html",
    "imgSrc": "./img/synth2.jpeg",
    "imgAlt": "synthaxis",
    "title": "Error de Synthaxis",
    "year": "2025",
    "description": "Exploraciones sonoras y voces sintéticas",
    "details": {
      "fullDescription": "<p>Exploraciones sonoras y voces sintéticas. Presentado junto con Marianne Teixido en el marco de la celebración del 20° aniversario del festival Insonora en Madrid, España, 2025.</p>",
      "images": [
        "./img/synth1.jpeg",
        "./img/synth2.jpeg",
        "./img/synth3.jpeg"
      ],
      "audioSrc": [
        "./snd/insonora.mp3"
      ]
    }
  },

  {
    "href": "threeStudies.html",
    "imgSrc": "./img/three2024-2.jpg",
    "imgAlt": "three2022",
    "title": "THREE.studies",
    "year": "2022-2024",
    "description": "Estudios audiovisuales para el navegador",
    "details": {
      "fullDescription": "<p>Estudios audiovisuales para el navegador. Este proyecto se realizó en colaboración con Iracema de Andrade.</p><p>El repositorio con las primeras versiones se encuentra en: <a href='https://github.com/EmilioOcelotl/THREE.studies'>THREE.studies</a>.</p><p>La última versión está respaldada en: <a href='https://github.com/EmilioOcelotl/THREE.studies-II'>THREE.studies-II</a>. Para esta versión, despliego la instancia de un <a href='https://github.com/EmilioOcelotl/osc-web-server'>servidor OSC web personalizado</a> y la biblioteca <a href='https://github.com/EmilioOcelotl/treslib'>treslib</a>, ambas desarrolladas por mí. También implementa una <a href='https://github.com/EmilioOcelotl/MMLL'>variación</a> de la biblioteca MMLL.js, trabajada en conjunto con Marianne Teixido, basada en el <a href='https://github.com/sicklincoln/MMLL'>proyecto original</a> de Nick Collins.</p>",
      "images": [
        "./img/iracema-r.jpg",
        "./img/threeclnF-r.png",
        "./img/three2024.jpg",
        "./img/threeNw-r.png"
      ]
    }
  },

  {
    "href": "anti.html",
    "imgSrc": "./img/antiHydra2-r.jpg",
    "imgAlt": "anti2022",
    "title": "Anti",
    "year": "2022-2024",
    "description": "Ofuscación audiovisual en el navegador",
    "details": {
      "fullDescription": "<p>La ofuscación como motivo, la escritura como rodeo.</p><p>Anti es un llamado a la responsabilidad sobre los datos, al compromiso y cuidado, y a la participación de usuarixs que desdibujan las fronteras de la pasividad política y económica, teniendo como epicentro lo sensible.</p><p>Proyecto en línea: <a href='https://anti.ocelotl.cc'>anti.ocelotl.cc</a></p><p>Código: <a href='https://github.com/EmilioOcelotl/anti'>github.com/EmilioOcelotl/anti</a></p><p>Proyecto apoyado por el Fondo Nacional para la Cultura y las Artes.</p>",
      "images": [
        "./img/anti2-r.jpg",
        "./img/anti-r.jpg",
        "./img/antiHydra2-r.jpg"
      ]
    }
  },

  {
    "href": "nime2023.html",
    "imgSrc": "./img/nime1-r.jpg",
    "imgAlt": "nime2023",
    "title": "NIME",
    "year": "2023",
    "description": "Presentación audiovisual en NIME junto con Marianne Teixido",
    "details": {
      "fullDescription": "<p>Presentación audiovisual en New Interfaces for Musical Expression 2023.</p><p>La sesión se realizó en la explanada del Centro de Cultura Digital y formó parte de un programa con varias propuestas musicales y audiovisuales.</p><p>La organización de NIME nos otorgó el premio a la mejor música. La decisión se puede consultar en: <a href='https://www.nime2023.org/awards-photos'>https://www.nime2023.org/awards-photos</a>.</p>",
      "images": [
        "./img/nime1-r.jpg",
        "./img/nime3-r.jpg",
        "./img/nime-r.jpg"
      ]
    }
  },

  {
    "href": "rggtrn.html",
    "imgSrc": "./img/lac-r.jpg",
    "imgAlt": "RGGTRN",
    "title": "RGGTRN",
    "year": "2012-2024",
    "description": "Música algorítmica para bailar e improvisación audiovisual",
    "details": {
      "fullDescription": "<p>RGGTRN (Reggaetron) empezó en 2012 en la Ciudad de México como ~ON, un dúo de música electroacústica y mixta con Luis N. Del Angel. La primera vez que tocamos fue en noviembre de ese año, en el MUAC, durante /&#42;vivo&#42;/, el simposio de música y código que organizaba el Taller de Audio del Centro Multimedia. El código de Fluxus se proyectaba encima de los cubos que iba dibujando. En 2014 tocamos en el Festival Databit.me, en Arles, con Henri Marquet en guitarrón y Emmanuelle Aymès en voz. En Bilbao, en esa misma gira, salió el nombre.</p><p>Luego el trabajo se movió a la música algorítmica para bailar y la improvisación audiovisual: cumbia, salsa y reggaeton cruzados con techno y footwork, programados en vivo con SuperCollider y Hydra. En RGGTRN hemos tocado Luis, Jessica Rodríguez, Marianne Teixido y yo, en distintas combinaciones.</p><p>En 2016 hicimos el Algorave UK Tour por Leeds, Newcastle, Hull y Londres. En 2018, con apoyo de Ibermúsicas, la gira Bellacode pasó por Bogotá, Manizales, Medellín, Lima y Quito, con conciertos y talleres de live coding. Tocamos en la ICLC de Morelia (2017) y en la de Madrid (2019), en la Linux Audio Conference en Stanford y con LiveCode.NYC en Brooklyn. En 2024, Marianne y yo hicimos una residencia en CCRMA, en Stanford.</p><p>Fechas, audios, fotos y flyers: <a href='https://rggtrn.com'>rggtrn.com</a></p>",
      "images": [
        {
          "src": "./img/rggtrn-portada-r.jpg",
          "caption": "Gira Bellacode, 2018."
        },
        {
          "src": "./img/on-muac-vivo2012-r.jpg",
          "caption": "~ON, /*vivo*/, MUAC, Ciudad de México, 2012."
        },
        {
          "src": "./img/on-muac2.jpeg",
          "caption": "~ON, /*vivo*/, MUAC, Ciudad de México, 2012."
        },
        {
          "src": "./img/rggtrn-rancho2015-r.jpg",
          "caption": "~ON, Algorave «Fiesta algorítmica», Rancho Electrónico, Ciudad de México, 2015."
        },
        {
          "src": "./img/rggtrnFull-r.jpg",
          "caption": "RGGTRN."
        },
        {
          "src": "./img/peru-r.jpg",
          "caption": "Gira Bellacode, Perú, 2018."
        },
        {
          "src": "./img/algoraveccd.jpg",
          "caption": "Algorave, Centro de Cultura Digital, Ciudad de México, 2018."
        },
        {
          "src": "./img/algoraveccd2-r.jpg",
          "caption": "Algorave, Centro de Cultura Digital, Ciudad de México, 2018."
        },
        {
          "src": "./img/rggtrn-iclc-madrid2019-r.jpg",
          "caption": "Algorave de la ICLC, Madrid, 2019."
        },
        {
          "src": "./img/algoraveMadrid2019.jpeg",
          "caption": "Algorave, Madrid, 2019."
        },
        {
          "src": "./img/algoraveMadrid2019-2.jpeg",
          "caption": "Algorave, Madrid, 2019."
        },
        {
          "src": "./img/lac-r.jpg",
          "caption": "Linux Audio Conference, CCRMA, Stanford, 2019."
        }
      ],
      "videoEmbed": "<iframe width='560' height='315' src='https://www.youtube.com/embed/_8BB_VcGPE8' title='RGGTRN, ICLC 2019' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>\n<iframe width='560' height='315' src='https://www.youtube.com/embed/owJwB3BsclI' title='~ON, Festival Databit.me, Arles, 2014' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>"
    }
  },

  {
    "href": "xicalco.html",
    "imgSrc": "./img/xicalco-r.jpeg",
    "imgAlt": "xicalco2022",
    "title": "Xicalcoliuhqui",
    "year": "2022",
    "description": "RGGTRN + Gabriel de Dios 'El Hijo de Tere'",
    "details": {
      "fullDescription": "<p>RGGTRN en formato completo, en colaboración con Gabriel de Dios 'El Hijo de Tere', en el Centro Cultural España de México (CDMX).</p>",
      "images": [
        "./img/xicalco-r.jpeg",
        "./img/2-r.jpeg",
        "./img/3-r.jpeg",
        "./img/6-r.jpeg"
      ],
      "audioSrc": [
        "./snd/audio1.mp3",
        "./snd/audio2.mp3",
        "./snd/audio3.mp3"
      ]
    }
  },

  {
    "href": "algorave2023.html",
    "imgSrc": "./img/algorave2-r.jpg",
    "imgAlt": "algorave",
    "title": "Algorave CDMX",
    "year": "2023",
    "description": "Colaboración con Dorian Sotomayor",
    "details": {
      "fullDescription": "<p>Presentación audiovisual junto con Dorian Sotomayor en Algorave CDMX 2023.</p>",
      "images": [
        "./img/algorave2-r.jpg"
      ],
      "videoEmbed": "<iframe width='560' height='315' src='https://www.youtube.com/embed/-2E_Hc4lCBw?si=Z6cXaSI4IdL5RZwv' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>"
    }
  },

  {
    "href": "cusco.html",
    "imgSrc": "./img/cusco-r.jpg",
    "imgAlt": "cusco2022",
    "title": "Concierto audiovisual",
    "year": "2021",
    "description": "PUMPUMYACHKAN Festival Asimtria",
    "details": {
      "fullDescription": "<p>Presentación audiovisual en Cusco, Perú, en el marco del PUMPUMYACHKAN Festival Asimtria.</p><p><a href='https://archive.org/download/memoria_pumpum16_cusco/memoria_virtual.pdf'>Memoria Pumpum 16</a></p>",
      "images": [
        "./img/cusco-r.jpg"
      ],
      "videoEmbed": "<iframe width='560' height='315' src='https://www.youtube.com/embed/XbRZuhifAJE?si=ygXWNT5CQiHuLbM5' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>"
    }
  },

  {
    "href": "panorama-edges.html",
    "imgSrc": "./img/edges-r.png",
    "imgAlt": "edges",
    "title": "Panorama-EDGES",
    "year": "2020",
    "description": "Exploración de espacios virtuales compartidos"
  },

  {
    "href": "feedback.html",
    "imgSrc": "./img/of13-r.jpg",
    "imgAlt": "feedback",
    "title": "Feedback",
    "year": "2020",
    "description": "Exploraciones entre código, sonido e imagen"
  },

  {
    "href": "noche2.html",
    "imgSrc": "./img/disco3-r.jpg",
    "imgAlt": "nocheDeLasEstrellas II",
    "title": "Noche de las Estrellas II",
    "year": "2019",
    "description": "Intervención audiovisual basada en datos astronómicos",
    "details": {
      "fullDescription": "<p>Intervención audiovisual basada en datos astronómicos. Este proyecto se realizó en colaboración con ACT UNAM y el Instituto de Astronomía. En esta ocasión sonificamos y visualizamos datos de jets astronómicos.</p><p>Repositorio: <a href='https://github.com/EmilioOcelotl/nocheDeLasEstrellas2019'>nocheDeLasEstrellas2019</a></p>",
      "images": [
        "./img/disco3.jpg",
        "./img/noche2019-1.jpg",
        "./img/noche01-r.png",
        "./img/noche2019-2.jpg",
        "./img/data.jpg",
        "./img/noche2019-3.jpg",
        "./img/noche02-r.png"
      ]
    }
  },

  {
    "href": "ofhawc.html",
    "imgSrc": "./img/ofhawc-r.jpg",
    "imgAlt": "ofhawc",
    "title": "Noche de las Estrellas I - ofHAWC",
    "year": "2018",
    "description": "Visualización de datos astronómicos en la Noche de las Estrellas"
  },

  {
    "href": "lcne.html",
    "imgSrc": "./img/lcne-r.jpg",
    "imgAlt": "iclc2017",
    "title": "Live CodeNet Ensamble",
    "year": "2017",
    "description": "Presentación de LCNE en la International Conference on Live Coding 2017"
  },

  {
    "href": "leviathan.html",
    "imgSrc": "./img/levAle2-r.jpg",
    "imgAlt": "leviathan2017",
    "title": "Leviathan",
    "year": "2017",
    "description": "Presentación de Leviathan en ISEA 2017, Manizales, Colombia"
  },

  {
    "href": "altamisa.html",
    "imgSrc": "./img/altamisa2-r.jpg",
    "imgAlt": "altamisa",
    "title": "Altamisa",
    "year": "2016-2018",
    "description": "Cello, electrónica e imagen",
    "details": {
      "fullDescription": "<p>Violoncello: Iracema de Andrade. Electrónica en vivo: Emilio Ocelotl.</p><ul><li>Festival Internacional Cervantino, en colaboración con el Centro Mexicano para la Música y las Artes Sonoras (CMMAS). Museo Iconográfico del Quijote, Guanajuato, 12 de octubre de 2016.</li><li>Latitudes Sonoras, MUAC, Ciudad de México, 12 y 13 de noviembre de 2016.</li><li>Centro Multimedia del Centro Nacional de las Artes, Ciudad de México, 2 de junio de 2017.</li><li>Fonoteca Nacional, Ciudad de México, 22 de junio de 2017.</li><li>Foro Internacional de Música Nueva Manuel Enríquez, 15 de febrero de 2018.</li></ul>",
      "images": [
        "./img/altamisa2-r.jpg",
        "./img/altaIracema-r.jpg"
      ]
    }
  }

];
