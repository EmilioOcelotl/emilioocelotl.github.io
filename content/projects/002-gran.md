---
href: gran.html
imgSrc: "gran-placa-r.png"
year: "2026"
title.es: "Gran"
title.en: "Gran"
imgAlt.es: "Dibujo de la placa circular de Gran, con seis perillas alrededor de la pantalla"
imgAlt.en: "Drawing of Gran's circular board, with six knobs around the screen"
description.es: "Sintetizador granular que dibuja los granos que suenan"
description.en: "A granular synthesizer that draws the grains as they sound"
---

::: es
Gran es un sintetizador granular que corre en una ESP32-S3, un microcontrolador que no tiene un sistema operativo como Linux, Mac o Windows. No depende de un servidor y se conecta con 5V por USB.

La pantalla es redonda y dibuja los granos que están sonando. El ángulo es la posición en la muestra. Se toca con seis perillas, para dispersión, densidad, ventana, tono, desafine y amplitud, y con dos encoders: uno recorre la muestra y el otro cambia de muestra. Los sonidos se cargan desde una microSD.

Está diseñado bajo la misma lógica que [treslib](https://www.npmjs.com/package/treslib), la librería de mi tesis, y con los mismos parámetros que su granulador. De ahí hereda también una premisa, el uso de computadoras de bajo coste, en un contexto en el que no es difícil imaginar que los servidores ya no podrán sostenerse como lo hacen ahora. Me imagino un futuro de mini computadoras, parecidas a las cyberdecks, que permiten hacer conexiones locales y comunicar flujos sonoros, visuales y textuales.

::: en
Gran is a granular synthesizer that runs on an ESP32-S3, a microcontroller without an operating system like Linux, Mac or Windows. It doesn't depend on a server, and it runs on 5V over USB.

The screen is round and draws the grains that are sounding. The angle is the position in the sample. It is played with six knobs, for spread, density, window, pitch, detune and amplitude, and with two encoders: one moves through the sample and the other changes the sample. Sounds are loaded from a microSD card.

It is designed with the same logic as [treslib](https://www.npmjs.com/package/treslib), the library from my thesis, and with the same parameters as its granulator. It also inherits a premise from there, the use of low-cost computers, at a time when it isn't hard to imagine that servers can no longer be sustained the way they are now. I imagine a future of mini computers, something like cyberdecks, that make local connections and carry streams of sound, image and text.

::: images
gran-placa-ficha.png | es: Placa especulativa para una versión posterior. 2026. | en: Speculative board for a later version. 2026.
