export const projects_en = [

  {
    "href": "gran.html",
    "imgSrc": "./img/gran-placa-r.png",
    "imgAlt": "Drawing of Gran's circular board, with six knobs around the screen",
    "title": "Gran",
    "year": "2026",
    "description": "A granular synthesizer that draws the grains as they sound",
    "details": {
      "fullDescription": "<p>Gran is a granular synthesizer that runs on an ESP32-S3, a microcontroller without an operating system like Linux, Mac or Windows. It doesn't depend on a server, and it runs on 5V over USB.</p><p>The screen is round and draws the grains that are sounding. The angle is the position in the sample. It is played with six knobs, for spread, density, window, pitch, detune and amplitude, and with two encoders: one moves through the sample and the other changes the sample. Sounds are loaded from a microSD card.</p><p>It is designed with the same logic as <a href='https://www.npmjs.com/package/treslib'>treslib</a>, the library from my thesis, and with the same parameters as its granulator. It also inherits a premise from there, the use of low-cost computers, at a time when it isn't hard to imagine that servers can no longer be sustained the way they are now. I imagine a future of mini computers, something like cyberdecks, that make local connections and carry streams of sound, image and text.</p>",
      "images": [
        {
          "src": "./img/gran-placa-ficha.png",
          "caption": "Speculative board for a later version. 2026."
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
    "description": "A projection mapping tool that runs directly in the browser",
    "details": {
      "fullDescription": "<p>MiniMapper is a tool for real-time generative videomapping. Each surface is a deformable Bezier patch that takes its texture from Hydra graphics, a p5 sketch, video, images, the camera, or another window on the computer. It runs in the browser, with nothing to install. Sessions can be saved at any time.</p><p>This project grew out of the friction of installing and using commercial mapping software. MiniMapper was built on two scales: decisions that set the overall direction of the tool, and specific directions that were tested with students in a lab.</p><p>From August to November 2026 the lab used it for the whole semester, and the code went from 2,473 to 6,355 lines. Almost all of it came from what the lab's teams asked for. A Giphy link that wouldn't load led to a link field that translates whatever the share button gives you. The camera, hands, silhouette and microphone now give readings that can be used from code, and the canvas can be split across two projectors, with each one's color adjusted separately.</p><p>On December 12, 2026, Marianne Teixido and I gave a workshop in Surrey Quays, London. It ran for three hours, with no previous experience needed and everyone on their own laptop.</p><p>The aim was to close the distance between software that operates as a black box and small, customizable programs: the ones that cut down on technical complications and learning curves, and keep the focus on creative decisions.</p><p>Site: <a href='https://minimapper.ocelotl.cc/'>minimapper.ocelotl.cc</a></p><p>Repository: <a href='https://github.com/EmilioOcelotl/minimapper'>github.com/EmilioOcelotl/minimapper</a></p>",
      "images": [
        "./img/minimapper-portada.jpg",
        "./img/minimapper-codigo.jpg",
        "./img/minimapper-edicion.jpg",
        "./img/minimapper-calibracion.jpg",
        {
          "src": "./img/minimapper-taller-londres.jpg",
          "caption": "Workshop poster. Surrey Quays, London, December 2026."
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
    "description": "Acousmatic piece in five movements made from a washing machine",
    "details": {
      "fullDescription": "<p>Rotor is an acousmatic piece in five movements, 13 minutes and 41 seconds long, made from three recordings of a washing machine in Mexico City, in December 2023. Its form is a palindrome, R O T O′ R′, like the rotor that turns the drum.</p><p>The chord comes from the hum. The 60 Hz mains current passes through the motor and comes out at 120 Hz, and the drone sits an octave below. The third take spins with a period of 1.02 to 1.13 seconds across its seven and a half minutes; the piece follows that spin and never settles on a tempo.</p><p>I is the motor and the drone. II, dub with no floor. III, the start-ups of the other two takes. IV is II reversed, the drum swinging back and forth. V fills up again, slows down and stops, and ends in the tail of the echo.</p><p>I recorded it in a single take in SuperCollider, live coding, and split it like a CD, with no fades at the cuts.</p><p>Bandcamp: <a href='https://emilioocelotl.bandcamp.com/album/rotor'>emilioocelotl.bandcamp.com/album/rotor</a></p>",
      "images": [
        {
          "src": "./img/rotor-r.jpg",
          "caption": "Cover, made with Hydra. 2026."
        }
      ],
      "videoEmbed": "<iframe style=\"border: 0; width: 100%; max-width: 700px; height: 307px;\" src=\"https://bandcamp.com/EmbeddedPlayer/album=1235466676/size=large/bgcol=333333/linkcol=00b5b2/artwork=small/tracklist=true/transparent=true/\" seamless><a href=\"https://emilioocelotl.bandcamp.com/album/rotor\">Rotor by Emilio Ocelotl</a></iframe>"
    }
  },

  {
    "href": "decoding-gesture.html",
    "imgSrc": "./img/decoding-gesture-interfaz-r.png",
    "imgAlt": "Decoding Gesture",
    "title": "Decoding Gesture",
    "year": "2026",
    "description": "Octophonic audiovisual performance with live coding, with Marianne Teixido",
    "details": {
      "fullDescription": "<p>Decoding Gesture is an octophonic audiovisual performance with live coding, made with Marianne Teixido. It lasts eight minutes. The performer's body, tracked with a depth camera, drives the neural synthesis of an asemic voice that is granulated and spread across eight loudspeakers. Marianne composes the sound; visual composition is by both of us, and I built the capture, the projected interface, and the bridge into SuperCollider.</p><p>Premiered on 14 August 2026 at the CMMAS auditorium in Morelia, Mexico.</p><p>Website: <a href='https://teixido.cc/dg/'>teixido.cc/dg</a></p>",
      "images": [
        {
          "src": "./img/decoding-gesture-interfaz-r.png",
          "caption": "Both hands read AGARRADA, gripped, and both sources move with them. At either side, the x, y and dispersion traces for each hand. Captured from the running system, September 2026."
        },
        {
          "src": "./img/decoding-gesture-sala.jpg",
          "caption": "From the back of the room. At this distance the ring reads in full and the text no longer does. The left hand reads PERDIDA, lost, and its source keeps sounding, anchored where it was left. CMMAS, Morelia, 2026."
        },
        {
          "src": "./img/decoding-gesture-perdida-r.png",
          "caption": "Both hands read PERDIDA, lost, and go ash gray. The ring stays lit all the way round because the sources were left anchored where they were released. Captured from the running system, September 2026."
        },
        {
          "src": "./img/decoding-gesture-media.jpg",
          "caption": "The screen as the back of the stage. Marianne Teixido at the right. CMMAS, Morelia, 2026."
        }
      ],
      "localVideo": "./videos/decoding-gesture.mp4",
      "videoPoster": "./img/decoding-gesture-poster.jpg"
    }
  },

  {
    "href": "tea.html",
    "imgSrc": "./img/tres-grafo2-r.jpg",
    "imgAlt": "TRES ESTUDIOS ABIERTOS",
    "title": "Tres Estudios Abiertos",
    "year": "2026",
    "description": "Doctoral thesis that runs in the browser",
    "details": {
      "fullDescription": "<p>What can code writing contribute to new modes of audiovisual performance and to the writing of a reflective document that integrates sound, graphics, and text within the context of artistic research? That is the central question of this thesis, part of the Master's and Doctoral Program in Music at UNAM.</p><p>It is academic research and an artistic piece that runs in the browser.</p><p>The thesis is organized in three parts. Part I is the main archive: the academic thesis in the conventional sense, with introduction, operative concepts, system architecture, experimental iterations, and conclusions. Part II is the transversal archive: thematic nodes that cut across the thesis underneath its structure. Part III is the compressed archives: generative versions of the thesis.</p><p><code>tres-app</code> is the main site of the project. It reads the SQLite database from Trilium Notes, where the thesis is written, and produces a PDF (Part I) and a navigable 3D visualization (Part II). It runs on a home server with Express, pm2, and Docker; the database is synced with a bash script and cron.</p><p>The 3D visualization is a force-directed graph built with Three.js and d3-force-3d. Each note is a sphere with an emissive halo.</p><p>The case studies are also instances of this experimental system: <a href='https://anti.ocelotl.cc'>anti</a> (audiovisual obfuscation, JavaScript + SuperCollider), <a href='https://github.com/EmilioOcelotl/THREE.studies-II'>THREE.studies-II</a> (sound and graphics in the browser, Three.js + SuperCollider), and <a href='https://risosc.ocelotl.cc'>risosc</a> (risograph prints with NFC and granular synthesis). They share <a href='https://github.com/EmilioOcelotl/treslib'>treslib</a>, a library written in parallel with the thesis.</p><p>The project can be consulted at: <a href='https://api.ocelotl.cc'>api.ocelotl.cc</a></p><p>Code repository: <a href='https://github.com/EmilioOcelotl/tres-app'>github.com/EmilioOcelotl/tres-app</a></p><p>Below, a six-minute walk through <em>A walk through the database</em>, the first edition of the <a href='https://api.ocelotl.cc/comprimidos'>compressed archives</a>. Each note sounds according to its text, and when scrolling, the one at the center of the screen is the one that sounds. The text reads best in full screen.</p>",
      "images": [
        "./img/tres-grafo2-r.jpg",
        "./img/tres-grafo-r.jpg",
        "./img/tres-comprimido-r.jpg",
        "./img/tres-comprimido-codigo-r.jpg"
      ],
      "localVideo": "https://nube.ocelotl.cc/tea-videos/tea-caminata-en.mp4",
      "videoPoster": "./img/tea-caminata-poster-en.jpg"
    }
  },

  {
    "href": "ciudad-monstruo.html",
    "imgSrc": "./img/ciudad-monstruo-cuadrada-r.png",
    "imgAlt": "The map of Mexico City with the four colored gestures of Ciudad Monstruo",
    "title": "Ciudad Monstruo",
    "year": "2026",
    "description": "A system for four people playing over the map of the city",
    "details": {
      "fullDescription": "<p>Ciudad Monstruo is a system for four people playing at the same time over the map of Mexico City, each one from their own laptop.</p><p>Ciudad Monstruo is made with La Sonora que Sueña and lives at <a href='https://sonirica.com/ciudad-monstruo/'>sonirica.com/ciudad-monstruo</a>. Radionautas de Ciudad Monstruo, the piece with the collective, lasts nine minutes. It was selected for Mecánicas Inmersivas (CENART, Fonoteca Nacional, INBAL, ESM) and premiered on October 22, 2026 at the Foro Experimental Black Box, CENART.</p><p>Video of the premiere: <a href='https://sonirica.com/en-vivo/mecanicas-inmersivas-3/'>sonirica.com/en-vivo/mecanicas-inmersivas-3</a></p><p>The first version was a composition tool. It is still at <a href='https://0xacab.org/ocelotl/ciudad-monstruo'>0xacab.org/ocelotl/ciudad-monstruo</a>.</p><p>Repository: <a href='https://codeberg.org/sonirica/ciudad-monstruo'>codeberg.org/sonirica/ciudad-monstruo</a></p>",
      "images": [
        {
          "src": "./img/ciudad-monstruo-sticker-r.png",
          "caption": "The sticker: the map with the four gestures anchored to boroughs. Mercurio in Miguel Hidalgo, letrero in Iztapalapa, sodio from Gustavo A. Madero to Milpa Alta and jardinera from Cuajimalpa to Tláhuac."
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
    "description": "Art, technology and free culture lab",
    "details": {
      "fullDescription": "<p>Experimental laboratory at the intersection of art, technology, and education, active in Mexico City since 2019. Co-founded with Marianne Teixido; Dorian Sotomayor is currently a collaborator as well.</p><p>Produces experimental cultural infrastructure: sound installations, open-source tools, technological sovereignty workshops, and distributed archives. Workshops cover live coding, sound synthesis, and territory documentation.</p><p>Beneficiary of the Program for Support of Teaching, Research and Dissemination of the Arts.</p><p>Site: <a href='https://piranhalab.cc'>piranhalab.cc</a></p>",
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
    "description": "Risograph prints with NFC tags and 3D sculptures",
    "details": {
      "fullDescription": "<p>Writings on the multiplied scarce and the uniquely ephemeral.</p><p>When a visitor brings a risograph print close to an NFC reader, a unique visualization is generated with Three.js and Hydra, and a compressed snapshot is written to a database. The installation has six parts: the web visualizations, a WebSocket server, the ESP32 firmware handling the reader, a 3D mesh exporter, the scripts that keep the projection running on site, and a dashboard for reviewing what happened during the show.</p><p>Presented at <em>Algorítmica Íntima</em>, Centro de Cultura Digital, Mexico City, 2025-2026.</p><p>After the exhibition, the material captured during the show became its own object: <a href='https://risosc.ocelotl.cc'>risosc.ocelotl.cc</a> lays out the 618 snapshots in a dense mosaic where each cell drives a granular synthesis engine in real time. Brightness, contrast, and complexity of the snapshot modulate the granular parameters.</p><p>Code: <a href='https://github.com/EmilioOcelotl/risosc'>github.com/EmilioOcelotl/risosc</a></p>",
      "images": [
        {
          "src": "./img/risoscccd.jpeg",
          "caption": "The installation at Algorítmica Íntima: screen, prints and NFC reader. Centro de Cultura Digital, Mexico City, 2025."
        },
        {
          "src": "./img/risosc2.jpeg",
          "caption": "Risograph print with the four textures. 2025."
        },
        {
          "src": "./img/risosc3.jpeg",
          "caption": "The four framed prints over the projection. Centro de Cultura Digital, 2025."
        },
        {
          "src": "./img/risosc5.jpeg",
          "caption": "The reader: ESP32 and PN532 module in an acrylic case. 2025."
        },
        {
          "src": "./img/risosc4.jpg",
          "caption": "Active visualization: mesh deformed by a Hydra texture. 2025."
        },
        {
          "src": "./img/risosc-mosaico-r.png",
          "caption": "Mosaic with the 618 snapshots captured during the show. risosc.ocelotl.cc, 2026."
        },
        {
          "src": "./img/risosc-granulador-r.png",
          "caption": "An active cell drives the granulator: brightness, contrast and complexity in real time. 2026."
        },
        {
          "src": "./img/risosc-snapshot-r.png",
          "caption": "An 80×80 pixel snapshot in four shades of gray, enlarged. 2026."
        },
        {
          "src": "./img/risosc-mosaico-nfc2-r.png",
          "caption": "The mosaic filtered by one NFC tag. 2026."
        },
        {
          "src": "./img/risosc-dashboard-r.png",
          "caption": "The dashboard: events by hour of day and distribution per NFC tag. risosc.ocelotl.cc/dashboard, 2026."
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
    "description": "Stanford Graduate Composers with M. Teixido and E. Ocelotl",
    "details": {
      "fullDescription": "<p>Artistic residency at the Center for Computer Research in Music and Acoustics (CCRMA), Stanford, together with Marianne Teixido, from January 8 to 17, 2024.</p><p>During our stay, we worked with six composition students and presented two concerts: one at the CCRMA Stage and another at the Elliott Program Center.</p><p>The students we collaborated with were: Celeste Betancur, Brian Brown, Tatiana Catanzaro, Anna Golubkova, Lemon Guo, and Nick Shaheed.</p>",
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
    "description": "Sound explorations and synthetic voices",
    "details": {
      "fullDescription": "<p>Sound explorations and synthetic voices. Presented together with Marianne Teixido as part of the 20th anniversary celebration of the Insonora festival in Madrid, Spain, 2025.</p>",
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
    "description": "Audiovisual studies for the browser",
    "details": {
      "fullDescription": "<p>Audiovisual studies for the browser. This project was developed in collaboration with Iracema de Andrade.</p><p>The repository with the initial versions is available at: <a href='https://github.com/EmilioOcelotl/THREE.studies'>THREE.studies</a>.</p><p>The latest version is archived at: <a href='https://github.com/EmilioOcelotl/THREE.studies-II'>THREE.studies-II</a>. For this version, I deployed a <a href='https://github.com/EmilioOcelotl/osc-web-server'>custom web OSC server</a> and the <a href='https://github.com/EmilioOcelotl/treslib'>treslib</a> library, both developed by me. It also includes a <a href='https://github.com/EmilioOcelotl/MMLL'>variation</a> of the MMLL.js library, created in collaboration with Marianne Teixido, based on the <a href='https://github.com/sicklincoln/MMLL'>original project</a> by Nick Collins.</p>",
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
    "description": "Audiovisual obfuscation in the browser",
    "details": {
      "fullDescription": "<p>Obfuscation as a motif, writing as a detour.</p><p>Anti is a call for responsibility over data, commitment, and care, and for the participation of users who blur the boundaries of political and economic passivity, centering on the sensitive.</p><p>Online project: <a href='https://anti.ocelotl.cc'>anti.ocelotl.cc</a></p><p>Code: <a href='https://github.com/EmilioOcelotl/anti'>github.com/EmilioOcelotl/anti</a></p><p>Supported by the National Fund for Culture and the Arts (FONCA).</p>",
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
    "description": "Audiovisual presentation at NIME with Marianne Teixido",
    "details": {
      "fullDescription": "<p>Audiovisual presentation at New Interfaces for Musical Expression 2023.</p><p>The session took place at the Centro de Cultura Digital esplanade and was part of a program featuring multiple musical and audiovisual proposals.</p><p>The NIME organizers awarded us the prize for Best Music. The decision can be found at: <a href='https://www.nime2023.org/awards-photos'>https://www.nime2023.org/awards-photos</a>.</p>",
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
    "description": "Algorithmic dance music and audiovisual improvisation",
    "details": {
      "fullDescription": "<p>RGGTRN (Reggaetron) started in 2012 in Mexico City as ~ON, an electroacoustic and mixed music duo with Luis N. Del Angel. Our first show was that November at MUAC, during /&#42;vivo&#42;/, the music and code symposium run by the Taller de Audio at Centro Multimedia. The Fluxus code was projected over the cubes it was drawing. In 2014 we played at Festival Databit.me in Arles, with Henri Marquet on guitarrón and Emmanuelle Aymès on voice. In Bilbao, on that same tour, the name came up.</p><p>The work then moved to algorithmic dance music and audiovisual improvisation: cumbia, salsa and reggaeton crossed with techno and footwork, live coded in SuperCollider and Hydra. RGGTRN has been Luis, Jessica Rodríguez, Marianne Teixido and me, in different combinations.</p><p>In 2016 we did the Algorave UK Tour through Leeds, Newcastle, Hull and London. In 2018, with support from Ibermúsicas, the Bellacode tour went through Bogotá, Manizales, Medellín, Lima and Quito, with concerts and live coding workshops. We played the ICLC in Morelia (2017) and in Madrid (2019), the Linux Audio Conference at Stanford and LiveCode.NYC in Brooklyn. In 2024, Marianne and I did a residency at CCRMA, Stanford.</p><p>Dates, audio, photos and flyers: <a href='https://rggtrn.com'>rggtrn.com</a></p>",
      "images": [
        {
          "src": "./img/rggtrn-portada-r.jpg",
          "caption": "Bellacode tour, 2018."
        },
        {
          "src": "./img/on-muac-vivo2012-r.jpg",
          "caption": "~ON, /*vivo*/, MUAC, Mexico City, 2012."
        },
        {
          "src": "./img/on-muac2.jpeg",
          "caption": "~ON, /*vivo*/, MUAC, Mexico City, 2012."
        },
        {
          "src": "./img/rggtrn-rancho2015-r.jpg",
          "caption": "~ON, Algorave “Fiesta algorítmica”, Rancho Electrónico, Mexico City, 2015."
        },
        {
          "src": "./img/rggtrnFull-r.jpg",
          "caption": "RGGTRN."
        },
        {
          "src": "./img/peru-r.jpg",
          "caption": "Bellacode tour, Peru, 2018."
        },
        {
          "src": "./img/algoraveccd.jpg",
          "caption": "Algorave, Centro de Cultura Digital, Mexico City, 2018."
        },
        {
          "src": "./img/algoraveccd2-r.jpg",
          "caption": "Algorave, Centro de Cultura Digital, Mexico City, 2018."
        },
        {
          "src": "./img/rggtrn-iclc-madrid2019-r.jpg",
          "caption": "ICLC Algorave, Madrid, 2019."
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
      "fullDescription": "<p>Full-band RGGTRN in collaboration with Gabriel de Dios 'El Hijo de Tere' at Centro Cultural España de México (CDMX).</p>",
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
    "description": "Collaboration with Dorian Sotomayor",
    "details": {
      "fullDescription": "<p>Audiovisual performance with Dorian Sotomayor at Algorave CDMX 2023.</p>",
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
    "title": "Audiovisual Concert",
    "year": "2021",
    "description": "PUMPUMYACHKAN Festival Asimtria",
    "details": {
      "fullDescription": "<p>Audiovisual performance in Cusco, Peru, as part of the PUMPUMYACHKAN Festival Asimtria.</p><p><a href='https://archive.org/download/memoria_pumpum16_cusco/memoria_virtual.pdf'>Pumpum 16 Archive</a></p>",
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
    "description": "Exploration of shared virtual spaces"
  },

  {
    "href": "feedback.html",
    "imgSrc": "./img/of13-r.jpg",
    "imgAlt": "feedback",
    "title": "Feedback",
    "year": "2020",
    "description": "Explorations between code, sound, and image"
  },

  {
    "href": "noche2.html",
    "imgSrc": "./img/disco3-r.jpg",
    "imgAlt": "nocheDeLasEstrellas II",
    "title": "Noche de las Estrellas II",
    "year": "2019",
    "description": "Audiovisual intervention based on astronomical data",
    "details": {
      "fullDescription": "<p>Audiovisual intervention based on astronomical data. This project was carried out in collaboration with ACT UNAM and the Instituto de Astronomía. In this instance, we sonified and visualized data from astronomical jets.</p><p>Repository: <a href='https://github.com/EmilioOcelotl/nocheDeLasEstrellas2019'>nocheDeLasEstrellas2019</a></p>",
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
    "description": "Astronomical data visualization at Noche de las Estrellas"
  },

  {
    "href": "lcne.html",
    "imgSrc": "./img/lcne-r.jpg",
    "imgAlt": "iclc2017",
    "title": "Live CodeNet Ensamble",
    "year": "2017",
    "description": "LCNE performance at the International Conference on Live Coding 2017"
  },

  {
    "href": "leviathan.html",
    "imgSrc": "./img/levAle2-r.jpg",
    "imgAlt": "leviathan2017",
    "title": "Leviathan",
    "year": "2017",
    "description": "Leviathan performance at ISEA 2017, Manizales, Colombia"
  },

  {
    "href": "altamisa.html",
    "imgSrc": "./img/altamisa2-r.jpg",
    "imgAlt": "altamisa",
    "title": "Altamisa",
    "year": "2016-2018",
    "description": "Cello, electronics, and visuals",
    "details": {
      "fullDescription": "<p>Cello: Iracema de Andrade. Live electronics: Emilio Ocelotl.</p><ul><li>International Cervantino Festival, in collaboration with the Mexican Center for Music and Sound Arts (CMMAS). Museo Iconográfico del Quijote, Guanajuato, October 12, 2016.</li><li>Latitudes Sonoras, MUAC, Mexico City, November 12-13, 2016.</li><li>Multimedia Center of the National Center for the Arts, Mexico City, June 2, 2017.</li><li>Fonoteca Nacional, Mexico City, June 22, 2017.</li><li>Manuel Enríquez International Forum of New Music, February 15, 2018.</li></ul>",
      "images": [
        "./img/altamisa2-r.jpg",
        "./img/altaIracema-r.jpg"
      ]
    }
  }

];
