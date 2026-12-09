// data.js — datos reales xlsx + indicadores mayo 2026
// Actualizado: agregado mes JUNIO 2026.
//   · Judiciales: datos reales desde xlsx INFORME_DISCRIMINADO_JUNIO_2026.
//   · Rotación/Dotación/Ausentismo Jun: verificado y corregido contra INDICADOR_JUNIO_global.xlsx.
//   · Rotación Sabores/Extremas Jun: RE-corregido contra INDICADOR_JUNIO_global.xlsx (métrica "Personas X Cese") — Sabores 9.28% (115 ceses), Extremas 13.78% (107 ceses).
//   · Accidentabilidad Jun: verificado contra excel de siniestralidad histórico.
//   · Fábrica: agregado detalle "Gestión y Acompañamiento de Bajas Voluntarias" (Mar-Jun 2026).
//   · Accidentabilidad Jun: agregado detalle "Arrastre — Siniestros Cerrados de Meses Anteriores" (13 de 14 casos).
//   · Judiciales Jun: agregado KPI "Efectividad de acuerdos" (42%).
//   · Rotación por regional JUL / AGO / SEP 2026 (Sabores / Extremas): window.ROTACION.
//   · Altas / no presentes / zonales de Sabores y Extremas (May 2025 – Sep 2026) regenerados
//     desde informe_anual_drive (listado nominal de ingresos). Bajas Ago/Sep 2026 desde
//     "Altas y Bajas - YTD graficos".
//   · Regional de Ivo Pisaniello (hasta Jul 2026) → Sebastián Calderón (desde Ago 2026).
//   · Oct 2026 (Sabores / Extremas): altas, no presentes, zonales y locales desde altas_2026_1.xlsx
//     (listado nominal de octubre); rotación y bajas desde "Rotación por Regional — Octubre 2026".
//   · Nov 2026 (Sabores / Extremas): rotación, bajas, altas y dotación ideal desde las tablas
//     "Rotación por Regional — Noviembre 2026". Sin listado nominal de noviembre: las altas del mes
//     salen de esas tablas y no hay no presentes / zonales / locales de noviembre.

// ─── GERENCIAS (con foto) — usadas en el selector de gerencia dentro de cada unidad ───
// matchLabel debe coincidir exactamente con el "x" / "label" usado en los charts
// "Rotación por gerencia..." y "Distribución de bajas por gerencia..." de cada sector.
// desde / hasta (clave de mes): período en que la persona estuvo a cargo de la regional;
// "reemplaza" = key de quien tenía la misma regional antes (se usa para el color y para
// pasar de una persona a la otra al cambiar de mes).
window.GERENCIAS = {
  sabores: [
    { key:'sbampato',   name:'Agustín Sbampato', role:'Gerente de Operaciones', photo:'assets/gerencias/sabores/sbampato.jpg',   matchLabel:'Agustín Sbampato' },
    { key:'cabrera',    name:'Gustavo Cabrera',   role:'Gerente de Operaciones', photo:'assets/gerencias/sabores/cabrera.jpg',    matchLabel:'Gustavo Cabrera' },
    { key:'pisaniello', name:'Ivo Pisaniello',    role:'Gerente de Operaciones', photo:'assets/gerencias/sabores/pisaniello.jpg', matchLabel:'Ivo Pisaniello', hasta:'jul26' },
    { key:'calderon',   name:'Sebastián Calderón', role:'Gerente de Operaciones', photo:'assets/gerencias/sabores/calderon.jpg', matchLabel:'Sebastián Calderón', desde:'ago26', reemplaza:'pisaniello' },
    { key:'velez',      name:'Lucía Vélez',       role:'Gerente de Operaciones', photo:'assets/gerencias/sabores/velez.jpg',      matchLabel:'Lucía Vélez' },
    { key:'biurra',     name:'Marcelo Biurra',    role:'Gerente de Operaciones', photo:'assets/gerencias/sabores/biurra.jpg',     matchLabel:'Marcelo Biurra' },
  ],
  extremas: [
    { key:'aramburo', name:'Facundo Aramburo', role:'Gerente Regional', photo:'assets/gerencias/extremas/aramburo.jpg', matchLabel:'Facundo Aramburo' },
    { key:'fgomez',   name:'Federico Gómez',   role:'Gerente Regional', photo:'assets/gerencias/extremas/f-gomez.jpg', matchLabel:'Federico Gómez' },
    { key:'ggomez',   name:'Gustavo Gómez',    role:'Gerente Regional', photo:'assets/gerencias/extremas/g-gomez.jpg', matchLabel:'Gustavo Gómez' },
  ],
};

// Altas por zonal, COMPLETO (sin truncar a 5) por mes y por gerencia
// ("total" = todas las gerencias de la marca ese mes). El front calcula el
// Top 5 en vivo — de un solo mes, o sumando varios meses elegidos al comparar.
window.ZONALES_FULL = {
  sabores: {
    may25: {
      "total": [{ x:"Michelle Alvarez", y:24 }, { x:"Malena Aguera", y:22 }, { x:"Maria Gomez", y:21 }, { x:"Veronica Gonzalez", y:17 }, { x:"Tamara Migoya", y:15 }, { x:"Renata Fedullo", y:14 }, { x:"Cecilia Montoya", y:13 }, { x:"Gabriel Rios", y:13 }, { x:"Aylen Ponce", y:12 }, { x:"Emanuel Mazueco", y:11 }, { x:"Camila Almeida", y:11 }, { x:"Greisnell Mejias", y:11 }, { x:"Sofia D´antuono", y:11 }, { x:"Micaela Ponce", y:10 }, { x:"Marianella Yñiguez", y:10 }, { x:"Lujan Brandan", y:10 }, { x:"Brandon Oliva", y:9 }, { x:"Douglas Seprum", y:9 }, { x:"Isabel Leal", y:9 }, { x:"Luciana Bianco", y:8 }, { x:"Magali Sandoval", y:5 }, { x:"Adriana Alvarez", y:5 }, { x:"Natalia Giorgi", y:5 }, { x:"Pamela Maidana", y:5 }, { x:"Pablo Muga", y:3 }, { x:"Franco Pedraza", y:2 }],
      "Gustavo Cabrera": [{ x:"Maria Gomez", y:21 }, { x:"Gabriel Rios", y:13 }, { x:"Camila Almeida", y:11 }, { x:"Marianella Yñiguez", y:10 }, { x:"Douglas Seprum", y:8 }, { x:"Micaela Ponce", y:1 }],
      "Marcelo Biurra": [{ x:"Malena Aguera", y:22 }, { x:"Veronica Gonzalez", y:17 }, { x:"Renata Fedullo", y:14 }, { x:"Aylen Ponce", y:12 }, { x:"Sofia D´antuono", y:11 }, { x:"Pamela Maidana", y:5 }, { x:"Douglas Seprum", y:1 }],
      "Otros": [{ x:"Michelle Alvarez", y:24 }, { x:"Tamara Migoya", y:15 }, { x:"Cecilia Montoya", y:13 }, { x:"Emanuel Mazueco", y:11 }, { x:"Greisnell Mejias", y:11 }, { x:"Lujan Brandan", y:10 }, { x:"Micaela Ponce", y:9 }, { x:"Brandon Oliva", y:9 }, { x:"Isabel Leal", y:9 }, { x:"Luciana Bianco", y:8 }, { x:"Magali Sandoval", y:5 }, { x:"Adriana Alvarez", y:5 }, { x:"Natalia Giorgi", y:5 }, { x:"Pablo Muga", y:3 }, { x:"Franco Pedraza", y:2 }],
    },
    jun25: {
      "total": [{ x:"Michelle Alvarez", y:15 }, { x:"Micaela Ponce", y:13 }, { x:"Camila Almeida", y:13 }, { x:"Pablo Muga", y:12 }, { x:"Tamara Migoya", y:9 }, { x:"Greisnell Mejias", y:9 }, { x:"Franco Pedraza", y:9 }, { x:"Adriana Alvarez", y:9 }, { x:"Brandon Oliva", y:8 }, { x:"Maria Gomez", y:8 }, { x:"Emanuel Mazueco", y:7 }, { x:"Luciana Bianco", y:7 }, { x:"Gabriel Rios", y:7 }, { x:"Magali Sandoval", y:7 }, { x:"Lujan Brandan", y:7 }, { x:"Renata Fedullo", y:7 }, { x:"Aylen Ponce", y:7 }, { x:"Natalia Giorgi", y:6 }, { x:"Veronica Gonzalez", y:6 }, { x:"Cecilia Montoya", y:5 }, { x:"Douglas Seprum", y:4 }, { x:"Sofia D´antuono", y:4 }, { x:"Pamela Maidana", y:4 }, { x:"Isabel Leal", y:3 }, { x:"Marianella Yñiguez", y:1 }, { x:"Malena Aguera", y:1 }],
      "Gustavo Cabrera": [{ x:"Camila Almeida", y:13 }, { x:"Maria Gomez", y:8 }, { x:"Gabriel Rios", y:7 }, { x:"Douglas Seprum", y:4 }, { x:"Marianella Yñiguez", y:1 }],
      "Marcelo Biurra": [{ x:"Renata Fedullo", y:7 }, { x:"Aylen Ponce", y:7 }, { x:"Veronica Gonzalez", y:6 }, { x:"Sofia D´antuono", y:4 }, { x:"Pamela Maidana", y:4 }, { x:"Malena Aguera", y:1 }],
      "Otros": [{ x:"Michelle Alvarez", y:15 }, { x:"Micaela Ponce", y:13 }, { x:"Pablo Muga", y:12 }, { x:"Tamara Migoya", y:9 }, { x:"Greisnell Mejias", y:9 }, { x:"Franco Pedraza", y:9 }, { x:"Adriana Alvarez", y:9 }, { x:"Brandon Oliva", y:8 }, { x:"Emanuel Mazueco", y:7 }, { x:"Luciana Bianco", y:7 }, { x:"Magali Sandoval", y:7 }, { x:"Lujan Brandan", y:7 }, { x:"Natalia Giorgi", y:6 }, { x:"Cecilia Montoya", y:5 }, { x:"Isabel Leal", y:3 }],
    },
    jul25: {
      "total": [{ x:"Marianella Yñiguez", y:25 }, { x:"Camila Almeida", y:16 }, { x:"Luciana Bianco", y:15 }, { x:"Natalia Giorgi", y:14 }, { x:"Micaela Ponce", y:13 }, { x:"Sofia D´antuono", y:13 }, { x:"Emanuel Mazueco", y:12 }, { x:"Brandon Oliva", y:12 }, { x:"Gabriel Rios", y:12 }, { x:"Adriana Alvarez", y:12 }, { x:"Lujan Brandan", y:10 }, { x:"Maria Gomez", y:9 }, { x:"Cecilia Montoya", y:8 }, { x:"Michelle Alvarez", y:8 }, { x:"Isabel Leal", y:8 }, { x:"Pamela Maidana", y:8 }, { x:"Malena Aguera", y:8 }, { x:"Aylen Ponce", y:8 }, { x:"Tamara Migoya", y:7 }, { x:"Douglas Seprum", y:7 }, { x:"Greisnell Mejias", y:7 }, { x:"Veronica Gonzalez", y:7 }, { x:"Pablo Muga", y:5 }, { x:"Franco Pedraza", y:4 }, { x:"Renata Fedullo", y:4 }, { x:"Magali Sandoval", y:3 }],
      "Gustavo Cabrera": [{ x:"Marianella Yñiguez", y:25 }, { x:"Camila Almeida", y:16 }, { x:"Gabriel Rios", y:12 }, { x:"Maria Gomez", y:8 }, { x:"Douglas Seprum", y:7 }],
      "Marcelo Biurra": [{ x:"Sofia D´antuono", y:13 }, { x:"Pamela Maidana", y:8 }, { x:"Malena Aguera", y:8 }, { x:"Aylen Ponce", y:8 }, { x:"Veronica Gonzalez", y:7 }, { x:"Renata Fedullo", y:4 }, { x:"Maria Gomez", y:1 }],
      "Otros": [{ x:"Luciana Bianco", y:15 }, { x:"Natalia Giorgi", y:14 }, { x:"Micaela Ponce", y:13 }, { x:"Emanuel Mazueco", y:12 }, { x:"Brandon Oliva", y:12 }, { x:"Adriana Alvarez", y:12 }, { x:"Lujan Brandan", y:10 }, { x:"Cecilia Montoya", y:8 }, { x:"Michelle Alvarez", y:8 }, { x:"Isabel Leal", y:8 }, { x:"Tamara Migoya", y:7 }, { x:"Greisnell Mejias", y:7 }, { x:"Pablo Muga", y:5 }, { x:"Franco Pedraza", y:4 }, { x:"Magali Sandoval", y:3 }],
    },
    ago25: {
      "total": [{ x:"Douglas Seprum", y:19 }, { x:"Malena Aguera", y:19 }, { x:"Marianella Yñiguez", y:18 }, { x:"Natalia Giorgi", y:13 }, { x:"Veronica Gonzalez", y:13 }, { x:"Adriana Alvarez", y:11 }, { x:"Renata Fedullo", y:11 }, { x:"Micaela Ponce", y:10 }, { x:"Luciana Bianco", y:10 }, { x:"Michelle Alvarez", y:9 }, { x:"Lujan Brandan", y:9 }, { x:"Emanuel Mazueco", y:8 }, { x:"Brandon Oliva", y:8 }, { x:"Tamara Migoya", y:8 }, { x:"Camila Almeida", y:7 }, { x:"Greisnell Mejias", y:7 }, { x:"Sofia D´antuono", y:7 }, { x:"Maria Gomez", y:6 }, { x:"Gabriel Rios", y:5 }, { x:"Magali Sandoval", y:5 }, { x:"Pamela Maidana", y:5 }, { x:"Cecilia Montoya", y:4 }, { x:"Isabel Leal", y:3 }, { x:"Pablo Muga", y:2 }, { x:"Aylen Ponce", y:2 }, { x:"Franco Pedraza", y:1 }],
      "Gustavo Cabrera": [{ x:"Douglas Seprum", y:19 }, { x:"Marianella Yñiguez", y:18 }, { x:"Camila Almeida", y:7 }, { x:"Maria Gomez", y:6 }, { x:"Gabriel Rios", y:5 }],
      "Marcelo Biurra": [{ x:"Malena Aguera", y:19 }, { x:"Veronica Gonzalez", y:13 }, { x:"Renata Fedullo", y:11 }, { x:"Sofia D´antuono", y:7 }, { x:"Pamela Maidana", y:5 }, { x:"Aylen Ponce", y:2 }],
      "Otros": [{ x:"Natalia Giorgi", y:13 }, { x:"Adriana Alvarez", y:11 }, { x:"Micaela Ponce", y:10 }, { x:"Luciana Bianco", y:10 }, { x:"Michelle Alvarez", y:9 }, { x:"Lujan Brandan", y:9 }, { x:"Emanuel Mazueco", y:8 }, { x:"Brandon Oliva", y:8 }, { x:"Tamara Migoya", y:8 }, { x:"Greisnell Mejias", y:7 }, { x:"Magali Sandoval", y:5 }, { x:"Cecilia Montoya", y:4 }, { x:"Isabel Leal", y:3 }, { x:"Pablo Muga", y:2 }, { x:"Franco Pedraza", y:1 }],
    },
    sep25: {
      "total": [{ x:"Tamara Migoya", y:22 }, { x:"Isabel Leal", y:20 }, { x:"Lujan Brandan", y:18 }, { x:"Veronica Gonzalez", y:18 }, { x:"Camila Almeida", y:17 }, { x:"Aylen Ponce", y:15 }, { x:"Luciana Bianco", y:13 }, { x:"Malena Aguera", y:13 }, { x:"Renata Fedullo", y:12 }, { x:"Magali Sandoval", y:10 }, { x:"Michelle Alvarez", y:9 }, { x:"Gabriel Rios", y:9 }, { x:"Marianella Yñiguez", y:9 }, { x:"Greisnell Mejias", y:9 }, { x:"Franco Pedraza", y:9 }, { x:"Emanuel Mazueco", y:8 }, { x:"Brandon Oliva", y:8 }, { x:"Maria Gomez", y:8 }, { x:"Cecilia Montoya", y:7 }, { x:"Micaela Ponce", y:6 }, { x:"Douglas Seprum", y:6 }, { x:"Natalia Giorgi", y:5 }, { x:"Pablo Muga", y:5 }, { x:"Adriana Alvarez", y:5 }, { x:"Sofia D´antuono", y:4 }, { x:"Pamela Maidana", y:2 }],
      "Agustín Sbampato": [{ x:"Michelle Alvarez", y:4 }],
      "Gustavo Cabrera": [{ x:"Camila Almeida", y:17 }, { x:"Gabriel Rios", y:9 }, { x:"Marianella Yñiguez", y:9 }, { x:"Maria Gomez", y:8 }, { x:"Douglas Seprum", y:6 }],
      "Marcelo Biurra": [{ x:"Veronica Gonzalez", y:18 }, { x:"Aylen Ponce", y:15 }, { x:"Malena Aguera", y:13 }, { x:"Renata Fedullo", y:12 }, { x:"Sofia D´antuono", y:4 }, { x:"Micaela Ponce", y:2 }, { x:"Pamela Maidana", y:2 }, { x:"Pablo Muga", y:1 }],
      "Otros": [{ x:"Tamara Migoya", y:22 }, { x:"Isabel Leal", y:20 }, { x:"Lujan Brandan", y:18 }, { x:"Luciana Bianco", y:13 }, { x:"Magali Sandoval", y:10 }, { x:"Greisnell Mejias", y:9 }, { x:"Franco Pedraza", y:9 }, { x:"Emanuel Mazueco", y:8 }, { x:"Brandon Oliva", y:8 }, { x:"Cecilia Montoya", y:7 }, { x:"Natalia Giorgi", y:5 }, { x:"Michelle Alvarez", y:5 }, { x:"Adriana Alvarez", y:5 }, { x:"Micaela Ponce", y:4 }, { x:"Pablo Muga", y:4 }],
    },
    oct25: {
      "total": [{ x:"Maria Gomez", y:23 }, { x:"Camila Fredes", y:22 }, { x:"Veronica Gonzalez", y:21 }, { x:"Natalia Giorgi", y:17 }, { x:"Tamara Migoya", y:13 }, { x:"Douglas Seprum", y:13 }, { x:"Lujan Brandan", y:11 }, { x:"Aylen Ponce", y:11 }, { x:"Camila Almeida", y:10 }, { x:"Brandon Oliva", y:9 }, { x:"Isabel Leal", y:8 }, { x:"Magali Sandoval", y:7 }, { x:"Renata Fedullo", y:6 }, { x:"Micaela Ponce", y:6 }, { x:"Luciana Bianco", y:5 }, { x:"Pablo Muga", y:5 }, { x:"Greisnell Mejias", y:4 }, { x:"Michelle Alvarez", y:3 }, { x:"Sofia D´antuono", y:3 }, { x:"Emanuel Mazueco", y:2 }, { x:"Marianella Yñiguez", y:2 }, { x:"Adriana Alvarez", y:2 }, { x:"Ronaldo Arguello", y:1 }, { x:"Ezequiel Acosta", y:1 }, { x:"Pablo Figueroa", y:1 }],
      "Agustín Sbampato": [{ x:"Tamara Migoya", y:12 }, { x:"Renata Fedullo", y:6 }, { x:"Michelle Alvarez", y:3 }, { x:"Ronaldo Arguello", y:1 }],
      "Gustavo Cabrera": [{ x:"Camila Fredes", y:22 }, { x:"Maria Gomez", y:22 }, { x:"Douglas Seprum", y:13 }, { x:"Camila Almeida", y:10 }, { x:"Marianella Yñiguez", y:2 }],
      "Marcelo Biurra": [{ x:"Veronica Gonzalez", y:21 }, { x:"Aylen Ponce", y:11 }, { x:"Micaela Ponce", y:6 }, { x:"Sofia D´antuono", y:3 }, { x:"Pablo Figueroa", y:1 }, { x:"Maria Gomez", y:1 }],
      "Otros": [{ x:"Natalia Giorgi", y:17 }, { x:"Lujan Brandan", y:11 }, { x:"Brandon Oliva", y:9 }, { x:"Isabel Leal", y:8 }, { x:"Magali Sandoval", y:7 }, { x:"Luciana Bianco", y:5 }, { x:"Pablo Muga", y:5 }, { x:"Greisnell Mejias", y:4 }, { x:"Emanuel Mazueco", y:2 }, { x:"Adriana Alvarez", y:2 }, { x:"Tamara Migoya", y:1 }, { x:"Ezequiel Acosta", y:1 }],
    },
    nov25: {
      "total": [{ x:"Isabel Leal", y:22 }, { x:"Renata Fedullo", y:12 }, { x:"Brian Melo", y:12 }, { x:"Aylen Ponce", y:9 }, { x:"Natalia Giorgi", y:8 }, { x:"Camila Fredes", y:8 }, { x:"Ronaldo Arguello", y:7 }, { x:"Malena Aguera", y:7 }, { x:"Brandon Oliva", y:6 }, { x:"Lujan Brandan", y:6 }, { x:"Tamara Migoya", y:5 }, { x:"Marianella Yñiguez", y:5 }, { x:"Camila Almeida", y:5 }, { x:"Maria Gomez", y:4 }, { x:"Franco Pedraza", y:4 }, { x:"Sofia D´antuono", y:4 }, { x:"Greisnell Mejias", y:3 }, { x:"Magali Sandoval", y:3 }, { x:"Veronica Gonzalez", y:3 }, { x:"Luciana Bianco", y:2 }, { x:"Emanuel Mazueco", y:2 }, { x:"Pablo Muga", y:2 }, { x:"Micaela Ponce", y:2 }, { x:"Douglas Seprum", y:1 }],
      "Agustín Sbampato": [{ x:"Renata Fedullo", y:12 }, { x:"Ronaldo Arguello", y:7 }, { x:"Brandon Oliva", y:6 }, { x:"Tamara Migoya", y:5 }],
      "Gustavo Cabrera": [{ x:"Camila Fredes", y:8 }, { x:"Marianella Yñiguez", y:5 }, { x:"Camila Almeida", y:5 }, { x:"Maria Gomez", y:4 }, { x:"Micaela Ponce", y:1 }, { x:"Douglas Seprum", y:1 }],
      "Marcelo Biurra": [{ x:"Aylen Ponce", y:9 }, { x:"Malena Aguera", y:7 }, { x:"Sofia D´antuono", y:4 }, { x:"Veronica Gonzalez", y:3 }, { x:"Micaela Ponce", y:1 }],
      "Otros": [{ x:"Isabel Leal", y:22 }, { x:"Brian Melo", y:12 }, { x:"Natalia Giorgi", y:8 }, { x:"Lujan Brandan", y:6 }, { x:"Franco Pedraza", y:4 }, { x:"Greisnell Mejias", y:3 }, { x:"Magali Sandoval", y:3 }, { x:"Luciana Bianco", y:2 }, { x:"Emanuel Mazueco", y:2 }, { x:"Pablo Muga", y:2 }],
    },
    dic25: {
      "total": [{ x:"Lujan Brandan", y:39 }, { x:"Ronaldo Arguello", y:28 }, { x:"Camila Almeida", y:27 }, { x:"Brian Melo", y:26 }, { x:"Michelle Alvarez", y:18 }, { x:"Tamara Migoya", y:17 }, { x:"Franco Pedraza", y:15 }, { x:"Sofia D´antuono", y:14 }, { x:"Brandon Oliva", y:13 }, { x:"Isabel Leal", y:13 }, { x:"Natalia Giorgi", y:12 }, { x:"Emanuel Mazueco", y:12 }, { x:"Camila Fredes", y:11 }, { x:"Marianella Yñiguez", y:8 }, { x:"Adriana Alvarez", y:8 }, { x:"Veronica Gonzalez", y:8 }, { x:"Pamela Maidana", y:8 }, { x:"Pablo Figueroa", y:8 }, { x:"Maria Gomez", y:7 }, { x:"Magali Sandoval", y:6 }, { x:"Ezequiel Acosta", y:4 }, { x:"Gabriela Ferreyra", y:4 }, { x:"Douglas Seprum", y:4 }, { x:"Greisnell Mejias", y:4 }, { x:"Malena Aguera", y:4 }, { x:"Aylen Ponce", y:3 }, { x:"Renata Fedullo", y:2 }, { x:"Luciana Bianco", y:2 }, { x:"Pablo Muga", y:1 }],
      "Agustín Sbampato": [{ x:"Ronaldo Arguello", y:28 }, { x:"Michelle Alvarez", y:18 }, { x:"Tamara Migoya", y:16 }, { x:"Brandon Oliva", y:13 }, { x:"Renata Fedullo", y:2 }, { x:"Brian Melo", y:1 }],
      "Gustavo Cabrera": [{ x:"Camila Almeida", y:27 }, { x:"Camila Fredes", y:10 }, { x:"Marianella Yñiguez", y:8 }, { x:"Maria Gomez", y:7 }, { x:"Douglas Seprum", y:4 }],
      "Marcelo Biurra": [{ x:"Sofia D´antuono", y:14 }, { x:"Veronica Gonzalez", y:8 }, { x:"Pamela Maidana", y:8 }, { x:"Pablo Figueroa", y:8 }, { x:"Malena Aguera", y:4 }, { x:"Aylen Ponce", y:3 }, { x:"Camila Fredes", y:1 }],
      "Otros": [{ x:"Lujan Brandan", y:39 }, { x:"Brian Melo", y:25 }, { x:"Franco Pedraza", y:15 }, { x:"Isabel Leal", y:13 }, { x:"Natalia Giorgi", y:12 }, { x:"Emanuel Mazueco", y:12 }, { x:"Adriana Alvarez", y:8 }, { x:"Magali Sandoval", y:6 }, { x:"Ezequiel Acosta", y:4 }, { x:"Gabriela Ferreyra", y:4 }, { x:"Greisnell Mejias", y:4 }, { x:"Luciana Bianco", y:2 }, { x:"Tamara Migoya", y:1 }, { x:"Pablo Muga", y:1 }],
    },
    ene26: {
      "total": [{ x:"Veronica Gonzalez", y:32 }, { x:"Camila Almeida", y:28 }, { x:"Lujan Brandan", y:22 }, { x:"Michelle Alvarez", y:17 }, { x:"Pamela Maidana", y:16 }, { x:"Marianella Yñiguez", y:16 }, { x:"Renata Fedullo", y:15 }, { x:"Brandon Oliva", y:12 }, { x:"Douglas Seprum", y:12 }, { x:"Pablo Figueroa", y:12 }, { x:"Giovanna Solerez", y:12 }, { x:"Maria Gomez", y:11 }, { x:"Ronaldo Arguello", y:10 }, { x:"Camila Fredes", y:10 }, { x:"Camila Carranza", y:9 }, { x:"Greisnell Mejias", y:7 }, { x:"Aylen Ponce", y:5 }, { x:"Sofia D´antuono", y:5 }, { x:"Tamara Migoya", y:4 }, { x:"Magali Sandoval", y:3 }, { x:"Brian Melo", y:3 }, { x:"Emanuel Mazueco", y:3 }, { x:"Pablo Muga", y:3 }, { x:"Agustina Sussi", y:3 }, { x:"Nahuel Sanchez", y:3 }, { x:"Malena Aguera", y:2 }, { x:"Ezequiel Acosta", y:2 }, { x:"Tomas Moreno", y:1 }, { x:"Isabel Leal", y:1 }, { x:"Franco Pedraza", y:1 }, { x:"Natalia Giorgi", y:1 }],
      "Agustín Sbampato": [{ x:"Michelle Alvarez", y:17 }, { x:"Lujan Brandan", y:10 }, { x:"Camila Carranza", y:9 }, { x:"Magali Sandoval", y:3 }, { x:"Tamara Migoya", y:2 }, { x:"Ronaldo Arguello", y:2 }, { x:"Tomas Moreno", y:1 }, { x:"Brandon Oliva", y:1 }],
      "Gustavo Cabrera": [{ x:"Marianella Yñiguez", y:16 }, { x:"Pamela Maidana", y:12 }, { x:"Brandon Oliva", y:11 }, { x:"Camila Fredes", y:10 }, { x:"Maria Gomez", y:7 }, { x:"Camila Almeida", y:4 }, { x:"Agustina Sussi", y:3 }, { x:"Douglas Seprum", y:3 }, { x:"Tamara Migoya", y:2 }],
      "Lucía Vélez": [{ x:"Pablo Figueroa", y:10 }, { x:"Pamela Maidana", y:3 }, { x:"Renata Fedullo", y:3 }, { x:"Pablo Muga", y:2 }, { x:"Malena Aguera", y:2 }],
      "Marcelo Biurra": [{ x:"Veronica Gonzalez", y:32 }, { x:"Camila Almeida", y:24 }, { x:"Renata Fedullo", y:12 }, { x:"Giovanna Solerez", y:12 }, { x:"Ronaldo Arguello", y:8 }, { x:"Aylen Ponce", y:5 }, { x:"Sofia D´antuono", y:5 }, { x:"Nahuel Sanchez", y:3 }, { x:"Pablo Figueroa", y:2 }, { x:"Pamela Maidana", y:1 }],
      "Otros": [{ x:"Lujan Brandan", y:12 }, { x:"Douglas Seprum", y:9 }, { x:"Greisnell Mejias", y:7 }, { x:"Maria Gomez", y:4 }, { x:"Brian Melo", y:3 }, { x:"Emanuel Mazueco", y:3 }, { x:"Ezequiel Acosta", y:2 }, { x:"Pablo Muga", y:1 }, { x:"Isabel Leal", y:1 }, { x:"Franco Pedraza", y:1 }, { x:"Natalia Giorgi", y:1 }],
    },
    feb26: {
      "total": [{ x:"Greisnell Mejias", y:26 }, { x:"Michelle Alvarez", y:25 }, { x:"Veronica Gonzalez", y:24 }, { x:"Ezequiel Acosta", y:15 }, { x:"Emanuel Mazueco", y:14 }, { x:"Agustina Sussi", y:14 }, { x:"Pamela Maidana", y:14 }, { x:"Ronaldo Arguello", y:14 }, { x:"Camila Almeida", y:13 }, { x:"Renata Fedullo", y:11 }, { x:"Tamara Migoya", y:8 }, { x:"Brandon Oliva", y:8 }, { x:"Marianella Yñiguez", y:7 }, { x:"Camila Carranza", y:6 }, { x:"Lujan Brandan", y:6 }, { x:"Nahuel Sanchez", y:5 }, { x:"Malena Aguera", y:4 }, { x:"Sofia D´antuono", y:4 }, { x:"Giovanna Solerez", y:4 }, { x:"Maria Gomez", y:4 }, { x:"Tomas Moreno", y:3 }, { x:"Pablo Muga", y:3 }, { x:"Pablo Figueroa", y:1 }, { x:"Gabriela Ferreyra", y:1 }],
      "Agustín Sbampato": [{ x:"Michelle Alvarez", y:25 }, { x:"Camila Carranza", y:6 }, { x:"Lujan Brandan", y:6 }, { x:"Tomas Moreno", y:3 }, { x:"Emanuel Mazueco", y:2 }],
      "Gustavo Cabrera": [{ x:"Agustina Sussi", y:14 }, { x:"Pamela Maidana", y:14 }, { x:"Tamara Migoya", y:8 }, { x:"Marianella Yñiguez", y:7 }, { x:"Brandon Oliva", y:7 }],
      "Lucía Vélez": [{ x:"Renata Fedullo", y:10 }, { x:"Malena Aguera", y:4 }, { x:"Pablo Muga", y:3 }, { x:"Pablo Figueroa", y:1 }],
      "Marcelo Biurra": [{ x:"Veronica Gonzalez", y:24 }, { x:"Ronaldo Arguello", y:14 }, { x:"Camila Almeida", y:13 }, { x:"Nahuel Sanchez", y:5 }, { x:"Sofia D´antuono", y:4 }, { x:"Giovanna Solerez", y:4 }, { x:"Renata Fedullo", y:1 }, { x:"Brandon Oliva", y:1 }],
      "Otros": [{ x:"Greisnell Mejias", y:26 }, { x:"Ezequiel Acosta", y:15 }, { x:"Emanuel Mazueco", y:12 }, { x:"Maria Gomez", y:4 }, { x:"Gabriela Ferreyra", y:1 }],
    },
    mar26: {
      "total": [{ x:"Michelle Alvarez", y:33 }, { x:"Ezequiel Acosta", y:28 }, { x:"Maria Gomez", y:27 }, { x:"Nahuel Sanchez", y:24 }, { x:"Pamela Maidana", y:22 }, { x:"Ronaldo Arguello", y:20 }, { x:"Veronica Gonzalez", y:19 }, { x:"Emanuel Mazueco", y:18 }, { x:"Gabriela Ferreyra", y:17 }, { x:"Lujan Brandan", y:14 }, { x:"Tomas Moreno", y:13 }, { x:"Camila Fredes", y:13 }, { x:"Renata Fedullo", y:12 }, { x:"Sofia D´antuono", y:11 }, { x:"Greisnell Mejias", y:11 }, { x:"Pablo Muga", y:10 }, { x:"Giovanna Solerez", y:10 }, { x:"Marianella Yñiguez", y:9 }, { x:"Pablo Figueroa", y:9 }, { x:"Malena Aguera", y:8 }, { x:"Magali Sandoval", y:5 }, { x:"Franco Pedraza", y:5 }, { x:"Camila Carranza", y:5 }, { x:"Douglas Seprum", y:5 }, { x:"Tamara Migoya", y:4 }],
      "Agustín Sbampato": [{ x:"Michelle Alvarez", y:32 }, { x:"Lujan Brandan", y:14 }, { x:"Tomas Moreno", y:13 }, { x:"Magali Sandoval", y:5 }, { x:"Franco Pedraza", y:5 }, { x:"Camila Carranza", y:5 }],
      "Gustavo Cabrera": [{ x:"Pamela Maidana", y:22 }, { x:"Camila Fredes", y:13 }, { x:"Marianella Yñiguez", y:9 }, { x:"Tamara Migoya", y:4 }],
      "Lucía Vélez": [{ x:"Renata Fedullo", y:12 }, { x:"Pablo Muga", y:10 }, { x:"Pablo Figueroa", y:9 }, { x:"Malena Aguera", y:8 }, { x:"Nahuel Sanchez", y:4 }],
      "Marcelo Biurra": [{ x:"Nahuel Sanchez", y:20 }, { x:"Ronaldo Arguello", y:20 }, { x:"Veronica Gonzalez", y:19 }, { x:"Sofia D´antuono", y:11 }, { x:"Giovanna Solerez", y:10 }],
      "Otros": [{ x:"Ezequiel Acosta", y:28 }, { x:"Maria Gomez", y:27 }, { x:"Emanuel Mazueco", y:18 }, { x:"Gabriela Ferreyra", y:17 }, { x:"Greisnell Mejias", y:11 }, { x:"Douglas Seprum", y:5 }, { x:"Michelle Alvarez", y:1 }],
    },
    abr26: {
      "total": [{ x:"Michelle Alvarez", y:24 }, { x:"Magali Sandoval", y:22 }, { x:"Veronica Gonzalez", y:22 }, { x:"Tamara Migoya", y:16 }, { x:"Camila Almeida", y:16 }, { x:"Ezequiel Acosta", y:15 }, { x:"Greisnell Mejias", y:15 }, { x:"Tomas Moreno", y:14 }, { x:"Renata Fedullo", y:14 }, { x:"Gabriela Ferreyra", y:14 }, { x:"Camila Carranza", y:13 }, { x:"Maria Gomez", y:13 }, { x:"Pablo Muga", y:12 }, { x:"Sofia D´antuono", y:11 }, { x:"Luciana Bianco", y:10 }, { x:"Ronaldo Arguello", y:9 }, { x:"Giovanna Solerez", y:9 }, { x:"Camila Fredes", y:8 }, { x:"Pamela Maidana", y:8 }, { x:"Marianella Yñiguez", y:7 }, { x:"Emanuel Mazueco", y:7 }, { x:"Lujan Brandan", y:4 }, { x:"Agustina Sussi", y:4 }, { x:"Nahuel Sanchez", y:4 }, { x:"Micaela Ponce", y:4 }, { x:"Melanie Pueblas", y:3 }, { x:"Malena Aguera", y:3 }, { x:"Douglas Seprum", y:2 }, { x:"Adriana Alvarez", y:1 }],
      "Agustín Sbampato": [{ x:"Michelle Alvarez", y:24 }, { x:"Magali Sandoval", y:22 }, { x:"Tomas Moreno", y:14 }, { x:"Camila Carranza", y:13 }, { x:"Lujan Brandan", y:4 }, { x:"Adriana Alvarez", y:1 }],
      "Gustavo Cabrera": [{ x:"Tamara Migoya", y:16 }, { x:"Camila Fredes", y:8 }, { x:"Pamela Maidana", y:8 }, { x:"Marianella Yñiguez", y:7 }, { x:"Agustina Sussi", y:4 }, { x:"Melanie Pueblas", y:3 }],
      "Lucía Vélez": [{ x:"Renata Fedullo", y:12 }, { x:"Pablo Muga", y:12 }, { x:"Malena Aguera", y:3 }, { x:"Nahuel Sanchez", y:2 }],
      "Marcelo Biurra": [{ x:"Veronica Gonzalez", y:22 }, { x:"Camila Almeida", y:16 }, { x:"Sofia D´antuono", y:11 }, { x:"Ronaldo Arguello", y:9 }, { x:"Giovanna Solerez", y:9 }, { x:"Micaela Ponce", y:4 }, { x:"Renata Fedullo", y:2 }, { x:"Nahuel Sanchez", y:2 }],
      "Otros": [{ x:"Ezequiel Acosta", y:15 }, { x:"Greisnell Mejias", y:15 }, { x:"Gabriela Ferreyra", y:14 }, { x:"Maria Gomez", y:13 }, { x:"Luciana Bianco", y:10 }, { x:"Emanuel Mazueco", y:7 }, { x:"Douglas Seprum", y:2 }],
    },
    may26: {
      "total": [{ x:"Douglas Seprum", y:25 }, { x:"Ronaldo Arguello", y:21 }, { x:"Magali Sandoval", y:18 }, { x:"Michelle Alvarez", y:17 }, { x:"Greisnell Mejias", y:17 }, { x:"Ezequiel Acosta", y:16 }, { x:"Veronica Gonzalez", y:16 }, { x:"Camila Carranza", y:15 }, { x:"Ariana Gomez", y:14 }, { x:"Pamela Maidana", y:13 }, { x:"Marianella Yñiguez", y:11 }, { x:"Camila Almeida", y:11 }, { x:"Agustina Sussi", y:9 }, { x:"Renata Fedullo", y:9 }, { x:"Gabriela Ferreyra", y:9 }, { x:"Emanuel Mazueco", y:8 }, { x:"Aylen Ponce", y:8 }, { x:"Sofia D´antuono", y:8 }, { x:"Cecilia Montoya", y:6 }, { x:"Luciana Bianco", y:6 }, { x:"Micaela Ponce", y:6 }, { x:"Tamara Migoya", y:5 }, { x:"Pablo Muga", y:5 }, { x:"Nahuel Sanchez", y:4 }, { x:"Adriana Alvarez", y:3 }, { x:"Lujan Brandan", y:3 }, { x:"Melanie Pueblas", y:3 }, { x:"Camila Fredes", y:3 }, { x:"Giovanna Solerez", y:3 }, { x:"Franco Pedraza", y:2 }, { x:"Tomas Moreno", y:1 }, { x:"Malena Aguera", y:1 }],
      "Agustín Sbampato": [{ x:"Magali Sandoval", y:18 }, { x:"Michelle Alvarez", y:17 }, { x:"Camila Carranza", y:15 }, { x:"Adriana Alvarez", y:3 }, { x:"Lujan Brandan", y:3 }, { x:"Franco Pedraza", y:2 }, { x:"Tomas Moreno", y:1 }],
      "Gustavo Cabrera": [{ x:"Pamela Maidana", y:13 }, { x:"Marianella Yñiguez", y:11 }, { x:"Agustina Sussi", y:9 }, { x:"Cecilia Montoya", y:6 }, { x:"Tamara Migoya", y:5 }, { x:"Melanie Pueblas", y:3 }, { x:"Camila Fredes", y:3 }],
      "Ivo Pisaniello": [{ x:"Douglas Seprum", y:21 }, { x:"Ariana Gomez", y:14 }, { x:"Ezequiel Acosta", y:11 }, { x:"Greisnell Mejias", y:9 }, { x:"Emanuel Mazueco", y:8 }, { x:"Luciana Bianco", y:6 }],
      "Lucía Vélez": [{ x:"Renata Fedullo", y:9 }, { x:"Pablo Muga", y:5 }, { x:"Nahuel Sanchez", y:4 }, { x:"Malena Aguera", y:1 }],
      "Marcelo Biurra": [{ x:"Ronaldo Arguello", y:21 }, { x:"Veronica Gonzalez", y:16 }, { x:"Camila Almeida", y:11 }, { x:"Aylen Ponce", y:8 }, { x:"Sofia D´antuono", y:8 }, { x:"Micaela Ponce", y:6 }, { x:"Giovanna Solerez", y:3 }],
      "Otros": [{ x:"Gabriela Ferreyra", y:9 }, { x:"Greisnell Mejias", y:8 }, { x:"Ezequiel Acosta", y:5 }, { x:"Douglas Seprum", y:4 }],
    },
    jun26: {
      "total": [{ x:"Michelle Alvarez", y:22 }, { x:"Douglas Seprum", y:18 }, { x:"Magali Sandoval", y:17 }, { x:"Emanuel Mazueco", y:15 }, { x:"Greisnell Mejias", y:15 }, { x:"Adriana Alvarez", y:13 }, { x:"Ezequiel Acosta", y:11 }, { x:"Veronica Gonzalez", y:11 }, { x:"Giovanna Solerez", y:10 }, { x:"Pamela Maidana", y:9 }, { x:"Nahuel Sanchez", y:9 }, { x:"Malena Aguera", y:9 }, { x:"Ariana Gomez", y:8 }, { x:"Tamara Migoya", y:6 }, { x:"Camila Almeida", y:6 }, { x:"Renata Fedullo", y:6 }, { x:"Ronaldo Arguello", y:6 }, { x:"Tomas Moreno", y:6 }, { x:"Camila Carranza", y:5 }, { x:"Lujan Brandan", y:5 }, { x:"Marianella Yñiguez", y:5 }, { x:"Melanie Pueblas", y:5 }, { x:"Pablo Muga", y:5 }, { x:"Micaela Ponce", y:4 }, { x:"Camila Fredes", y:3 }, { x:"Agustina Sussi", y:3 }, { x:"Luciana Bianco", y:3 }, { x:"Aylen Ponce", y:3 }, { x:"Franco Pedraza", y:1 }, { x:"Cecilia Montoya", y:1 }],
      "Agustín Sbampato": [{ x:"Michelle Alvarez", y:22 }, { x:"Magali Sandoval", y:16 }, { x:"Adriana Alvarez", y:11 }, { x:"Camila Carranza", y:5 }, { x:"Lujan Brandan", y:5 }, { x:"Franco Pedraza", y:1 }],
      "Gustavo Cabrera": [{ x:"Pamela Maidana", y:9 }, { x:"Tamara Migoya", y:6 }, { x:"Marianella Yñiguez", y:5 }, { x:"Melanie Pueblas", y:5 }, { x:"Camila Fredes", y:3 }, { x:"Agustina Sussi", y:3 }, { x:"Adriana Alvarez", y:2 }, { x:"Camila Almeida", y:2 }, { x:"Cecilia Montoya", y:1 }],
      "Ivo Pisaniello": [{ x:"Douglas Seprum", y:18 }, { x:"Emanuel Mazueco", y:15 }, { x:"Greisnell Mejias", y:15 }, { x:"Ezequiel Acosta", y:11 }, { x:"Ariana Gomez", y:8 }, { x:"Tomas Moreno", y:6 }, { x:"Luciana Bianco", y:3 }],
      "Lucía Vélez": [{ x:"Nahuel Sanchez", y:9 }, { x:"Malena Aguera", y:9 }, { x:"Renata Fedullo", y:6 }, { x:"Pablo Muga", y:5 }, { x:"Magali Sandoval", y:1 }],
      "Marcelo Biurra": [{ x:"Veronica Gonzalez", y:11 }, { x:"Giovanna Solerez", y:10 }, { x:"Ronaldo Arguello", y:6 }, { x:"Micaela Ponce", y:4 }, { x:"Camila Almeida", y:4 }, { x:"Aylen Ponce", y:3 }],
    },
    jul26: {
      "total": [{ x:"Tomas Moreno", y:23 }, { x:"Ezequiel Acosta", y:18 }, { x:"Greisnell Mejias", y:18 }, { x:"Camila Almeida", y:14 }, { x:"Ronaldo Arguello", y:13 }, { x:"Magali Sandoval", y:8 }, { x:"Pamela Maidana", y:7 }, { x:"Emanuel Mazueco", y:7 }, { x:"Camila Fredes", y:6 }, { x:"Veronica Gonzalez", y:6 }, { x:"Giovanna Solerez", y:6 }, { x:"Michelle Alvarez", y:5 }, { x:"Melanie Pueblas", y:5 }, { x:"Ariana Gomez", y:5 }, { x:"Lujan Brandan", y:4 }, { x:"Tamara Migoya", y:4 }, { x:"Douglas Seprum", y:4 }, { x:"Micaela Ponce", y:4 }, { x:"Adriana Alvarez", y:3 }, { x:"Franco Pedraza", y:3 }, { x:"Marianella Yñiguez", y:3 }, { x:"Aylen Ponce", y:3 }, { x:"Camila Carranza", y:2 }, { x:"Agustina Sussi", y:2 }, { x:"Renata Fedullo", y:2 }, { x:"Malena Aguera", y:2 }, { x:"Nahuel Sanchez", y:2 }, { x:"Pablo Muga", y:2 }, { x:"Cecilia Montoya", y:1 }],
      "Agustín Sbampato": [{ x:"Magali Sandoval", y:8 }, { x:"Michelle Alvarez", y:5 }, { x:"Lujan Brandan", y:4 }, { x:"Adriana Alvarez", y:3 }, { x:"Franco Pedraza", y:3 }, { x:"Camila Carranza", y:2 }],
      "Gustavo Cabrera": [{ x:"Pamela Maidana", y:7 }, { x:"Camila Fredes", y:6 }, { x:"Melanie Pueblas", y:5 }, { x:"Tamara Migoya", y:4 }, { x:"Marianella Yñiguez", y:3 }, { x:"Agustina Sussi", y:2 }, { x:"Cecilia Montoya", y:1 }],
      "Ivo Pisaniello": [{ x:"Tomas Moreno", y:23 }, { x:"Ezequiel Acosta", y:18 }, { x:"Greisnell Mejias", y:18 }, { x:"Emanuel Mazueco", y:7 }, { x:"Ariana Gomez", y:5 }, { x:"Douglas Seprum", y:4 }],
      "Lucía Vélez": [{ x:"Renata Fedullo", y:2 }, { x:"Malena Aguera", y:2 }, { x:"Nahuel Sanchez", y:2 }, { x:"Pablo Muga", y:2 }],
      "Marcelo Biurra": [{ x:"Camila Almeida", y:14 }, { x:"Ronaldo Arguello", y:13 }, { x:"Veronica Gonzalez", y:6 }, { x:"Giovanna Solerez", y:6 }, { x:"Micaela Ponce", y:4 }, { x:"Aylen Ponce", y:3 }],
    },
    ago26: {
      "total": [{ x:"Greisnell Mejias", y:18 }, { x:"Ronaldo Arguello", y:18 }, { x:"Adriana Alvarez", y:16 }, { x:"Tomas Moreno", y:16 }, { x:"Tamara Migoya", y:12 }, { x:"Pamela Maidana", y:11 }, { x:"Ezequiel Acosta", y:10 }, { x:"Camila Almeida", y:9 }, { x:"Cecilia Montoya", y:9 }, { x:"Marianella Yñiguez", y:9 }, { x:"Micaela Ponce", y:9 }, { x:"Veronica Gonzalez", y:9 }, { x:"Ariana Gomez", y:8 }, { x:"Lujan Brandan", y:8 }, { x:"Malena Aguera", y:7 }, { x:"Michelle Alvarez", y:7 }, { x:"Nahuel Sanchez", y:7 }, { x:"Camila Fredes", y:6 }, { x:"Douglas Seprum", y:6 }, { x:"Giovanna Solerez", y:6 }, { x:"Pablo Muga", y:5 }, { x:"Renata Fedullo", y:5 }, { x:"Agustina Sussi", y:4 }, { x:"Melanie Pueblas", y:4 }, { x:"Pamela Jimenez", y:3 }, { x:"Aylen Ponce", y:2 }, { x:"Camila Carranza", y:2 }, { x:"Lesley Dugarte", y:1 }, { x:"Magali Sandoval", y:1 }, { x:"Sofia D´antuono", y:1 }],
      "Agustín Sbampato": [{ x:"Adriana Alvarez", y:16 }, { x:"Lujan Brandan", y:8 }, { x:"Tamara Migoya", y:8 }, { x:"Michelle Alvarez", y:7 }, { x:"Camila Carranza", y:2 }, { x:"Magali Sandoval", y:1 }],
      "Gustavo Cabrera": [{ x:"Pamela Maidana", y:11 }, { x:"Cecilia Montoya", y:9 }, { x:"Marianella Yñiguez", y:9 }, { x:"Camila Fredes", y:6 }, { x:"Melanie Pueblas", y:4 }, { x:"Tamara Migoya", y:4 }, { x:"Pamela Jimenez", y:3 }, { x:"Agustina Sussi", y:2 }],
      "Sebastián Calderón": [{ x:"Greisnell Mejias", y:18 }, { x:"Tomas Moreno", y:16 }, { x:"Ezequiel Acosta", y:10 }, { x:"Ariana Gomez", y:8 }, { x:"Douglas Seprum", y:6 }, { x:"Lesley Dugarte", y:1 }],
      "Lucía Vélez": [{ x:"Malena Aguera", y:7 }, { x:"Nahuel Sanchez", y:7 }, { x:"Pablo Muga", y:5 }, { x:"Renata Fedullo", y:5 }, { x:"Agustina Sussi", y:2 }],
      "Marcelo Biurra": [{ x:"Ronaldo Arguello", y:18 }, { x:"Camila Almeida", y:9 }, { x:"Micaela Ponce", y:9 }, { x:"Veronica Gonzalez", y:9 }, { x:"Giovanna Solerez", y:6 }, { x:"Aylen Ponce", y:2 }, { x:"Sofia D´antuono", y:1 }],
    },
    sep26: {
      "total": [{ x:"Tamara Migoya", y:19 }, { x:"Giovanna Solerez", y:17 }, { x:"Ariana Gomez", y:11 }, { x:"Douglas Seprum", y:11 }, { x:"Marianella Yñiguez", y:9 }, { x:"Greisnell Mejias", y:6 }, { x:"Michelle Alvarez", y:6 }, { x:"Nahuel Sanchez", y:6 }, { x:"Camila Fredes", y:5 }, { x:"Ezequiel Acosta", y:5 }, { x:"Malena Aguera", y:5 }, { x:"Pamela Jimenez", y:5 }, { x:"Renata Fedullo", y:5 }, { x:"Ronaldo Arguello", y:5 }, { x:"Agustina Sussi", y:4 }, { x:"Pablo Muga", y:4 }, { x:"Pamela Maidana", y:4 }, { x:"Tomas Moreno", y:4 }, { x:"Lesley Dugarte", y:3 }, { x:"Mayra Basone", y:3 }, { x:"Adriana Alvarez", y:2 }, { x:"Magali Sandoval", y:2 }, { x:"Melanie Pueblas", y:2 }, { x:"Veronica Gonzalez", y:1 }],
      "Agustín Sbampato": [{ x:"Tamara Migoya", y:19 }, { x:"Michelle Alvarez", y:6 }, { x:"Adriana Alvarez", y:2 }, { x:"Magali Sandoval", y:2 }],
      "Gustavo Cabrera": [{ x:"Marianella Yñiguez", y:9 }, { x:"Pamela Jimenez", y:5 }, { x:"Pamela Maidana", y:4 }, { x:"Ronaldo Arguello", y:4 }, { x:"Camila Fredes", y:3 }, { x:"Melanie Pueblas", y:2 }],
      "Sebastián Calderón": [{ x:"Douglas Seprum", y:9 }, { x:"Greisnell Mejias", y:6 }, { x:"Ezequiel Acosta", y:4 }, { x:"Tomas Moreno", y:4 }, { x:"Lesley Dugarte", y:3 }, { x:"Pablo Muga", y:2 }],
      "Lucía Vélez": [{ x:"Ariana Gomez", y:11 }, { x:"Nahuel Sanchez", y:6 }, { x:"Malena Aguera", y:5 }, { x:"Renata Fedullo", y:5 }, { x:"Agustina Sussi", y:4 }, { x:"Camila Fredes", y:2 }, { x:"Douglas Seprum", y:2 }, { x:"Pablo Muga", y:2 }, { x:"Ezequiel Acosta", y:1 }],
      "Marcelo Biurra": [{ x:"Giovanna Solerez", y:17 }, { x:"Mayra Basone", y:3 }, { x:"Ronaldo Arguello", y:1 }, { x:"Veronica Gonzalez", y:1 }],
    },
    oct26: {
      "total": [{ x:"Giovanna Solerez", y:25 }, { x:"Ronaldo Arguello", y:21 }, { x:"Micaela Ponce", y:17 }, { x:"Tomas Moreno", y:9 }, { x:"Lesley Dugarte", y:8 }, { x:"Marianella Yñiguez", y:8 }, { x:"Camila Fredes", y:7 }, { x:"Mayra Basone", y:7 }, { x:"Pamela Jimenez", y:6 }, { x:"Veronica Gonzalez", y:6 }, { x:"Lujan Brandan", y:5 }, { x:"Pamela Maidana", y:3 }, { x:"Adriana Alvarez", y:2 }, { x:"Aylen Ponce", y:2 }, { x:"Camila Almeida", y:1 }, { x:"Melanie Pueblas", y:1 }, { x:"Tamara Migoya", y:1 }],
      "Agustín Sbampato": [{ x:"Lujan Brandan", y:5 }, { x:"Adriana Alvarez", y:2 }, { x:"Tamara Migoya", y:1 }],
      "Gustavo Cabrera": [{ x:"Marianella Yñiguez", y:8 }, { x:"Camila Fredes", y:7 }, { x:"Pamela Jimenez", y:6 }, { x:"Pamela Maidana", y:3 }, { x:"Melanie Pueblas", y:1 }],
      "Sebastián Calderón": [{ x:"Tomas Moreno", y:9 }, { x:"Lesley Dugarte", y:8 }],
      "Marcelo Biurra": [{ x:"Giovanna Solerez", y:25 }, { x:"Ronaldo Arguello", y:21 }, { x:"Micaela Ponce", y:17 }, { x:"Mayra Basone", y:7 }, { x:"Veronica Gonzalez", y:6 }, { x:"Aylen Ponce", y:2 }, { x:"Camila Almeida", y:1 }],
    },
    nov26: {
      "total": [{ x:"Greisnell Mejias", y:24 }, { x:"Ezequiel Acosta", y:15 }, { x:"Tomas Moreno", y:14 }, { x:"Lesley Dugarte", y:12 }, { x:"Camila Fredes", y:10 }, { x:"Pamela Maidana", y:10 }, { x:"Marianella Yñiguez", y:9 }, { x:"Micaela Ponce", y:9 }, { x:"Melanie Pueblas", y:8 }, { x:"Tamara Migoya", y:8 }, { x:"Douglas Seprum", y:7 }, { x:"Malena Aguera", y:7 }, { x:"Nahuel Sanchez", y:7 }, { x:"Camila Almeida", y:6 }, { x:"Pamela Jimenez", y:6 }, { x:"Renata Fedullo", y:6 }, { x:"Lujan Brandan", y:5 }, { x:"Ronaldo Arguello", y:3 }, { x:"Agustina Sussi", y:2 }, { x:"Ariana Gomez", y:2 }, { x:"Michelle Alvarez", y:2 }, { x:"Pablo Muga", y:2 }, { x:"Camila Carranza", y:1 }, { x:"Magali Sandoval", y:1 }, { x:"Veronica Gonzalez", y:1 }],
      "Agustín Sbampato": [{ x:"Tamara Migoya", y:8 }, { x:"Michelle Alvarez", y:2 }, { x:"Camila Carranza", y:1 }, { x:"Magali Sandoval", y:1 }],
      "Gustavo Cabrera": [{ x:"Camila Fredes", y:10 }, { x:"Pamela Maidana", y:10 }, { x:"Marianella Yñiguez", y:9 }, { x:"Melanie Pueblas", y:8 }, { x:"Pamela Jimenez", y:6 }],
      "Lucía Vélez": [{ x:"Malena Aguera", y:7 }, { x:"Nahuel Sanchez", y:7 }, { x:"Renata Fedullo", y:6 }, { x:"Agustina Sussi", y:2 }, { x:"Ariana Gomez", y:2 }, { x:"Pablo Muga", y:2 }],
      "Marcelo Biurra": [{ x:"Micaela Ponce", y:9 }, { x:"Camila Almeida", y:6 }, { x:"Lujan Brandan", y:5 }, { x:"Ronaldo Arguello", y:3 }, { x:"Veronica Gonzalez", y:1 }],
      "Sebastián Calderón": [{ x:"Greisnell Mejias", y:24 }, { x:"Ezequiel Acosta", y:15 }, { x:"Tomas Moreno", y:14 }, { x:"Lesley Dugarte", y:12 }, { x:"Douglas Seprum", y:7 }],
    },
  },
  extremas: {
    may25: {
      "total": [{ x:"Yamila Lugo", y:7 }, { x:"Adriana Ibarra", y:7 }, { x:"Salome Rodriguez", y:6 }, { x:"Mariano Artigue", y:6 }, { x:"Marisol Ayala", y:6 }, { x:"Monica Batista", y:4 }, { x:"Kevin Zarate", y:4 }, { x:"Fernando Buosi", y:4 }, { x:"Juan Pereyra", y:2 }, { x:"Gustavo Gomez", y:2 }],
      "Facundo Aramburo": [{ x:"Yamila Lugo", y:7 }, { x:"Adriana Ibarra", y:7 }, { x:"Salome Rodriguez", y:5 }, { x:"Monica Batista", y:4 }, { x:"Kevin Zarate", y:4 }],
      "Federico Gómez": [{ x:"Mariano Artigue", y:6 }, { x:"Marisol Ayala", y:6 }, { x:"Fernando Buosi", y:4 }, { x:"Juan Pereyra", y:2 }, { x:"Gustavo Gomez", y:2 }],
      "Gustavo Gómez": [{ x:"Salome Rodriguez", y:1 }],
    },
    jun25: {
      "total": [{ x:"Fernando Buosi", y:20 }, { x:"Yamila Lugo", y:19 }, { x:"Juan Pereyra", y:17 }, { x:"Adriana Ibarra", y:16 }, { x:"Kevin Zarate", y:11 }, { x:"Salome Rodriguez", y:10 }, { x:"Marisol Ayala", y:10 }, { x:"Monica Batista", y:8 }, { x:"Gustavo Gomez", y:8 }, { x:"Mariano Artigue", y:3 }, { x:"Mayra Agmatt", y:1 }, { x:"Adriana Alvarez", y:1 }],
      "Facundo Aramburo": [{ x:"Yamila Lugo", y:19 }, { x:"Adriana Ibarra", y:16 }, { x:"Kevin Zarate", y:11 }, { x:"Salome Rodriguez", y:10 }, { x:"Monica Batista", y:8 }, { x:"Mayra Agmatt", y:1 }, { x:"Adriana Alvarez", y:1 }],
      "Federico Gómez": [{ x:"Fernando Buosi", y:20 }, { x:"Juan Pereyra", y:17 }, { x:"Marisol Ayala", y:10 }, { x:"Gustavo Gomez", y:8 }, { x:"Mariano Artigue", y:3 }],
    },
    jul25: {
      "total": [{ x:"Mariano Artigue", y:37 }, { x:"Yamila Lugo", y:36 }, { x:"Monica Batista", y:28 }, { x:"Marisol Ayala", y:26 }, { x:"Adriana Ibarra", y:22 }, { x:"Juan Pereyra", y:15 }, { x:"Kevin Zarate", y:14 }, { x:"Salome Rodriguez", y:13 }, { x:"Fernando Buosi", y:9 }, { x:"Gustavo Gomez", y:7 }],
      "Facundo Aramburo": [{ x:"Yamila Lugo", y:36 }, { x:"Monica Batista", y:28 }, { x:"Adriana Ibarra", y:22 }, { x:"Kevin Zarate", y:14 }, { x:"Salome Rodriguez", y:12 }, { x:"Fernando Buosi", y:1 }],
      "Federico Gómez": [{ x:"Mariano Artigue", y:37 }, { x:"Marisol Ayala", y:26 }, { x:"Juan Pereyra", y:15 }, { x:"Fernando Buosi", y:8 }, { x:"Gustavo Gomez", y:7 }, { x:"Salome Rodriguez", y:1 }],
    },
    ago25: {
      "total": [{ x:"Monica Batista", y:37 }, { x:"Juan Pereyra", y:35 }, { x:"Adriana Ibarra", y:33 }, { x:"Yamila Lugo", y:27 }, { x:"Mariano Artigue", y:26 }, { x:"Salome Rodriguez", y:19 }, { x:"Fernando Buosi", y:19 }, { x:"Gustavo Gomez", y:19 }, { x:"Marisol Ayala", y:12 }, { x:"Kevin Zarate", y:5 }],
      "Facundo Aramburo": [{ x:"Monica Batista", y:37 }, { x:"Adriana Ibarra", y:33 }, { x:"Yamila Lugo", y:27 }, { x:"Salome Rodriguez", y:19 }, { x:"Kevin Zarate", y:5 }],
      "Federico Gómez": [{ x:"Juan Pereyra", y:35 }, { x:"Mariano Artigue", y:26 }, { x:"Fernando Buosi", y:19 }, { x:"Gustavo Gomez", y:19 }, { x:"Marisol Ayala", y:12 }],
    },
    sep25: {
      "total": [{ x:"Fernando Buosi", y:40 }, { x:"Monica Batista", y:23 }, { x:"Adriana Ibarra", y:21 }, { x:"Salome Rodriguez", y:20 }, { x:"Gustavo Gomez", y:18 }, { x:"Kevin Zarate", y:17 }, { x:"Yamila Lugo", y:13 }, { x:"Juan Pereyra", y:13 }, { x:"Mariano Artigue", y:8 }, { x:"Facundo Gimenez", y:5 }, { x:"Jaquelina Polo", y:4 }],
      "Facundo Aramburo": [{ x:"Monica Batista", y:23 }, { x:"Adriana Ibarra", y:21 }, { x:"Salome Rodriguez", y:20 }, { x:"Kevin Zarate", y:17 }, { x:"Yamila Lugo", y:13 }],
      "Federico Gómez": [{ x:"Fernando Buosi", y:40 }, { x:"Gustavo Gomez", y:18 }, { x:"Juan Pereyra", y:13 }, { x:"Mariano Artigue", y:8 }, { x:"Facundo Gimenez", y:5 }, { x:"Jaquelina Polo", y:4 }],
    },
    oct25: {
      "total": [{ x:"Kevin Zarate", y:33 }, { x:"Monica Batista", y:27 }, { x:"Adriana Ibarra", y:15 }, { x:"Gustavo Gomez", y:12 }, { x:"Fernando Buosi", y:8 }, { x:"Juan Pereyra", y:8 }, { x:"Facundo Gimenez", y:5 }, { x:"Jaquelina Polo", y:5 }, { x:"Salome Rodriguez", y:3 }, { x:"Yamila Lugo", y:3 }, { x:"Mariano Artigue", y:1 }],
      "Facundo Aramburo": [{ x:"Kevin Zarate", y:33 }, { x:"Monica Batista", y:27 }, { x:"Adriana Ibarra", y:15 }, { x:"Salome Rodriguez", y:3 }, { x:"Yamila Lugo", y:3 }, { x:"Gustavo Gomez", y:1 }],
      "Federico Gómez": [{ x:"Gustavo Gomez", y:11 }, { x:"Fernando Buosi", y:8 }, { x:"Juan Pereyra", y:8 }, { x:"Facundo Gimenez", y:5 }, { x:"Jaquelina Polo", y:5 }, { x:"Mariano Artigue", y:1 }],
    },
    nov25: {
      "total": [{ x:"Monica Batista", y:20 }, { x:"Kevin Zarate", y:19 }, { x:"Adriana Ibarra", y:7 }, { x:"Juan Pereyra", y:4 }, { x:"Salome Rodriguez", y:3 }, { x:"Jaquelina Polo", y:3 }, { x:"Gustavo Gomez", y:3 }, { x:"Fernando Buosi", y:3 }, { x:"Yamila Lugo", y:1 }, { x:"Mariano Artigue", y:1 }],
      "Facundo Aramburo": [{ x:"Monica Batista", y:20 }, { x:"Kevin Zarate", y:19 }, { x:"Adriana Ibarra", y:7 }, { x:"Salome Rodriguez", y:3 }, { x:"Yamila Lugo", y:1 }],
      "Federico Gómez": [{ x:"Juan Pereyra", y:4 }, { x:"Jaquelina Polo", y:3 }, { x:"Gustavo Gomez", y:3 }, { x:"Fernando Buosi", y:3 }, { x:"Mariano Artigue", y:1 }],
    },
    dic25: {
      "total": [{ x:"Adriana Ibarra", y:89 }, { x:"Yamila Lugo", y:63 }, { x:"Kevin Zarate", y:52 }, { x:"Monica Batista", y:45 }, { x:"Roxana Gorosito", y:40 }, { x:"Jaquelina Polo", y:24 }, { x:"Juan Pereyra", y:20 }, { x:"Salome Rodriguez", y:18 }, { x:"Mariano Artigue", y:14 }, { x:"Facundo Gimenez", y:12 }, { x:"Fernando Buosi", y:9 }, { x:"Gustavo Gomez", y:2 }],
      "Facundo Aramburo": [{ x:"Adriana Ibarra", y:89 }, { x:"Yamila Lugo", y:63 }, { x:"Kevin Zarate", y:52 }, { x:"Monica Batista", y:28 }, { x:"Salome Rodriguez", y:18 }],
      "Federico Gómez": [{ x:"Juan Pereyra", y:20 }, { x:"Jaquelina Polo", y:18 }, { x:"Mariano Artigue", y:14 }, { x:"Facundo Gimenez", y:12 }, { x:"Fernando Buosi", y:9 }, { x:"Roxana Gorosito", y:4 }, { x:"Gustavo Gomez", y:2 }],
      "Gustavo Gómez": [{ x:"Roxana Gorosito", y:36 }, { x:"Monica Batista", y:17 }, { x:"Jaquelina Polo", y:6 }],
    },
    ene26: {
      "total": [{ x:"Adriana Ibarra", y:42 }, { x:"Salome Rodriguez", y:37 }, { x:"Roxana Gorosito", y:36 }, { x:"Mariano Artigue", y:27 }, { x:"Fernando Buosi", y:19 }, { x:"Jaquelina Polo", y:15 }, { x:"Facundo Gimenez", y:12 }, { x:"Juan Pereyra", y:10 }, { x:"Kevin Zarate", y:8 }, { x:"Monica Batista", y:8 }, { x:"Mayra Agmatt", y:6 }],
      "Facundo Aramburo": [{ x:"Adriana Ibarra", y:42 }, { x:"Salome Rodriguez", y:37 }, { x:"Kevin Zarate", y:8 }, { x:"Mayra Agmatt", y:6 }],
      "Federico Gómez": [{ x:"Mariano Artigue", y:27 }, { x:"Fernando Buosi", y:19 }, { x:"Jaquelina Polo", y:14 }, { x:"Facundo Gimenez", y:12 }, { x:"Juan Pereyra", y:10 }],
      "Gustavo Gómez": [{ x:"Roxana Gorosito", y:36 }, { x:"Monica Batista", y:8 }, { x:"Jaquelina Polo", y:1 }],
    },
    feb26: {
      "total": [{ x:"Salome Rodriguez", y:47 }, { x:"Yamila Lugo", y:26 }, { x:"Monica Batista", y:15 }, { x:"Juan Pereyra", y:13 }, { x:"Mayra Agmatt", y:12 }, { x:"Fernando Buosi", y:10 }, { x:"Facundo Gimenez", y:9 }, { x:"Mariano Artigue", y:9 }, { x:"Roxana Gorosito", y:9 }, { x:"Adriana Ibarra", y:5 }, { x:"Jaquelina Polo", y:5 }],
      "Facundo Aramburo": [{ x:"Salome Rodriguez", y:47 }, { x:"Yamila Lugo", y:26 }, { x:"Mayra Agmatt", y:12 }, { x:"Adriana Ibarra", y:5 }],
      "Federico Gómez": [{ x:"Juan Pereyra", y:13 }, { x:"Fernando Buosi", y:10 }, { x:"Facundo Gimenez", y:9 }, { x:"Mariano Artigue", y:9 }, { x:"Jaquelina Polo", y:5 }],
      "Gustavo Gómez": [{ x:"Monica Batista", y:15 }, { x:"Roxana Gorosito", y:9 }],
    },
    mar26: {
      "total": [{ x:"Roxana Gorosito", y:64 }, { x:"Salome Rodriguez", y:40 }, { x:"Fernando Buosi", y:39 }, { x:"Monica Batista", y:31 }, { x:"Mayra Agmatt", y:29 }, { x:"Jaquelina Polo", y:25 }, { x:"Yamila Lugo", y:21 }, { x:"Mariano Artigue", y:14 }, { x:"Facundo Gimenez", y:12 }, { x:"Juan Pereyra", y:9 }, { x:"Adriana Ibarra", y:5 }],
      "Facundo Aramburo": [{ x:"Salome Rodriguez", y:40 }, { x:"Mayra Agmatt", y:29 }, { x:"Yamila Lugo", y:21 }, { x:"Roxana Gorosito", y:11 }, { x:"Adriana Ibarra", y:5 }],
      "Federico Gómez": [{ x:"Fernando Buosi", y:39 }, { x:"Jaquelina Polo", y:25 }, { x:"Mariano Artigue", y:14 }, { x:"Facundo Gimenez", y:12 }, { x:"Juan Pereyra", y:9 }],
      "Gustavo Gómez": [{ x:"Roxana Gorosito", y:53 }, { x:"Monica Batista", y:31 }],
    },
    abr26: {
      "total": [{ x:"Mayra Agmatt", y:32 }, { x:"Salome Rodriguez", y:24 }, { x:"Monica Batista", y:22 }, { x:"Fernando Buosi", y:21 }, { x:"Roxana Gorosito", y:20 }, { x:"Yamila Lugo", y:18 }, { x:"Jaquelina Polo", y:15 }, { x:"Mariano Artigue", y:14 }, { x:"Juan Pereyra", y:7 }, { x:"Facundo Gimenez", y:7 }, { x:"Adriana Ibarra", y:3 }],
      "Facundo Aramburo": [{ x:"Mayra Agmatt", y:32 }, { x:"Salome Rodriguez", y:24 }, { x:"Yamila Lugo", y:18 }, { x:"Adriana Ibarra", y:3 }],
      "Federico Gómez": [{ x:"Fernando Buosi", y:21 }, { x:"Jaquelina Polo", y:15 }, { x:"Mariano Artigue", y:14 }, { x:"Juan Pereyra", y:7 }, { x:"Facundo Gimenez", y:7 }],
      "Gustavo Gómez": [{ x:"Monica Batista", y:22 }, { x:"Roxana Gorosito", y:20 }],
    },
    may26: {
      "total": [{ x:"Yamila Lugo", y:39 }, { x:"Mayra Agmatt", y:32 }, { x:"Jaquelina Polo", y:25 }, { x:"Fernando Buosi", y:24 }, { x:"Roxana Gorosito", y:22 }, { x:"Salome Rodriguez", y:19 }, { x:"Facundo Gimenez", y:13 }, { x:"Marianella Mazzeo", y:11 }, { x:"Lautaro Tesi", y:10 }, { x:"Adriana Ibarra", y:9 }, { x:"Juan Pereyra", y:8 }, { x:"Mariano Artigue", y:4 }, { x:"Monica Batista", y:4 }],
      "Facundo Aramburo": [{ x:"Yamila Lugo", y:39 }, { x:"Mayra Agmatt", y:32 }, { x:"Salome Rodriguez", y:18 }, { x:"Marianella Mazzeo", y:11 }, { x:"Adriana Ibarra", y:9 }],
      "Federico Gómez": [{ x:"Jaquelina Polo", y:25 }, { x:"Fernando Buosi", y:24 }, { x:"Facundo Gimenez", y:13 }, { x:"Juan Pereyra", y:8 }, { x:"Mariano Artigue", y:4 }],
      "Gustavo Gómez": [{ x:"Roxana Gorosito", y:22 }, { x:"Lautaro Tesi", y:10 }, { x:"Monica Batista", y:4 }, { x:"Salome Rodriguez", y:1 }],
    },
    jun26: {
      "total": [{ x:"Mariano Artigue", y:33 }, { x:"Monica Batista", y:28 }, { x:"Mayra Agmatt", y:25 }, { x:"Juan Pereyra", y:22 }, { x:"Facundo Gimenez", y:17 }, { x:"Roxana Gorosito", y:17 }, { x:"Adriana Ibarra", y:16 }, { x:"Jaquelina Polo", y:12 }, { x:"Yamila Lugo", y:11 }, { x:"Fernando Buosi", y:10 }, { x:"Marianella Mazzeo", y:9 }, { x:"Salome Rodriguez", y:9 }, { x:"Lautaro Tesi", y:7 }],
      "Facundo Aramburo": [{ x:"Mayra Agmatt", y:25 }, { x:"Adriana Ibarra", y:16 }, { x:"Yamila Lugo", y:11 }, { x:"Marianella Mazzeo", y:9 }, { x:"Jaquelina Polo", y:2 }],
      "Federico Gómez": [{ x:"Mariano Artigue", y:33 }, { x:"Juan Pereyra", y:22 }, { x:"Facundo Gimenez", y:17 }, { x:"Jaquelina Polo", y:10 }, { x:"Fernando Buosi", y:10 }, { x:"Salome Rodriguez", y:1 }],
      "Gustavo Gómez": [{ x:"Monica Batista", y:28 }, { x:"Roxana Gorosito", y:17 }, { x:"Salome Rodriguez", y:8 }, { x:"Lautaro Tesi", y:7 }],
    },
    jul26: {
      "total": [{ x:"Salome Rodriguez", y:37 }, { x:"Roxana Gorosito", y:36 }, { x:"Mariano Artigue", y:22 }, { x:"Monica Batista", y:22 }, { x:"Yamila Lugo", y:19 }, { x:"Mayra Agmatt", y:14 }, { x:"Juan Pereyra", y:14 }, { x:"Facundo Gimenez", y:12 }, { x:"Fernando Buosi", y:12 }, { x:"Marianella Mazzeo", y:11 }, { x:"Adriana Ibarra", y:10 }, { x:"Lautaro Tesi", y:8 }, { x:"Jaquelina Polo", y:6 }],
      "Facundo Aramburo": [{ x:"Yamila Lugo", y:19 }, { x:"Mayra Agmatt", y:14 }, { x:"Marianella Mazzeo", y:11 }, { x:"Adriana Ibarra", y:10 }],
      "Federico Gómez": [{ x:"Mariano Artigue", y:22 }, { x:"Juan Pereyra", y:14 }, { x:"Facundo Gimenez", y:12 }, { x:"Fernando Buosi", y:12 }, { x:"Jaquelina Polo", y:6 }],
      "Gustavo Gómez": [{ x:"Salome Rodriguez", y:37 }, { x:"Roxana Gorosito", y:36 }, { x:"Monica Batista", y:22 }, { x:"Lautaro Tesi", y:8 }],
    },
    ago26: {
      "total": [{ x:"Adriana Ibarra", y:38 }, { x:"Yamila Lugo", y:27 }, { x:"Salome Rodriguez", y:25 }, { x:"Roxana Gorosito", y:20 }, { x:"Fernando Buosi", y:17 }, { x:"Jaquelina Polo", y:17 }, { x:"Mayra Agmatt", y:17 }, { x:"Monica Batista", y:17 }, { x:"Juan Pereyra", y:13 }, { x:"Marianella Mazzeo", y:13 }, { x:"Facundo Gimenez", y:12 }, { x:"Mariano Artigue", y:10 }, { x:"Lautaro Tesi", y:2 }],
      "Facundo Aramburo": [{ x:"Adriana Ibarra", y:38 }, { x:"Yamila Lugo", y:27 }, { x:"Mayra Agmatt", y:17 }, { x:"Marianella Mazzeo", y:12 }, { x:"Salome Rodriguez", y:9 }],
      "Federico Gómez": [{ x:"Fernando Buosi", y:17 }, { x:"Jaquelina Polo", y:17 }, { x:"Juan Pereyra", y:13 }, { x:"Facundo Gimenez", y:12 }, { x:"Mariano Artigue", y:10 }, { x:"Marianella Mazzeo", y:1 }],
      "Gustavo Gómez": [{ x:"Roxana Gorosito", y:20 }, { x:"Monica Batista", y:17 }, { x:"Salome Rodriguez", y:16 }, { x:"Lautaro Tesi", y:2 }],
    },
    sep26: {
      "total": [{ x:"Jaquelina Polo", y:28 }, { x:"Salome Rodriguez", y:24 }, { x:"Monica Batista", y:21 }, { x:"Fernando Buosi", y:17 }, { x:"Yamila Lugo", y:15 }, { x:"Adriana Ibarra", y:11 }, { x:"Roxana Gorosito", y:8 }, { x:"Juan Pereyra", y:7 }, { x:"Mayra Agmatt", y:6 }, { x:"Facundo Gimenez", y:5 }, { x:"Lautaro Tesi", y:3 }, { x:"Marianella Mazzeo", y:2 }, { x:"Mariano Artigue", y:2 }],
      "Facundo Aramburo": [{ x:"Yamila Lugo", y:15 }, { x:"Adriana Ibarra", y:11 }, { x:"Mayra Agmatt", y:6 }, { x:"Marianella Mazzeo", y:2 }],
      "Federico Gómez": [{ x:"Jaquelina Polo", y:28 }, { x:"Fernando Buosi", y:17 }, { x:"Juan Pereyra", y:7 }, { x:"Facundo Gimenez", y:5 }, { x:"Mariano Artigue", y:2 }],
      "Gustavo Gómez": [{ x:"Salome Rodriguez", y:24 }, { x:"Monica Batista", y:21 }, { x:"Roxana Gorosito", y:8 }, { x:"Lautaro Tesi", y:3 }],
    },
    oct26: {
      "total": [{ x:"Salome Rodriguez", y:23 }, { x:"Facundo Gimenez", y:20 }, { x:"Monica Batista", y:17 }, { x:"Roxana Gorosito", y:16 }, { x:"Yamila Lugo", y:16 }, { x:"Lautaro Tesi", y:15 }, { x:"Adriana Ibarra", y:13 }, { x:"Jaquelina Polo", y:13 }, { x:"Juan Pereyra", y:12 }, { x:"Marianella Mazzeo", y:8 }, { x:"Mariano Artigue", y:8 }, { x:"Mayra Agmatt", y:6 }, { x:"Fernando Buosi", y:3 }],
      "Facundo Aramburo": [{ x:"Yamila Lugo", y:16 }, { x:"Adriana Ibarra", y:13 }, { x:"Marianella Mazzeo", y:8 }, { x:"Mayra Agmatt", y:6 }],
      "Federico Gómez": [{ x:"Facundo Gimenez", y:20 }, { x:"Jaquelina Polo", y:13 }, { x:"Juan Pereyra", y:12 }, { x:"Mariano Artigue", y:8 }, { x:"Fernando Buosi", y:3 }],
      "Gustavo Gómez": [{ x:"Salome Rodriguez", y:23 }, { x:"Monica Batista", y:17 }, { x:"Roxana Gorosito", y:16 }, { x:"Lautaro Tesi", y:15 }],
    },
    nov26: {
      "total": [{ x:"Salome Rodriguez", y:36 }, { x:"Yamila Lugo", y:21 }, { x:"Adriana Ibarra", y:19 }, { x:"Roxana Gorosito", y:19 }, { x:"Facundo Gimenez", y:16 }, { x:"Monica Batista", y:15 }, { x:"Marianella Mazzeo", y:14 }, { x:"Fernando Buosi", y:13 }, { x:"Lautaro Tesi", y:13 }, { x:"Mariano Artigue", y:13 }, { x:"Jaquelina Polo", y:12 }, { x:"Mayra Agmatt", y:12 }, { x:"Juan Pereyra", y:10 }],
      "Facundo Aramburo": [{ x:"Yamila Lugo", y:21 }, { x:"Adriana Ibarra", y:19 }, { x:"Marianella Mazzeo", y:14 }, { x:"Mayra Agmatt", y:12 }],
      "Federico Gómez": [{ x:"Facundo Gimenez", y:16 }, { x:"Fernando Buosi", y:13 }, { x:"Mariano Artigue", y:13 }, { x:"Jaquelina Polo", y:12 }, { x:"Juan Pereyra", y:10 }],
      "Gustavo Gómez": [{ x:"Salome Rodriguez", y:36 }, { x:"Roxana Gorosito", y:19 }, { x:"Monica Batista", y:15 }, { x:"Lautaro Tesi", y:13 }],
    },
  },
};

// Altas por LOCAL, COMPLETO por mes y por gerencia (misma estructura que ZONALES_FULL).
// Fuente: informe_anual_drive (columna LOCAL). El front calcula el Top 5 en vivo.
window.LOCALES_FULL = {
  sabores: {
    may25: {
      "total": [{ x:"Maschwitz", y:11 }, { x:"San Justo 3", y:8 }, { x:"Villa Ballester 2", y:8 }, { x:"Benavidez", y:7 }, { x:"Corrientes 1", y:7 }, { x:"Tapiales", y:7 }, { x:"Caseros 1", y:6 }, { x:"Cruce Castelar", y:6 }, { x:"Flores 1", y:6 }, { x:"San Justo 2", y:6 }, { x:"Corrientes 2", y:5 }, { x:"Munro", y:5 }, { x:"Rosario 1", y:5 }, { x:"Rosario 2", y:5 }, { x:"Villa Urquiza", y:5 }, { x:"Boulogne", y:4 }, { x:"Caballito 1", y:4 }, { x:"Caseros 2", y:4 }, { x:"Haedo", y:4 }, { x:"Laferrere 1", y:4 }, { x:"Lavalle 1", y:4 }, { x:"Lomas De Zamora 3", y:4 }, { x:"Mar Del Plata 2", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"Pilar 2", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"San Isidro 1", y:4 }, { x:"San Justo 1", y:4 }, { x:"San Martin 1", y:4 }, { x:"San Martin 2", y:4 }, { x:"Williams Morris", y:4 }, { x:"Bella Vista", y:3 }, { x:"Boedo", y:3 }, { x:"Claypole", y:3 }, { x:"El Palomar", y:3 }, { x:"Glew", y:3 }, { x:"Jose C Paz 2", y:3 }, { x:"Liniers 2", y:3 }, { x:"Lomas De Zamora 4", y:3 }, { x:"Mar Del Plata 1", y:3 }, { x:"Mar Del Plata 4", y:3 }, { x:"Merlo 3", y:3 }, { x:"Moreno 1", y:3 }, { x:"Moreno 2", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"San Miguel 2", y:3 }, { x:"San Miguel 3", y:3 }, { x:"Virreyes", y:3 }, { x:"Banfield", y:2 }, { x:"Belgrano", y:2 }, { x:"Berazategui 1", y:2 }, { x:"Corrientes 3", y:2 }, { x:"Del Viso", y:2 }, { x:"Escobar 1", y:2 }, { x:"Gerli", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Jose C Paz 1", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Lomas De Zamora 2", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Luján", y:2 }, { x:"Moron 5", y:2 }, { x:"Pacheco 1", y:2 }, { x:"Padua", y:2 }, { x:"Pilar 1", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"San Isidro 2", y:2 }, { x:"San Miguel 1", y:2 }, { x:"San Nicolas", y:2 }, { x:"Solano", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Tristan Suarez", y:2 }, { x:"Wilde", y:2 }, { x:"El Jaguel", y:1 }, { x:"Florida", y:1 }, { x:"Grand Bourg", y:1 }, { x:"La Plata 2", y:1 }, { x:"La Plata 3", y:1 }, { x:"Lanus 2", y:1 }, { x:"Lanus 3", y:1 }, { x:"Liniers 1", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Maquinista Savio", y:1 }, { x:"Merlo 1", y:1 }, { x:"Moreno 3", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Moron 3", y:1 }, { x:"Pompeya", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"Quilmes 2", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Ramos Mejia 3", y:1 }, { x:"Tigre", y:1 }, { x:"Tucuman", y:1 }, { x:"Vicente Lopez", y:1 }],
      "Gustavo Cabrera": [{ x:"Maschwitz", y:11 }, { x:"Benavidez", y:7 }, { x:"Corrientes 1", y:7 }, { x:"Flores 1", y:6 }, { x:"Corrientes 2", y:5 }, { x:"Lavalle 1", y:4 }, { x:"San Isidro 1", y:4 }, { x:"Boedo", y:3 }, { x:"Virreyes", y:3 }, { x:"Corrientes 3", y:2 }, { x:"Pacheco 1", y:2 }, { x:"San Isidro 2", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Escobar 1", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Maquinista Savio", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"Tigre", y:1 }, { x:"Tucuman", y:1 }],
      "Marcelo Biurra": [{ x:"Villa Ballester 2", y:8 }, { x:"Caseros 1", y:6 }, { x:"Cruce Castelar", y:6 }, { x:"Munro", y:5 }, { x:"Rosario 1", y:5 }, { x:"Rosario 2", y:5 }, { x:"Boulogne", y:4 }, { x:"Caseros 2", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"San Martin 1", y:4 }, { x:"San Martin 2", y:4 }, { x:"Williams Morris", y:4 }, { x:"Bella Vista", y:3 }, { x:"El Palomar", y:3 }, { x:"Merlo 3", y:3 }, { x:"Hurlingham 1", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Moron 5", y:2 }, { x:"Padua", y:2 }, { x:"San Nicolas", y:2 }, { x:"Florida", y:1 }, { x:"Merlo 1", y:1 }],
      "Otros": [{ x:"San Justo 3", y:8 }, { x:"Tapiales", y:7 }, { x:"San Justo 2", y:6 }, { x:"Villa Urquiza", y:5 }, { x:"Caballito 1", y:4 }, { x:"Haedo", y:4 }, { x:"Laferrere 1", y:4 }, { x:"Lomas De Zamora 3", y:4 }, { x:"Mar Del Plata 2", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"Pilar 2", y:4 }, { x:"San Justo 1", y:4 }, { x:"Claypole", y:3 }, { x:"Glew", y:3 }, { x:"Jose C Paz 2", y:3 }, { x:"Liniers 2", y:3 }, { x:"Lomas De Zamora 4", y:3 }, { x:"Mar Del Plata 1", y:3 }, { x:"Mar Del Plata 4", y:3 }, { x:"Moreno 1", y:3 }, { x:"Moreno 2", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"San Miguel 2", y:3 }, { x:"San Miguel 3", y:3 }, { x:"Banfield", y:2 }, { x:"Belgrano", y:2 }, { x:"Berazategui 1", y:2 }, { x:"Del Viso", y:2 }, { x:"Gerli", y:2 }, { x:"Jose C Paz 1", y:2 }, { x:"Lomas De Zamora 2", y:2 }, { x:"Luján", y:2 }, { x:"Pilar 1", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"San Miguel 1", y:2 }, { x:"Solano", y:2 }, { x:"Tristan Suarez", y:2 }, { x:"Wilde", y:2 }, { x:"El Jaguel", y:1 }, { x:"Escobar 1", y:1 }, { x:"La Plata 2", y:1 }, { x:"La Plata 3", y:1 }, { x:"Lanus 2", y:1 }, { x:"Lanus 3", y:1 }, { x:"Liniers 1", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Moreno 3", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Moron 3", y:1 }, { x:"Pompeya", y:1 }, { x:"Quilmes 2", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Ramos Mejia 3", y:1 }, { x:"Vicente Lopez", y:1 }],
    },
    jun25: {
      "total": [{ x:"Glew", y:9 }, { x:"Escobar 1", y:8 }, { x:"San Isidro 1", y:7 }, { x:"Tristan Suarez", y:6 }, { x:"Mar Del Plata 4", y:5 }, { x:"Corrientes 3", y:4 }, { x:"Haedo", y:4 }, { x:"La Plata 1", y:4 }, { x:"Maschwitz", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"Moreno 1", y:4 }, { x:"Ramos Mejia 2", y:4 }, { x:"Ramos Mejia 3", y:4 }, { x:"Villa Urquiza", y:4 }, { x:"Grand Bourg", y:3 }, { x:"La Plata 3", y:3 }, { x:"Lavalle 1", y:3 }, { x:"Lomas De Zamora 4", y:3 }, { x:"Luján", y:3 }, { x:"Moron 2", y:3 }, { x:"Munro", y:3 }, { x:"Rosario 1", y:3 }, { x:"Rosario 3", y:3 }, { x:"Wilde", y:3 }, { x:"Belgrano", y:2 }, { x:"Berazategui 1", y:2 }, { x:"Berazategui 2", y:2 }, { x:"Claypole", y:2 }, { x:"Del Viso", y:2 }, { x:"El Jaguel", y:2 }, { x:"Jose C Paz 2", y:2 }, { x:"La Plata 2", y:2 }, { x:"Laferrere 1", y:2 }, { x:"Liniers 1", y:2 }, { x:"Liniers 2", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Mar Del Plata 2", y:2 }, { x:"Merlo 2", y:2 }, { x:"Moron 1", y:2 }, { x:"Moron 3", y:2 }, { x:"Pilar 1", y:2 }, { x:"Pueyrredon 1", y:2 }, { x:"San Fernando", y:2 }, { x:"San Isidro 2", y:2 }, { x:"San Justo 1", y:2 }, { x:"San Justo 3", y:2 }, { x:"San Martin 2", y:2 }, { x:"San Miguel 1", y:2 }, { x:"Vicente Lopez", y:2 }, { x:"Villa Ballester 2", y:2 }, { x:"Virreyes", y:2 }, { x:"Banfield", y:1 }, { x:"Bella Vista", y:1 }, { x:"Benavidez", y:1 }, { x:"Caballito 1", y:1 }, { x:"Corrientes 1", y:1 }, { x:"El Palomar", y:1 }, { x:"Flores 1", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Jose Leon Suarez", y:1 }, { x:"Lavalle 2", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Merlo 1", y:1 }, { x:"Merlo 3", y:1 }, { x:"Moreno 2", y:1 }, { x:"Moron 4", y:1 }, { x:"Moron 5", y:1 }, { x:"Pilar 2", y:1 }, { x:"Pompeya", y:1 }, { x:"Pte Saavedra", y:1 }, { x:"Quilmes 1", y:1 }, { x:"Quilmes 2", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Rosario 2", y:1 }, { x:"San Justo 2", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Solano", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Tapiales", y:1 }, { x:"Varela 1", y:1 }, { x:"Villa Ballester 1", y:1 }],
      "Gustavo Cabrera": [{ x:"San Isidro 1", y:7 }, { x:"Corrientes 3", y:4 }, { x:"Maschwitz", y:4 }, { x:"Grand Bourg", y:3 }, { x:"Lavalle 1", y:3 }, { x:"Pueyrredon 1", y:2 }, { x:"San Fernando", y:2 }, { x:"San Isidro 2", y:2 }, { x:"Virreyes", y:2 }, { x:"Benavidez", y:1 }, { x:"Corrientes 1", y:1 }, { x:"Flores 1", y:1 }, { x:"Lavalle 2", y:1 }],
      "Marcelo Biurra": [{ x:"Munro", y:3 }, { x:"Rosario 1", y:3 }, { x:"Rosario 3", y:3 }, { x:"Loma Hermosa", y:2 }, { x:"Merlo 2", y:2 }, { x:"San Martin 2", y:2 }, { x:"Villa Ballester 2", y:2 }, { x:"Bella Vista", y:1 }, { x:"El Palomar", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Jose Leon Suarez", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Merlo 1", y:1 }, { x:"Merlo 3", y:1 }, { x:"Moron 5", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Rosario 2", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Villa Ballester 1", y:1 }],
      "Otros": [{ x:"Glew", y:9 }, { x:"Escobar 1", y:8 }, { x:"Tristan Suarez", y:6 }, { x:"Mar Del Plata 4", y:5 }, { x:"Haedo", y:4 }, { x:"La Plata 1", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"Moreno 1", y:4 }, { x:"Ramos Mejia 2", y:4 }, { x:"Ramos Mejia 3", y:4 }, { x:"Villa Urquiza", y:4 }, { x:"La Plata 3", y:3 }, { x:"Lomas De Zamora 4", y:3 }, { x:"Luján", y:3 }, { x:"Moron 2", y:3 }, { x:"Wilde", y:3 }, { x:"Belgrano", y:2 }, { x:"Berazategui 1", y:2 }, { x:"Berazategui 2", y:2 }, { x:"Claypole", y:2 }, { x:"Del Viso", y:2 }, { x:"El Jaguel", y:2 }, { x:"Jose C Paz 2", y:2 }, { x:"La Plata 2", y:2 }, { x:"Laferrere 1", y:2 }, { x:"Liniers 1", y:2 }, { x:"Liniers 2", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Mar Del Plata 2", y:2 }, { x:"Moron 1", y:2 }, { x:"Moron 3", y:2 }, { x:"Pilar 1", y:2 }, { x:"San Justo 1", y:2 }, { x:"San Justo 3", y:2 }, { x:"San Miguel 1", y:2 }, { x:"Vicente Lopez", y:2 }, { x:"Banfield", y:1 }, { x:"Caballito 1", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Moreno 2", y:1 }, { x:"Moron 4", y:1 }, { x:"Pilar 2", y:1 }, { x:"Pompeya", y:1 }, { x:"Pte Saavedra", y:1 }, { x:"Quilmes 1", y:1 }, { x:"Quilmes 2", y:1 }, { x:"San Justo 2", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Solano", y:1 }, { x:"Tapiales", y:1 }, { x:"Varela 1", y:1 }],
    },
    jul25: {
      "total": [{ x:"Talar", y:11 }, { x:"Pilar 1", y:9 }, { x:"Pacheco 1", y:8 }, { x:"Quilmes 3", y:7 }, { x:"Laferrere 1", y:6 }, { x:"Los Polvorines", y:6 }, { x:"Benavidez", y:5 }, { x:"Lomas De Zamora 3", y:5 }, { x:"Lomas Del Mirador", y:5 }, { x:"Maschwitz", y:5 }, { x:"Monte Grande 1", y:5 }, { x:"El Jaguel", y:4 }, { x:"Gral Rodriguez", y:4 }, { x:"Lavalle 2", y:4 }, { x:"Merlo 3", y:4 }, { x:"Moreno 1", y:4 }, { x:"Moron 5", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"Ramos Mejia 2", y:4 }, { x:"San Isidro 1", y:4 }, { x:"San Isidro 2", y:4 }, { x:"Temperley 2", y:4 }, { x:"Tigre", y:4 }, { x:"Banfield", y:3 }, { x:"Bella Vista", y:3 }, { x:"Caseros 1", y:3 }, { x:"Corrientes 2", y:3 }, { x:"Escobar 1", y:3 }, { x:"Flores 1", y:3 }, { x:"Glew", y:3 }, { x:"Jose C Paz 1", y:3 }, { x:"Lanus 2", y:3 }, { x:"Liniers 2", y:3 }, { x:"Loma Hermosa", y:3 }, { x:"Luján", y:3 }, { x:"Mar Del Plata 2", y:3 }, { x:"Mar Del Plata 3", y:3 }, { x:"Mar Del Plata 4", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"Rosario 3", y:3 }, { x:"Temperley 1", y:3 }, { x:"Tristan Suarez", y:3 }, { x:"Villa Ballester 2", y:3 }, { x:"Villa Urquiza", y:3 }, { x:"Alberti", y:2 }, { x:"Claypole", y:2 }, { x:"Corrientes 3", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Lanus 3", y:2 }, { x:"Lomas De Zamora 1", y:2 }, { x:"Moron 4", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Quilmes 2", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Rosario 1", y:2 }, { x:"Rosario 2", y:2 }, { x:"San Fernando", y:2 }, { x:"San Miguel 1", y:2 }, { x:"Solano", y:2 }, { x:"Tucuman", y:2 }, { x:"Villa Ballester 1", y:2 }, { x:"Berazategui 1", y:1 }, { x:"Boulogne", y:1 }, { x:"Caballito 1", y:1 }, { x:"Caseros 2", y:1 }, { x:"Corrientes 1", y:1 }, { x:"Cruce Castelar", y:1 }, { x:"Del Viso", y:1 }, { x:"El Palomar", y:1 }, { x:"Haedo", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"Jose C Paz 2", y:1 }, { x:"La Plata 1", y:1 }, { x:"La Plata 2", y:1 }, { x:"La Plata 3", y:1 }, { x:"La Plata 4", y:1 }, { x:"Lavalle 1", y:1 }, { x:"Liniers 1", y:1 }, { x:"Lomas De Zamora 2", y:1 }, { x:"Maquinista Savio", y:1 }, { x:"Mar Del Plata 1", y:1 }, { x:"Merlo 2", y:1 }, { x:"Moron 2", y:1 }, { x:"Moron 3", y:1 }, { x:"Munro", y:1 }, { x:"Pacheco 2", y:1 }, { x:"Pompeya", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"San Martin 2", y:1 }, { x:"San Miguel 2", y:1 }, { x:"San Miguel 3", y:1 }, { x:"San Nicolas", y:1 }, { x:"Tapiales", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Virreyes", y:1 }, { x:"Wilde", y:1 }, { x:"Zarate", y:1 }],
      "Gustavo Cabrera": [{ x:"Talar", y:11 }, { x:"Pacheco 1", y:8 }, { x:"Benavidez", y:5 }, { x:"Maschwitz", y:5 }, { x:"Lavalle 2", y:4 }, { x:"San Isidro 1", y:4 }, { x:"San Isidro 2", y:4 }, { x:"Tigre", y:4 }, { x:"Corrientes 2", y:3 }, { x:"Alberti", y:2 }, { x:"Corrientes 3", y:2 }, { x:"Flores 1", y:2 }, { x:"Grand Bourg", y:2 }, { x:"San Fernando", y:2 }, { x:"Tucuman", y:2 }, { x:"Corrientes 1", y:1 }, { x:"Lavalle 1", y:1 }, { x:"Maquinista Savio", y:1 }, { x:"Pacheco 2", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Virreyes", y:1 }, { x:"Zarate", y:1 }],
      "Marcelo Biurra": [{ x:"Los Polvorines", y:6 }, { x:"Merlo 3", y:4 }, { x:"Moron 5", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"Bella Vista", y:3 }, { x:"Loma Hermosa", y:3 }, { x:"Rosario 3", y:3 }, { x:"Villa Ballester 2", y:3 }, { x:"Moreno 1", y:2 }, { x:"Rosario 1", y:2 }, { x:"Rosario 2", y:2 }, { x:"Villa Ballester 1", y:2 }, { x:"Boulogne", y:1 }, { x:"Caseros 2", y:1 }, { x:"Cruce Castelar", y:1 }, { x:"El Palomar", y:1 }, { x:"Flores 1", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"Merlo 2", y:1 }, { x:"Munro", y:1 }, { x:"San Martin 2", y:1 }, { x:"San Nicolas", y:1 }],
      "Otros": [{ x:"Pilar 1", y:9 }, { x:"Quilmes 3", y:7 }, { x:"Laferrere 1", y:6 }, { x:"Lomas De Zamora 3", y:5 }, { x:"Lomas Del Mirador", y:5 }, { x:"Monte Grande 1", y:5 }, { x:"El Jaguel", y:4 }, { x:"Gral Rodriguez", y:4 }, { x:"Ramos Mejia 2", y:4 }, { x:"Temperley 2", y:4 }, { x:"Banfield", y:3 }, { x:"Caseros 1", y:3 }, { x:"Escobar 1", y:3 }, { x:"Glew", y:3 }, { x:"Jose C Paz 1", y:3 }, { x:"Lanus 2", y:3 }, { x:"Liniers 2", y:3 }, { x:"Luján", y:3 }, { x:"Mar Del Plata 2", y:3 }, { x:"Mar Del Plata 3", y:3 }, { x:"Mar Del Plata 4", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"Temperley 1", y:3 }, { x:"Tristan Suarez", y:3 }, { x:"Villa Urquiza", y:3 }, { x:"Claypole", y:2 }, { x:"Lanus 3", y:2 }, { x:"Lomas De Zamora 1", y:2 }, { x:"Moreno 1", y:2 }, { x:"Moron 4", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Quilmes 2", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"San Miguel 1", y:2 }, { x:"Solano", y:2 }, { x:"Berazategui 1", y:1 }, { x:"Caballito 1", y:1 }, { x:"Del Viso", y:1 }, { x:"Haedo", y:1 }, { x:"Jose C Paz 2", y:1 }, { x:"La Plata 1", y:1 }, { x:"La Plata 2", y:1 }, { x:"La Plata 3", y:1 }, { x:"La Plata 4", y:1 }, { x:"Liniers 1", y:1 }, { x:"Lomas De Zamora 2", y:1 }, { x:"Mar Del Plata 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Moron 3", y:1 }, { x:"Pompeya", y:1 }, { x:"San Miguel 2", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Tapiales", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Wilde", y:1 }],
    },
    ago25: {
      "total": [{ x:"Santos Lugares", y:15 }, { x:"San Cristobal", y:14 }, { x:"Lugano", y:7 }, { x:"Monte Grande 1", y:7 }, { x:"Pacheco 1", y:7 }, { x:"Caseros 2", y:5 }, { x:"Corrientes 2", y:5 }, { x:"El Palomar", y:5 }, { x:"Lanus 2", y:5 }, { x:"Talar", y:5 }, { x:"Villa Ballester 2", y:5 }, { x:"Benavidez", y:4 }, { x:"Berazategui 1", y:4 }, { x:"Cruce Castelar", y:4 }, { x:"Mar Del Plata 2", y:4 }, { x:"Pilar 1", y:4 }, { x:"Quilmes 3", y:4 }, { x:"San Martin 2", y:4 }, { x:"Wilde", y:4 }, { x:"Boulogne", y:3 }, { x:"Glew", y:3 }, { x:"Grand Bourg", y:3 }, { x:"Lomas De Zamora 2", y:3 }, { x:"Lomas De Zamora 3", y:3 }, { x:"Mar Del Plata 4", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"Quilmes 2", y:3 }, { x:"San Martin 1", y:3 }, { x:"Virreyes", y:3 }, { x:"Belgrano", y:2 }, { x:"Del Viso", y:2 }, { x:"Escobar 1", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Jose Leon Suarez", y:2 }, { x:"Lanus 3", y:2 }, { x:"Liniers 1", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Mar Del Plata 3", y:2 }, { x:"Maschwitz", y:2 }, { x:"Moron 2", y:2 }, { x:"Moron 5", y:2 }, { x:"Munro", y:2 }, { x:"Pilar 2", y:2 }, { x:"Pompeya", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Rosario 3", y:2 }, { x:"San Isidro 1", y:2 }, { x:"San Isidro 2", y:2 }, { x:"San Miguel 1", y:2 }, { x:"San Miguel 2", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Tucuman", y:2 }, { x:"Williams Morris", y:2 }, { x:"Bella Vista", y:1 }, { x:"Boedo", y:1 }, { x:"Caseros 1", y:1 }, { x:"El Jaguel", y:1 }, { x:"Flores 1", y:1 }, { x:"Florida", y:1 }, { x:"Gerli", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"La Plata 4", y:1 }, { x:"Lavalle 1", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Merlo 2", y:1 }, { x:"Merlo 3", y:1 }, { x:"Moreno 1", y:1 }, { x:"Moreno 2", y:1 }, { x:"Moreno 3", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"San Justo 1", y:1 }, { x:"Temperley 2", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Varela 1", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Villa Ballester 1", y:1 }, { x:"Villa Urquiza", y:1 }],
      "Gustavo Cabrera": [{ x:"San Cristobal", y:14 }, { x:"Pacheco 1", y:7 }, { x:"Corrientes 2", y:5 }, { x:"Talar", y:5 }, { x:"Benavidez", y:4 }, { x:"Grand Bourg", y:3 }, { x:"Virreyes", y:3 }, { x:"Maschwitz", y:2 }, { x:"San Isidro 1", y:2 }, { x:"San Isidro 2", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Tucuman", y:2 }, { x:"Boedo", y:1 }, { x:"Flores 1", y:1 }, { x:"Florida", y:1 }, { x:"Lavalle 1", y:1 }],
      "Marcelo Biurra": [{ x:"Santos Lugares", y:15 }, { x:"Villa Ballester 2", y:5 }, { x:"Cruce Castelar", y:4 }, { x:"San Martin 2", y:4 }, { x:"Boulogne", y:3 }, { x:"San Martin 1", y:3 }, { x:"Hurlingham 1", y:2 }, { x:"Jose Leon Suarez", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Moron 5", y:2 }, { x:"Munro", y:2 }, { x:"Rosario 3", y:2 }, { x:"Williams Morris", y:2 }, { x:"Bella Vista", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"Merlo 2", y:1 }, { x:"Merlo 3", y:1 }, { x:"Moreno 1", y:1 }, { x:"Moreno 2", y:1 }, { x:"Moreno 3", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Villa Ballester 1", y:1 }],
      "Otros": [{ x:"Lugano", y:7 }, { x:"Monte Grande 1", y:7 }, { x:"Caseros 2", y:5 }, { x:"El Palomar", y:5 }, { x:"Lanus 2", y:5 }, { x:"Berazategui 1", y:4 }, { x:"Mar Del Plata 2", y:4 }, { x:"Pilar 1", y:4 }, { x:"Quilmes 3", y:4 }, { x:"Wilde", y:4 }, { x:"Glew", y:3 }, { x:"Lomas De Zamora 2", y:3 }, { x:"Lomas De Zamora 3", y:3 }, { x:"Mar Del Plata 4", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"Quilmes 2", y:3 }, { x:"Belgrano", y:2 }, { x:"Del Viso", y:2 }, { x:"Escobar 1", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"Lanus 3", y:2 }, { x:"Liniers 1", y:2 }, { x:"Mar Del Plata 3", y:2 }, { x:"Moron 2", y:2 }, { x:"Pilar 2", y:2 }, { x:"Pompeya", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"San Miguel 1", y:2 }, { x:"San Miguel 2", y:2 }, { x:"Caseros 1", y:1 }, { x:"El Jaguel", y:1 }, { x:"Gerli", y:1 }, { x:"La Plata 4", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"San Justo 1", y:1 }, { x:"Temperley 2", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Varela 1", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Villa Urquiza", y:1 }],
    },
    sep25: {
      "total": [{ x:"Caballito 2", y:13 }, { x:"Crovara", y:10 }, { x:"Mar Del Plata 5", y:10 }, { x:"Corrientes 4", y:8 }, { x:"Munro", y:6 }, { x:"San Fernando", y:6 }, { x:"Villa Ballester 2", y:6 }, { x:"El Palomar", y:5 }, { x:"Lezama", y:5 }, { x:"Lugano", y:5 }, { x:"Monte Grande 1", y:5 }, { x:"Pte Saavedra", y:5 }, { x:"Rosario 1", y:5 }, { x:"Rosario 2", y:5 }, { x:"San Cristobal", y:5 }, { x:"Talar", y:5 }, { x:"Boulogne", y:4 }, { x:"Caballito 1", y:4 }, { x:"Liniers 1", y:4 }, { x:"Moron 5", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"San Isidro 2", y:4 }, { x:"Santos Lugares", y:4 }, { x:"Williams Morris", y:4 }, { x:"Berazategui 1", y:3 }, { x:"Caseros 1", y:3 }, { x:"Claypole", y:3 }, { x:"El Jaguel", y:3 }, { x:"Escobar 1", y:3 }, { x:"Grand Bourg", y:3 }, { x:"Lanus 2", y:3 }, { x:"Lomas Del Mirador", y:3 }, { x:"Mar Del Plata 1", y:3 }, { x:"Mar Del Plata 3", y:3 }, { x:"Pacheco 1", y:3 }, { x:"Ramos Mejia 1", y:3 }, { x:"Rosario 3", y:3 }, { x:"San Isidro 1", y:3 }, { x:"San Miguel 2", y:3 }, { x:"Varela 1", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Virreyes", y:3 }, { x:"Caseros 2", y:2 }, { x:"Jose C Paz 1", y:2 }, { x:"La Plata 2", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Lomas De Zamora 4", y:2 }, { x:"Luján", y:2 }, { x:"Maquinista Savio", y:2 }, { x:"Moreno 2", y:2 }, { x:"Moreno 3", y:2 }, { x:"Pilar 1", y:2 }, { x:"Quilmes 3", y:2 }, { x:"Ramos Mejia 2", y:2 }, { x:"San Justo 3", y:2 }, { x:"San Martin 1", y:2 }, { x:"San Nicolas", y:2 }, { x:"Wilde", y:2 }, { x:"Zarate", y:2 }, { x:"Alberti", y:1 }, { x:"Banfield", y:1 }, { x:"Belgrano", y:1 }, { x:"Bella Vista", y:1 }, { x:"Berazategui 2", y:1 }, { x:"Boedo", y:1 }, { x:"Cruce Castelar", y:1 }, { x:"Del Viso", y:1 }, { x:"Gerli", y:1 }, { x:"Gral Rodriguez", y:1 }, { x:"Haedo", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"Jose Leon Suarez", y:1 }, { x:"La Plata 3", y:1 }, { x:"La Plata 4", y:1 }, { x:"Laferrere 2", y:1 }, { x:"Lanus 3", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 4", y:1 }, { x:"Maschwitz", y:1 }, { x:"Merlo 1", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Moron 3", y:1 }, { x:"Moron 4", y:1 }, { x:"Padua", y:1 }, { x:"Pompeya", y:1 }, { x:"Quilmes 1", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Martin 2", y:1 }, { x:"San Miguel 1", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Tapiales", y:1 }, { x:"Temperley 2", y:1 }, { x:"Tigre", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Villa Ballester 1", y:1 }],
      "Agustín Sbampato": [{ x:"Monte Grande 1", y:2 }, { x:"San Justo 3", y:1 }, { x:"Tristan Suarez", y:1 }],
      "Gustavo Cabrera": [{ x:"Corrientes 4", y:8 }, { x:"San Fernando", y:6 }, { x:"San Cristobal", y:5 }, { x:"Talar", y:5 }, { x:"San Isidro 2", y:4 }, { x:"Grand Bourg", y:3 }, { x:"Pacheco 1", y:3 }, { x:"San Isidro 1", y:3 }, { x:"Virreyes", y:3 }, { x:"Maquinista Savio", y:2 }, { x:"Zarate", y:2 }, { x:"Alberti", y:1 }, { x:"Boedo", y:1 }, { x:"Maschwitz", y:1 }, { x:"Tigre", y:1 }, { x:"Tortuguitas", y:1 }],
      "Marcelo Biurra": [{ x:"Munro", y:6 }, { x:"Villa Ballester 2", y:6 }, { x:"Rosario 1", y:5 }, { x:"Rosario 2", y:5 }, { x:"Boulogne", y:4 }, { x:"Moron 5", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"Santos Lugares", y:4 }, { x:"Williams Morris", y:4 }, { x:"Rosario 3", y:3 }, { x:"Moreno 2", y:2 }, { x:"Moreno 3", y:2 }, { x:"San Martin 1", y:2 }, { x:"San Nicolas", y:2 }, { x:"Bella Vista", y:1 }, { x:"Cruce Castelar", y:1 }, { x:"Del Viso", y:1 }, { x:"Escobar 1", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"Jose Leon Suarez", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Merlo 1", y:1 }, { x:"Moron 3", y:1 }, { x:"Padua", y:1 }, { x:"San Martin 2", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Villa Ballester 1", y:1 }],
      "Otros": [{ x:"Caballito 2", y:13 }, { x:"Crovara", y:10 }, { x:"Mar Del Plata 5", y:10 }, { x:"El Palomar", y:5 }, { x:"Lezama", y:5 }, { x:"Lugano", y:5 }, { x:"Pte Saavedra", y:5 }, { x:"Caballito 1", y:4 }, { x:"Liniers 1", y:4 }, { x:"Berazategui 1", y:3 }, { x:"Caseros 1", y:3 }, { x:"Claypole", y:3 }, { x:"El Jaguel", y:3 }, { x:"Lanus 2", y:3 }, { x:"Lomas Del Mirador", y:3 }, { x:"Mar Del Plata 1", y:3 }, { x:"Mar Del Plata 3", y:3 }, { x:"Monte Grande 1", y:3 }, { x:"Ramos Mejia 1", y:3 }, { x:"San Miguel 2", y:3 }, { x:"Varela 1", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Caseros 2", y:2 }, { x:"Escobar 1", y:2 }, { x:"Jose C Paz 1", y:2 }, { x:"La Plata 2", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Lomas De Zamora 4", y:2 }, { x:"Luján", y:2 }, { x:"Pilar 1", y:2 }, { x:"Quilmes 3", y:2 }, { x:"Ramos Mejia 2", y:2 }, { x:"Wilde", y:2 }, { x:"Banfield", y:1 }, { x:"Belgrano", y:1 }, { x:"Berazategui 2", y:1 }, { x:"Gerli", y:1 }, { x:"Gral Rodriguez", y:1 }, { x:"Haedo", y:1 }, { x:"La Plata 3", y:1 }, { x:"La Plata 4", y:1 }, { x:"Laferrere 2", y:1 }, { x:"Lanus 3", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 4", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Moron 4", y:1 }, { x:"Pompeya", y:1 }, { x:"Quilmes 1", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Justo 3", y:1 }, { x:"San Miguel 1", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Tapiales", y:1 }, { x:"Temperley 2", y:1 }],
    },
    oct25: {
      "total": [{ x:"Pueyrredon 2", y:14 }, { x:"Don Torcuato", y:10 }, { x:"Wilde", y:9 }, { x:"Mar Del Plata 5", y:7 }, { x:"Boulogne", y:6 }, { x:"Caseros 1", y:6 }, { x:"Corrientes 4", y:6 }, { x:"El Palomar", y:6 }, { x:"Maquinista Savio", y:6 }, { x:"Munro", y:6 }, { x:"Caballito 2", y:5 }, { x:"Quilmes 2", y:5 }, { x:"Rosario 1", y:5 }, { x:"Escobar 1", y:4 }, { x:"Lavalle 1", y:4 }, { x:"Ramos Mejia 1", y:4 }, { x:"Rosario 3", y:4 }, { x:"San Cristobal", y:4 }, { x:"Villa Ballester 2", y:4 }, { x:"Berazategui 1", y:3 }, { x:"Crovara", y:3 }, { x:"Moron 2", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"San Isidro 2", y:3 }, { x:"Tigre", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Villa Ballester 1", y:3 }, { x:"Banfield", y:2 }, { x:"Benavidez", y:2 }, { x:"Berazategui 2", y:2 }, { x:"Caseros 2", y:2 }, { x:"Florida", y:2 }, { x:"Jose Leon Suarez", y:2 }, { x:"Lomas Del Mirador", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Monte Grande 1", y:2 }, { x:"Moron 1", y:2 }, { x:"Pilar 1", y:2 }, { x:"Quilmes 1", y:2 }, { x:"San Fernando", y:2 }, { x:"San Isidro 1", y:2 }, { x:"San Martin 2", y:2 }, { x:"Williams Morris", y:2 }, { x:"Belgrano", y:1 }, { x:"Bella Vista", y:1 }, { x:"Boedo", y:1 }, { x:"Claypole", y:1 }, { x:"Corrientes 1", y:1 }, { x:"El Jaguel", y:1 }, { x:"Flores 1", y:1 }, { x:"Gerli", y:1 }, { x:"Laferrere 1", y:1 }, { x:"Laferrere 2", y:1 }, { x:"Lanus 2", y:1 }, { x:"Lanus 3", y:1 }, { x:"Lavalle 2", y:1 }, { x:"Lomas De Zamora 3", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Lugano", y:1 }, { x:"Luján", y:1 }, { x:"Mar Del Plata 1", y:1 }, { x:"Mar Del Plata 3", y:1 }, { x:"Moron 5", y:1 }, { x:"Padua", y:1 }, { x:"Pompeya", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Rosario 2", y:1 }, { x:"San Miguel 3", y:1 }, { x:"San Nicolas", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Talar", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Tucuman", y:1 }, { x:"Varela 1", y:1 }, { x:"Virreyes", y:1 }, { x:"Zarate", y:1 }],
      "Agustín Sbampato": [{ x:"El Palomar", y:6 }, { x:"Ramos Mejia 1", y:4 }, { x:"Crovara", y:2 }, { x:"Monte Grande 1", y:2 }, { x:"San Martin 2", y:2 }, { x:"Williams Morris", y:2 }, { x:"Moron 5", y:1 }, { x:"Padua", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Tristan Suarez", y:1 }],
      "Gustavo Cabrera": [{ x:"Pueyrredon 2", y:13 }, { x:"Don Torcuato", y:10 }, { x:"Corrientes 4", y:6 }, { x:"Maquinista Savio", y:6 }, { x:"Lavalle 1", y:4 }, { x:"San Cristobal", y:4 }, { x:"San Isidro 2", y:3 }, { x:"Tigre", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Benavidez", y:2 }, { x:"Florida", y:2 }, { x:"San Fernando", y:2 }, { x:"San Isidro 1", y:2 }, { x:"Boedo", y:1 }, { x:"Corrientes 1", y:1 }, { x:"Flores 1", y:1 }, { x:"Lavalle 2", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"Talar", y:1 }, { x:"Tucuman", y:1 }, { x:"Virreyes", y:1 }, { x:"Zarate", y:1 }],
      "Marcelo Biurra": [{ x:"Boulogne", y:6 }, { x:"Munro", y:6 }, { x:"Rosario 1", y:5 }, { x:"Escobar 1", y:4 }, { x:"Rosario 3", y:4 }, { x:"Villa Ballester 2", y:4 }, { x:"Villa Ballester 1", y:3 }, { x:"Jose Leon Suarez", y:2 }, { x:"Pilar 1", y:2 }, { x:"Bella Vista", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Pueyrredon 2", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Rosario 2", y:1 }, { x:"San Nicolas", y:1 }, { x:"Sourdeaux", y:1 }],
      "Otros": [{ x:"Wilde", y:9 }, { x:"Mar Del Plata 5", y:7 }, { x:"Caseros 1", y:6 }, { x:"Caballito 2", y:5 }, { x:"Quilmes 2", y:5 }, { x:"Berazategui 1", y:3 }, { x:"Moron 2", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"Banfield", y:2 }, { x:"Berazategui 2", y:2 }, { x:"Caseros 2", y:2 }, { x:"Lomas Del Mirador", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Moron 1", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Belgrano", y:1 }, { x:"Claypole", y:1 }, { x:"Crovara", y:1 }, { x:"El Jaguel", y:1 }, { x:"Gerli", y:1 }, { x:"Laferrere 1", y:1 }, { x:"Laferrere 2", y:1 }, { x:"Lanus 2", y:1 }, { x:"Lanus 3", y:1 }, { x:"Lomas De Zamora 3", y:1 }, { x:"Lugano", y:1 }, { x:"Luján", y:1 }, { x:"Mar Del Plata 1", y:1 }, { x:"Mar Del Plata 3", y:1 }, { x:"Pompeya", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Varela 1", y:1 }],
    },
    nov25: {
      "total": [{ x:"Chilavert", y:8 }, { x:"Caseros 2", y:5 }, { x:"El Palomar", y:5 }, { x:"Rosario 2", y:5 }, { x:"San Martin 2", y:5 }, { x:"Caballito 1", y:4 }, { x:"Caballito 2", y:4 }, { x:"Caseros 1", y:4 }, { x:"Jose C Paz 2", y:4 }, { x:"Lezama", y:4 }, { x:"Mar Del Plata 1", y:4 }, { x:"Moron 5", y:4 }, { x:"Santos Lugares", y:4 }, { x:"Williams Morris", y:4 }, { x:"Banfield", y:3 }, { x:"Don Torcuato", y:3 }, { x:"Luján", y:3 }, { x:"Maquinista Savio", y:3 }, { x:"Pueyrredon 2", y:3 }, { x:"Wilde", y:3 }, { x:"Boulogne", y:2 }, { x:"Crovara", y:2 }, { x:"Cruce Castelar", y:2 }, { x:"Escobar 1", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Maschwitz", y:2 }, { x:"Moreno 2", y:2 }, { x:"Pompeya", y:2 }, { x:"Pte Saavedra", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Quilmes 2", y:2 }, { x:"San Fernando", y:2 }, { x:"San Miguel 1", y:2 }, { x:"San Nicolas", y:2 }, { x:"Varela 1", y:2 }, { x:"Virreyes", y:2 }, { x:"Belgrano", y:1 }, { x:"Berazategui 1", y:1 }, { x:"Flores 1", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"Lavalle 1", y:1 }, { x:"Liniers 1", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 4", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Munro", y:1 }, { x:"Pacheco 1", y:1 }, { x:"Pacheco 2", y:1 }, { x:"Padua", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Ramos Mejia 3", y:1 }, { x:"Rosario 1", y:1 }, { x:"Rosario 3", y:1 }, { x:"San Isidro 1", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Solano", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Zarate", y:1 }],
      "Agustín Sbampato": [{ x:"El Palomar", y:5 }, { x:"San Martin 2", y:5 }, { x:"Jose C Paz 2", y:4 }, { x:"Moron 5", y:4 }, { x:"Williams Morris", y:4 }, { x:"Crovara", y:2 }, { x:"San Miguel 1", y:2 }, { x:"Padua", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Ramos Mejia 3", y:1 }, { x:"San Miguel 3", y:1 }],
      "Gustavo Cabrera": [{ x:"Don Torcuato", y:3 }, { x:"Maquinista Savio", y:3 }, { x:"Pueyrredon 2", y:3 }, { x:"Maschwitz", y:2 }, { x:"San Fernando", y:2 }, { x:"Virreyes", y:2 }, { x:"Escobar 1", y:1 }, { x:"Flores 1", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Lavalle 1", y:1 }, { x:"Pacheco 1", y:1 }, { x:"Pacheco 2", y:1 }, { x:"San Isidro 1", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Zarate", y:1 }],
      "Marcelo Biurra": [{ x:"Rosario 2", y:5 }, { x:"Santos Lugares", y:4 }, { x:"Boulogne", y:2 }, { x:"Cruce Castelar", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Moreno 2", y:2 }, { x:"San Nicolas", y:2 }, { x:"Escobar 1", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"Munro", y:1 }, { x:"Rosario 1", y:1 }, { x:"Rosario 3", y:1 }],
      "Otros": [{ x:"Chilavert", y:8 }, { x:"Caseros 2", y:5 }, { x:"Caballito 1", y:4 }, { x:"Caballito 2", y:4 }, { x:"Caseros 1", y:4 }, { x:"Lezama", y:4 }, { x:"Mar Del Plata 1", y:4 }, { x:"Banfield", y:3 }, { x:"Luján", y:3 }, { x:"Wilde", y:3 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Pompeya", y:2 }, { x:"Pte Saavedra", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Quilmes 2", y:2 }, { x:"Varela 1", y:2 }, { x:"Belgrano", y:1 }, { x:"Berazategui 1", y:1 }, { x:"Liniers 1", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 4", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Solano", y:1 }],
    },
    dic25: {
      "total": [{ x:"Crovara", y:12 }, { x:"San Miguel 1", y:11 }, { x:"Mar Del Plata 2", y:10 }, { x:"Mar Del Plata 3", y:10 }, { x:"Caseros 1", y:9 }, { x:"Caseros 2", y:9 }, { x:"San Miguel 2", y:9 }, { x:"Williams Morris", y:8 }, { x:"Mar Del Plata 1", y:7 }, { x:"Mar Del Plata 4", y:7 }, { x:"Escobar 1", y:6 }, { x:"La Plata 4", y:6 }, { x:"Lezama", y:6 }, { x:"Lomas Del Mirador", y:6 }, { x:"Luján", y:6 }, { x:"Quilmes 2", y:6 }, { x:"San Isidro 2", y:6 }, { x:"Tristan Suarez", y:6 }, { x:"Benavidez", y:5 }, { x:"Berazategui 1", y:5 }, { x:"Mar Del Plata 5", y:5 }, { x:"San Miguel 3", y:5 }, { x:"Virreyes", y:5 }, { x:"Alberti", y:4 }, { x:"Banfield", y:4 }, { x:"Boulogne", y:4 }, { x:"Jose C Paz 2", y:4 }, { x:"Lomas De Zamora 3", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"Moreno 2", y:4 }, { x:"Pilar 2", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"San Isidro 1", y:4 }, { x:"Temperley 1", y:4 }, { x:"Tigre", y:4 }, { x:"Bella Vista", y:3 }, { x:"Chilavert", y:3 }, { x:"El Palomar", y:3 }, { x:"Flores 1", y:3 }, { x:"Hurlingham 2", y:3 }, { x:"Lavalle 1", y:3 }, { x:"Lomas De Zamora 4", y:3 }, { x:"Los Polvorines", y:3 }, { x:"Merlo 2", y:3 }, { x:"Pacheco 1", y:3 }, { x:"Ramos Mejia 3", y:3 }, { x:"San Fernando", y:3 }, { x:"San Justo 1", y:3 }, { x:"San Justo 2", y:3 }, { x:"Temperley 2", y:3 }, { x:"Caballito 1", y:2 }, { x:"Corrientes 4", y:2 }, { x:"Don Torcuato", y:2 }, { x:"El Jaguel", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"La Plata 2", y:2 }, { x:"Laferrere 2", y:2 }, { x:"Liniers 1", y:2 }, { x:"Lomas De Zamora 2", y:2 }, { x:"Maquinista Savio", y:2 }, { x:"Maschwitz", y:2 }, { x:"Moron 5", y:2 }, { x:"Pacheco 2", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Quilmes 3", y:2 }, { x:"San Justo 3", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Villa Ballester 2", y:2 }, { x:"Villa Urquiza", y:2 }, { x:"Wilde", y:2 }, { x:"Belgrano", y:1 }, { x:"Boedo", y:1 }, { x:"Corrientes 3", y:1 }, { x:"Gerli", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Jose C Paz 1", y:1 }, { x:"La Plata 3", y:1 }, { x:"Laferrere 1", y:1 }, { x:"Lanus 2", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Merlo 3", y:1 }, { x:"Moreno 1", y:1 }, { x:"Munro", y:1 }, { x:"Pilar 1", y:1 }, { x:"Pompeya", y:1 }, { x:"Pueyrredon 2", y:1 }, { x:"Ramos Mejia 1", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Rosario 1", y:1 }, { x:"Rosario 3", y:1 }, { x:"San Nicolas", y:1 }, { x:"Santos Lugares", y:1 }, { x:"Varela 1", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Villa Ballester 1", y:1 }, { x:"Zarate", y:1 }],
      "Agustín Sbampato": [{ x:"Crovara", y:11 }, { x:"San Miguel 1", y:11 }, { x:"San Miguel 2", y:9 }, { x:"Williams Morris", y:8 }, { x:"Tristan Suarez", y:6 }, { x:"San Miguel 3", y:5 }, { x:"Jose C Paz 2", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"El Palomar", y:3 }, { x:"Ramos Mejia 3", y:3 }, { x:"San Justo 1", y:3 }, { x:"San Justo 2", y:3 }, { x:"Moron 5", y:2 }, { x:"San Justo 3", y:2 }, { x:"Jose C Paz 1", y:1 }, { x:"Luján", y:1 }, { x:"Ramos Mejia 1", y:1 }, { x:"Ramos Mejia 2", y:1 }],
      "Gustavo Cabrera": [{ x:"San Isidro 2", y:6 }, { x:"Benavidez", y:5 }, { x:"Virreyes", y:5 }, { x:"San Isidro 1", y:4 }, { x:"Tigre", y:4 }, { x:"Alberti", y:3 }, { x:"Flores 1", y:3 }, { x:"Lavalle 1", y:3 }, { x:"Pacheco 1", y:3 }, { x:"San Fernando", y:3 }, { x:"Corrientes 4", y:2 }, { x:"Don Torcuato", y:2 }, { x:"Maquinista Savio", y:2 }, { x:"Maschwitz", y:2 }, { x:"Pacheco 2", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Boedo", y:1 }, { x:"Corrientes 3", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Pueyrredon 2", y:1 }, { x:"Zarate", y:1 }],
      "Marcelo Biurra": [{ x:"Escobar 1", y:6 }, { x:"Boulogne", y:4 }, { x:"Pilar 2", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"Bella Vista", y:3 }, { x:"Hurlingham 2", y:3 }, { x:"Los Polvorines", y:3 }, { x:"Merlo 2", y:3 }, { x:"Moreno 2", y:3 }, { x:"Villa Ballester 2", y:2 }, { x:"Alberti", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Merlo 3", y:1 }, { x:"Moreno 1", y:1 }, { x:"Munro", y:1 }, { x:"Pilar 1", y:1 }, { x:"Rosario 1", y:1 }, { x:"Rosario 3", y:1 }, { x:"San Nicolas", y:1 }, { x:"Santos Lugares", y:1 }, { x:"Villa Ballester 1", y:1 }],
      "Otros": [{ x:"Mar Del Plata 2", y:10 }, { x:"Mar Del Plata 3", y:10 }, { x:"Caseros 1", y:9 }, { x:"Caseros 2", y:9 }, { x:"Mar Del Plata 1", y:7 }, { x:"Mar Del Plata 4", y:7 }, { x:"La Plata 4", y:6 }, { x:"Lezama", y:6 }, { x:"Lomas Del Mirador", y:6 }, { x:"Quilmes 2", y:6 }, { x:"Berazategui 1", y:5 }, { x:"Luján", y:5 }, { x:"Mar Del Plata 5", y:5 }, { x:"Banfield", y:4 }, { x:"Lomas De Zamora 3", y:4 }, { x:"Temperley 1", y:4 }, { x:"Chilavert", y:3 }, { x:"Lomas De Zamora 4", y:3 }, { x:"Temperley 2", y:3 }, { x:"Caballito 1", y:2 }, { x:"El Jaguel", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"La Plata 2", y:2 }, { x:"Laferrere 2", y:2 }, { x:"Liniers 1", y:2 }, { x:"Lomas De Zamora 2", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Quilmes 3", y:2 }, { x:"Villa Urquiza", y:2 }, { x:"Wilde", y:2 }, { x:"Belgrano", y:1 }, { x:"Crovara", y:1 }, { x:"Gerli", y:1 }, { x:"La Plata 3", y:1 }, { x:"Laferrere 1", y:1 }, { x:"Lanus 2", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Moreno 2", y:1 }, { x:"Pompeya", y:1 }, { x:"Varela 1", y:1 }, { x:"Vicente Lopez", y:1 }],
    },
    ene26: {
      "total": [{ x:"Monte Grande 2", y:14 }, { x:"Lavalle 1", y:12 }, { x:"Garin", y:10 }, { x:"Tigre", y:8 }, { x:"Boulogne", y:7 }, { x:"Olivos", y:7 }, { x:"Adelina", y:6 }, { x:"Mar Del Plata 3", y:6 }, { x:"Ramos Mejia 1", y:6 }, { x:"Escobar 1", y:5 }, { x:"Los Polvorines", y:5 }, { x:"Pilar 1", y:5 }, { x:"Pte Saavedra", y:5 }, { x:"Villa Ballester 1", y:5 }, { x:"Virreyes", y:5 }, { x:"Belgrano", y:4 }, { x:"Del Viso", y:4 }, { x:"Jose C Paz 2", y:4 }, { x:"Maquinista Savio", y:4 }, { x:"Mar Del Plata 1", y:4 }, { x:"Mar Del Plata 2", y:4 }, { x:"Mar Del Plata 4", y:4 }, { x:"Mar Del Plata 5", y:4 }, { x:"Merlo 1", y:4 }, { x:"Pueyrredon 2", y:4 }, { x:"Quilmes 2", y:4 }, { x:"Rosario 3", y:4 }, { x:"San Isidro 1", y:4 }, { x:"San Isidro 2", y:4 }, { x:"San Nicolas", y:4 }, { x:"Villa Ballester 2", y:4 }, { x:"Wilde", y:4 }, { x:"Williams Morris", y:4 }, { x:"Bella Vista", y:3 }, { x:"Benavidez", y:3 }, { x:"Caseros 1", y:3 }, { x:"Caseros 2", y:3 }, { x:"Corrientes 3", y:3 }, { x:"Corrientes 4", y:3 }, { x:"El Palomar", y:3 }, { x:"Gral Rodriguez", y:3 }, { x:"Grand Bourg", y:3 }, { x:"Merlo 2", y:3 }, { x:"Monte Grande 1", y:3 }, { x:"Rafael Castillo", y:3 }, { x:"Rosario 1", y:3 }, { x:"Rosario 2", y:3 }, { x:"San Fernando", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Zarate", y:3 }, { x:"Berazategui 1", y:2 }, { x:"Boedo", y:2 }, { x:"Cruce Castelar", y:2 }, { x:"Hurlingham 2", y:2 }, { x:"Jose Leon Suarez", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Lomas De Zamora 5", y:2 }, { x:"Lomas Del Mirador", y:2 }, { x:"Moron 5", y:2 }, { x:"Pacheco 1", y:2 }, { x:"Padua", y:2 }, { x:"Pilar 2", y:2 }, { x:"Ramos Mejia 2", y:2 }, { x:"San Justo 1", y:2 }, { x:"San Martin 2", y:2 }, { x:"San Miguel 1", y:2 }, { x:"Tapiales", y:2 }, { x:"Claypole", y:1 }, { x:"El Jaguel", y:1 }, { x:"Haedo", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"La Plata 2", y:1 }, { x:"Lanus 3", y:1 }, { x:"Liniers 1", y:1 }, { x:"Liniers 2", y:1 }, { x:"Luján", y:1 }, { x:"Maschwitz", y:1 }, { x:"Munro", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"Quilmes 3", y:1 }, { x:"San Martin 1", y:1 }, { x:"San Miguel 2", y:1 }, { x:"Santos Lugares", y:1 }, { x:"Varela 1", y:1 }, { x:"Vicente Lopez", y:1 }],
      "Agustín Sbampato": [{ x:"Monte Grande 2", y:14 }, { x:"Mar Del Plata 3", y:4 }, { x:"Quilmes 2", y:4 }, { x:"Monte Grande 1", y:3 }, { x:"Wilde", y:3 }, { x:"Berazategui 1", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"San Miguel 1", y:2 }, { x:"Claypole", y:1 }, { x:"Lanus 3", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Ramos Mejia 1", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Varela 1", y:1 }, { x:"Williams Morris", y:1 }],
      "Gustavo Cabrera": [{ x:"Los Polvorines", y:5 }, { x:"Pilar 1", y:5 }, { x:"Del Viso", y:4 }, { x:"Jose C Paz 2", y:4 }, { x:"Pueyrredon 2", y:4 }, { x:"Caseros 2", y:3 }, { x:"Corrientes 4", y:3 }, { x:"El Palomar", y:3 }, { x:"Grand Bourg", y:3 }, { x:"Lavalle 1", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Williams Morris", y:3 }, { x:"Bella Vista", y:2 }, { x:"Caseros 1", y:2 }, { x:"Cruce Castelar", y:2 }, { x:"Hurlingham 2", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Pilar 2", y:2 }, { x:"San Justo 1", y:2 }, { x:"Tapiales", y:2 }, { x:"Tigre", y:2 }, { x:"Benavidez", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Pacheco 1", y:1 }, { x:"San Fernando", y:1 }, { x:"San Miguel 2", y:1 }, { x:"Santos Lugares", y:1 }],
      "Lucía Vélez": [{ x:"Ramos Mejia 1", y:5 }, { x:"Merlo 1", y:3 }, { x:"Rafael Castillo", y:3 }, { x:"Gral Rodriguez", y:2 }, { x:"Merlo 2", y:2 }, { x:"Moron 5", y:2 }, { x:"Padua", y:2 }, { x:"Ramos Mejia 2", y:1 }],
      "Marcelo Biurra": [{ x:"Garin", y:10 }, { x:"Boulogne", y:7 }, { x:"Olivos", y:7 }, { x:"Adelina", y:6 }, { x:"Tigre", y:6 }, { x:"Escobar 1", y:5 }, { x:"Pte Saavedra", y:5 }, { x:"Villa Ballester 1", y:5 }, { x:"Virreyes", y:5 }, { x:"Maquinista Savio", y:4 }, { x:"Rosario 3", y:4 }, { x:"San Isidro 1", y:4 }, { x:"San Isidro 2", y:4 }, { x:"San Nicolas", y:4 }, { x:"Villa Ballester 2", y:4 }, { x:"Rosario 1", y:3 }, { x:"Rosario 2", y:3 }, { x:"Zarate", y:3 }, { x:"Benavidez", y:2 }, { x:"Jose Leon Suarez", y:2 }, { x:"San Fernando", y:2 }, { x:"San Martin 2", y:2 }, { x:"Bella Vista", y:1 }, { x:"Maschwitz", y:1 }, { x:"Merlo 1", y:1 }, { x:"Merlo 2", y:1 }, { x:"Munro", y:1 }, { x:"Pacheco 1", y:1 }, { x:"San Martin 1", y:1 }],
      "Otros": [{ x:"Lavalle 1", y:9 }, { x:"Belgrano", y:4 }, { x:"Corrientes 3", y:3 }, { x:"Mar Del Plata 2", y:3 }, { x:"Mar Del Plata 5", y:3 }, { x:"Boedo", y:2 }, { x:"Lomas De Zamora 5", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Mar Del Plata 3", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Caseros 1", y:1 }, { x:"El Jaguel", y:1 }, { x:"Gral Rodriguez", y:1 }, { x:"Haedo", y:1 }, { x:"La Plata 2", y:1 }, { x:"Liniers 1", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Luján", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Wilde", y:1 }],
    },
    feb26: {
      "total": [{ x:"Pellegrini", y:17 }, { x:"Ezeiza", y:12 }, { x:"Ciudadela", y:11 }, { x:"Garin", y:11 }, { x:"Lomas De Zamora 5", y:10 }, { x:"Monte Grande 1", y:10 }, { x:"Munro", y:8 }, { x:"San Justo 1", y:7 }, { x:"Caseros 1", y:6 }, { x:"Olivos", y:5 }, { x:"Pte Saavedra", y:5 }, { x:"Grand Bourg", y:4 }, { x:"Haedo", y:4 }, { x:"Jose Leon Suarez", y:4 }, { x:"Laferrere 1", y:4 }, { x:"Mar Del Plata 1", y:4 }, { x:"Quilmes 2", y:4 }, { x:"Rosario 3", y:4 }, { x:"Villa Ballester 2", y:4 }, { x:"Villa Urquiza", y:4 }, { x:"Virreyes", y:4 }, { x:"Adelina", y:3 }, { x:"Jose C Paz 2", y:3 }, { x:"Moron 3", y:3 }, { x:"Ramos Mejia 3", y:3 }, { x:"San Isidro 1", y:3 }, { x:"San Justo 3", y:3 }, { x:"Santos Lugares", y:3 }, { x:"Wilde", y:3 }, { x:"Benavidez", y:2 }, { x:"Boedo", y:2 }, { x:"Corrientes 2", y:2 }, { x:"Corrientes 3", y:2 }, { x:"El Palomar", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Laferrere 2", y:2 }, { x:"Lanus 2", y:2 }, { x:"Lomas Del Mirador", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Luján", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Monte Grande 2", y:2 }, { x:"Pilar 2", y:2 }, { x:"Pueyrredon 1", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"San Fernando", y:2 }, { x:"San Justo 2", y:2 }, { x:"Sourdeaux", y:2 }, { x:"Tapiales", y:2 }, { x:"Tigre", y:2 }, { x:"Vicente Lopez", y:2 }, { x:"Boulogne", y:1 }, { x:"Caseros 2", y:1 }, { x:"Del Viso", y:1 }, { x:"Entre Rios", y:1 }, { x:"Escobar 1", y:1 }, { x:"Flores 1", y:1 }, { x:"Lanus 3", y:1 }, { x:"Liniers 1", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Lomas De Zamora 2", y:1 }, { x:"Maquinista Savio", y:1 }, { x:"Maschwitz", y:1 }, { x:"Merlo 3", y:1 }, { x:"Pacheco 1", y:1 }, { x:"Pilar 1", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Santa Fe", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Villa Ballester 1", y:1 }, { x:"Zarate", y:1 }],
      "Agustín Sbampato": [{ x:"Ezeiza", y:12 }, { x:"Monte Grande 1", y:10 }, { x:"Mar Del Plata 1", y:4 }, { x:"Quilmes 2", y:4 }, { x:"Wilde", y:3 }, { x:"Lanus 2", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Monte Grande 2", y:2 }, { x:"Lanus 3", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Tristan Suarez", y:1 }],
      "Gustavo Cabrera": [{ x:"San Justo 1", y:7 }, { x:"Caseros 1", y:6 }, { x:"Grand Bourg", y:4 }, { x:"Laferrere 1", y:4 }, { x:"Jose C Paz 2", y:3 }, { x:"San Justo 3", y:3 }, { x:"Santos Lugares", y:3 }, { x:"El Palomar", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Laferrere 2", y:2 }, { x:"Lomas Del Mirador", y:2 }, { x:"Pilar 2", y:2 }, { x:"San Justo 2", y:2 }, { x:"Sourdeaux", y:2 }, { x:"Tapiales", y:2 }, { x:"Caseros 2", y:1 }, { x:"Del Viso", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Pilar 1", y:1 }],
      "Lucía Vélez": [{ x:"Haedo", y:4 }, { x:"Moron 3", y:3 }, { x:"Ramos Mejia 3", y:3 }, { x:"Gral Rodriguez", y:2 }, { x:"Luján", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Merlo 3", y:1 }, { x:"Ramos Mejia 2", y:1 }],
      "Marcelo Biurra": [{ x:"Garin", y:11 }, { x:"Munro", y:8 }, { x:"Olivos", y:5 }, { x:"Jose Leon Suarez", y:4 }, { x:"Pte Saavedra", y:4 }, { x:"Rosario 3", y:4 }, { x:"Villa Ballester 2", y:4 }, { x:"Virreyes", y:4 }, { x:"Adelina", y:3 }, { x:"San Isidro 1", y:3 }, { x:"Benavidez", y:2 }, { x:"San Fernando", y:2 }, { x:"Tigre", y:2 }, { x:"Vicente Lopez", y:2 }, { x:"Boulogne", y:1 }, { x:"Escobar 1", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Maquinista Savio", y:1 }, { x:"Maschwitz", y:1 }, { x:"Pacheco 1", y:1 }, { x:"Villa Ballester 1", y:1 }, { x:"Zarate", y:1 }],
      "Otros": [{ x:"Pellegrini", y:17 }, { x:"Ciudadela", y:11 }, { x:"Lomas De Zamora 5", y:10 }, { x:"Villa Urquiza", y:4 }, { x:"Boedo", y:2 }, { x:"Corrientes 2", y:2 }, { x:"Corrientes 3", y:2 }, { x:"Pueyrredon 1", y:2 }, { x:"Entre Rios", y:1 }, { x:"Flores 1", y:1 }, { x:"Liniers 1", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Lomas De Zamora 2", y:1 }, { x:"Pte Saavedra", y:1 }, { x:"Santa Fe", y:1 }],
    },
    mar26: {
      "total": [{ x:"Corrientes 2", y:10 }, { x:"Escobar 1", y:10 }, { x:"Lomas De Zamora 5", y:10 }, { x:"Santa Fe", y:10 }, { x:"Villa Ballester 2", y:10 }, { x:"Tristan Suarez", y:9 }, { x:"Munro", y:8 }, { x:"Corrientes 3", y:7 }, { x:"E.Adrogue", y:7 }, { x:"Monte Grande 1", y:7 }, { x:"Ciudadela", y:6 }, { x:"Corrientes 1", y:6 }, { x:"Moron 5", y:6 }, { x:"Pueyrredon 1", y:6 }, { x:"Pueyrredon 2", y:6 }, { x:"San Miguel 1", y:6 }, { x:"Boedo", y:5 }, { x:"Caseros 2", y:5 }, { x:"Garin", y:5 }, { x:"Lanus 3", y:5 }, { x:"Lavalle 1", y:5 }, { x:"Liniers 1", y:5 }, { x:"Liniers 2", y:5 }, { x:"Maquinista Savio", y:5 }, { x:"Mar Del Plata 4", y:5 }, { x:"Rosario 1", y:5 }, { x:"Villa Ballester 1", y:5 }, { x:"Wilde", y:5 }, { x:"Corrientes 4", y:4 }, { x:"Ezeiza", y:4 }, { x:"Hurlingham 2", y:4 }, { x:"Jose Leon Suarez", y:4 }, { x:"Lomas De Zamora 4", y:4 }, { x:"Luján", y:4 }, { x:"Mar Del Plata 1", y:4 }, { x:"Maschwitz", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"Ramos Mejia 1", y:4 }, { x:"Ramos Mejia 2", y:4 }, { x:"Santos Lugares", y:4 }, { x:"Temperley 2", y:4 }, { x:"Belgrano", y:3 }, { x:"Berazategui 1", y:3 }, { x:"Caseros 1", y:3 }, { x:"El Jaguel", y:3 }, { x:"El Palomar", y:3 }, { x:"Hurlingham 1", y:3 }, { x:"La Plata 1", y:3 }, { x:"Laferrere 2", y:3 }, { x:"Mar Del Plata 5", y:3 }, { x:"Merlo 1", y:3 }, { x:"Olivos", y:3 }, { x:"Pacheco 2", y:3 }, { x:"Padua", y:3 }, { x:"Rosario 2", y:3 }, { x:"San Miguel 2", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Alberti", y:2 }, { x:"Banfield", y:2 }, { x:"Bella Vista", y:2 }, { x:"Boulogne", y:2 }, { x:"Caballito 1", y:2 }, { x:"Caballito 2", y:2 }, { x:"Glew", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"Haedo", y:2 }, { x:"La Plata 4", y:2 }, { x:"Lanus 2", y:2 }, { x:"Lomas De Zamora 1", y:2 }, { x:"Lomas De Zamora 2", y:2 }, { x:"Mar Del Plata 2", y:2 }, { x:"Merlo 3", y:2 }, { x:"Moreno 2", y:2 }, { x:"Moron 3", y:2 }, { x:"Pacheco 1", y:2 }, { x:"Pilar 1", y:2 }, { x:"Pompeya", y:2 }, { x:"Pte Saavedra", y:2 }, { x:"Ramos Mejia 3", y:2 }, { x:"Rosario 3", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Villa Urquiza", y:2 }, { x:"Adelina", y:1 }, { x:"Chilavert", y:1 }, { x:"Entre Rios", y:1 }, { x:"Jose C Paz 1", y:1 }, { x:"Jose C Paz 2", y:1 }, { x:"Laferrere 1", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Merlo 2", y:1 }, { x:"Monte Grande 2", y:1 }, { x:"Moron 2", y:1 }, { x:"Moron 4", y:1 }, { x:"Pilar 2", y:1 }, { x:"San Martin 2", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Solano", y:1 }, { x:"Varela 1", y:1 }, { x:"Williams Morris", y:1 }, { x:"Zarate", y:1 }],
      "Agustín Sbampato": [{ x:"Tristan Suarez", y:9 }, { x:"E.Adrogue", y:7 }, { x:"Monte Grande 1", y:7 }, { x:"Lanus 3", y:5 }, { x:"Mar Del Plata 4", y:5 }, { x:"Wilde", y:5 }, { x:"Mar Del Plata 1", y:4 }, { x:"Temperley 2", y:4 }, { x:"Berazategui 1", y:3 }, { x:"El Jaguel", y:3 }, { x:"Ezeiza", y:3 }, { x:"La Plata 1", y:3 }, { x:"Mar Del Plata 5", y:3 }, { x:"Banfield", y:2 }, { x:"Glew", y:2 }, { x:"La Plata 4", y:2 }, { x:"Lanus 2", y:2 }, { x:"Mar Del Plata 2", y:2 }, { x:"Monte Grande 2", y:1 }, { x:"Solano", y:1 }, { x:"Varela 1", y:1 }],
      "Gustavo Cabrera": [{ x:"San Miguel 1", y:6 }, { x:"Caseros 2", y:5 }, { x:"Hurlingham 2", y:4 }, { x:"Santos Lugares", y:4 }, { x:"Caseros 1", y:3 }, { x:"El Palomar", y:3 }, { x:"Hurlingham 1", y:3 }, { x:"Laferrere 2", y:3 }, { x:"San Miguel 2", y:3 }, { x:"Alberti", y:2 }, { x:"Bella Vista", y:2 }, { x:"Pilar 1", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Jose C Paz 1", y:1 }, { x:"Jose C Paz 2", y:1 }, { x:"Laferrere 1", y:1 }, { x:"Pilar 2", y:1 }, { x:"San Miguel 3", y:1 }, { x:"Williams Morris", y:1 }],
      "Lucía Vélez": [{ x:"Moron 5", y:6 }, { x:"Luján", y:4 }, { x:"Rafael Castillo", y:4 }, { x:"Ramos Mejia 1", y:4 }, { x:"Ramos Mejia 2", y:4 }, { x:"Merlo 1", y:3 }, { x:"Padua", y:3 }, { x:"Gral Rodriguez", y:2 }, { x:"Haedo", y:2 }, { x:"Merlo 3", y:2 }, { x:"Moreno 2", y:2 }, { x:"Moron 3", y:2 }, { x:"Ramos Mejia 3", y:2 }, { x:"Merlo 2", y:1 }, { x:"Moron 2", y:1 }, { x:"Moron 4", y:1 }],
      "Marcelo Biurra": [{ x:"Escobar 1", y:10 }, { x:"Villa Ballester 2", y:10 }, { x:"Munro", y:8 }, { x:"Garin", y:5 }, { x:"Maquinista Savio", y:5 }, { x:"Rosario 1", y:5 }, { x:"Villa Ballester 1", y:5 }, { x:"Jose Leon Suarez", y:4 }, { x:"Maschwitz", y:4 }, { x:"Olivos", y:3 }, { x:"Pacheco 2", y:3 }, { x:"Rosario 2", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Boulogne", y:2 }, { x:"Pacheco 1", y:2 }, { x:"Pte Saavedra", y:2 }, { x:"Rosario 3", y:2 }, { x:"Adelina", y:1 }, { x:"Los Polvorines", y:1 }, { x:"San Martin 2", y:1 }, { x:"Zarate", y:1 }],
      "Otros": [{ x:"Corrientes 2", y:10 }, { x:"Lomas De Zamora 5", y:10 }, { x:"Santa Fe", y:10 }, { x:"Corrientes 3", y:7 }, { x:"Ciudadela", y:6 }, { x:"Corrientes 1", y:6 }, { x:"Pueyrredon 1", y:6 }, { x:"Pueyrredon 2", y:6 }, { x:"Boedo", y:5 }, { x:"Lavalle 1", y:5 }, { x:"Liniers 1", y:5 }, { x:"Liniers 2", y:5 }, { x:"Corrientes 4", y:4 }, { x:"Lomas De Zamora 4", y:4 }, { x:"Belgrano", y:3 }, { x:"Caballito 1", y:2 }, { x:"Caballito 2", y:2 }, { x:"Lomas De Zamora 1", y:2 }, { x:"Lomas De Zamora 2", y:2 }, { x:"Pompeya", y:2 }, { x:"Villa Urquiza", y:2 }, { x:"Chilavert", y:1 }, { x:"Entre Rios", y:1 }, { x:"Ezeiza", y:1 }],
    },
    abr26: {
      "total": [{ x:"Cruce Varela", y:12 }, { x:"Gonzalez Catan", y:12 }, { x:"Barracas", y:10 }, { x:"Constitucion", y:10 }, { x:"Monte Grande 1", y:9 }, { x:"Wilde", y:7 }, { x:"Boulogne", y:6 }, { x:"Flores 1", y:6 }, { x:"Tristan Suarez", y:6 }, { x:"Virreyes", y:6 }, { x:"Berazategui 1", y:5 }, { x:"Caballito 1", y:5 }, { x:"Corrientes 3", y:5 }, { x:"Ituzaingo", y:5 }, { x:"Moron 2", y:5 }, { x:"Pacheco 2", y:5 }, { x:"Banfield", y:4 }, { x:"Corrientes 4", y:4 }, { x:"E.Adrogue", y:4 }, { x:"Gerli", y:4 }, { x:"Hurlingham 2", y:4 }, { x:"Lanus 2", y:4 }, { x:"Lomas De Zamora 3", y:4 }, { x:"Moron 5", y:4 }, { x:"Munro", y:4 }, { x:"Olivos", y:4 }, { x:"Pellegrini", y:4 }, { x:"Rosario 2", y:4 }, { x:"San Fernando", y:4 }, { x:"Solano", y:4 }, { x:"Villa Ballester 1", y:4 }, { x:"Adelina", y:3 }, { x:"Benavidez", y:3 }, { x:"Ciudadela", y:3 }, { x:"Crovara", y:3 }, { x:"Ezeiza", y:3 }, { x:"Garin", y:3 }, { x:"Haedo", y:3 }, { x:"Maquinista Savio", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"San Miguel 1", y:3 }, { x:"San Nicolas", y:3 }, { x:"Santa Fe", y:3 }, { x:"Sourdeaux", y:3 }, { x:"Villa Urquiza", y:3 }, { x:"Williams Morris", y:3 }, { x:"Zarate", y:3 }, { x:"Belgrano", y:2 }, { x:"Bella Vista", y:2 }, { x:"Chilavert", y:2 }, { x:"Claypole", y:2 }, { x:"Corrientes 1", y:2 }, { x:"Corrientes 2", y:2 }, { x:"Del Viso", y:2 }, { x:"El Jaguel", y:2 }, { x:"Entre Rios", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"Jose C Paz 2", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Maschwitz", y:2 }, { x:"Pacheco 1", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Quilmes 3", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Retiro", y:2 }, { x:"Rosario 1", y:2 }, { x:"San Isidro 2", y:2 }, { x:"San Justo 3", y:2 }, { x:"San Martin 1", y:2 }, { x:"Vicente Lopez", y:2 }, { x:"Boedo", y:1 }, { x:"Caseros 1", y:1 }, { x:"Caseros 2", y:1 }, { x:"Don Torcuato", y:1 }, { x:"El Palomar", y:1 }, { x:"Escobar 1", y:1 }, { x:"Glew", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Jose Leon Suarez", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Lomas De Zamora 2", y:1 }, { x:"Lomas De Zamora 4", y:1 }, { x:"Mar Del Plata 4", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Merlo 1", y:1 }, { x:"Merlo 2", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 3", y:1 }, { x:"Moron 4", y:1 }, { x:"Pilar 1", y:1 }, { x:"Pilar 2", y:1 }, { x:"Pompeya", y:1 }, { x:"Pueyrredon 1", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Ramos Mejia 3", y:1 }, { x:"San Isidro 1", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Justo 2", y:1 }, { x:"San Martin 2", y:1 }, { x:"Tapiales", y:1 }, { x:"Temperley 1", y:1 }, { x:"Temperley 2", y:1 }, { x:"Tigre", y:1 }, { x:"Varela 1", y:1 }],
      "Agustín Sbampato": [{ x:"Cruce Varela", y:12 }, { x:"Monte Grande 1", y:9 }, { x:"Wilde", y:7 }, { x:"Tristan Suarez", y:6 }, { x:"Berazategui 1", y:5 }, { x:"Banfield", y:4 }, { x:"E.Adrogue", y:4 }, { x:"Gerli", y:4 }, { x:"Lanus 2", y:4 }, { x:"Solano", y:4 }, { x:"Ezeiza", y:3 }, { x:"Claypole", y:2 }, { x:"El Jaguel", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Quilmes 1", y:2 }, { x:"Quilmes 3", y:2 }, { x:"Glew", y:1 }, { x:"Mar Del Plata 4", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Temperley 1", y:1 }, { x:"Temperley 2", y:1 }, { x:"Varela 1", y:1 }],
      "Gustavo Cabrera": [{ x:"Gonzalez Catan", y:12 }, { x:"Hurlingham 2", y:4 }, { x:"Crovara", y:3 }, { x:"San Miguel 1", y:3 }, { x:"Sourdeaux", y:3 }, { x:"Williams Morris", y:3 }, { x:"Bella Vista", y:2 }, { x:"Del Viso", y:2 }, { x:"Jose C Paz 2", y:2 }, { x:"San Justo 3", y:2 }, { x:"Caseros 1", y:1 }, { x:"Caseros 2", y:1 }, { x:"Don Torcuato", y:1 }, { x:"El Palomar", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Pilar 1", y:1 }, { x:"Pilar 2", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Justo 2", y:1 }, { x:"Tapiales", y:1 }],
      "Lucía Vélez": [{ x:"Ituzaingo", y:5 }, { x:"Moron 2", y:5 }, { x:"Moron 5", y:4 }, { x:"Haedo", y:3 }, { x:"Gral Rodriguez", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Merlo 1", y:1 }, { x:"Merlo 2", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 3", y:1 }, { x:"Moron 4", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Ramos Mejia 3", y:1 }],
      "Marcelo Biurra": [{ x:"Boulogne", y:6 }, { x:"Virreyes", y:6 }, { x:"Pacheco 2", y:5 }, { x:"Munro", y:4 }, { x:"Olivos", y:4 }, { x:"Rosario 2", y:4 }, { x:"San Fernando", y:4 }, { x:"Villa Ballester 1", y:4 }, { x:"Adelina", y:3 }, { x:"Benavidez", y:3 }, { x:"Garin", y:3 }, { x:"Maquinista Savio", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"San Nicolas", y:3 }, { x:"Zarate", y:3 }, { x:"Maschwitz", y:2 }, { x:"Pacheco 1", y:2 }, { x:"Rosario 1", y:2 }, { x:"San Isidro 2", y:2 }, { x:"San Martin 1", y:2 }, { x:"Vicente Lopez", y:2 }, { x:"Escobar 1", y:1 }, { x:"Jose Leon Suarez", y:1 }, { x:"San Isidro 1", y:1 }, { x:"San Martin 2", y:1 }, { x:"Tigre", y:1 }],
      "Otros": [{ x:"Barracas", y:10 }, { x:"Constitucion", y:10 }, { x:"Flores 1", y:6 }, { x:"Caballito 1", y:5 }, { x:"Corrientes 3", y:5 }, { x:"Corrientes 4", y:4 }, { x:"Lomas De Zamora 3", y:4 }, { x:"Pellegrini", y:4 }, { x:"Ciudadela", y:3 }, { x:"Santa Fe", y:3 }, { x:"Villa Urquiza", y:3 }, { x:"Belgrano", y:2 }, { x:"Chilavert", y:2 }, { x:"Corrientes 1", y:2 }, { x:"Corrientes 2", y:2 }, { x:"Entre Rios", y:2 }, { x:"Retiro", y:2 }, { x:"Boedo", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 1", y:1 }, { x:"Lomas De Zamora 2", y:1 }, { x:"Lomas De Zamora 4", y:1 }, { x:"Pompeya", y:1 }, { x:"Pueyrredon 1", y:1 }],
    },
    may26: {
      "total": [{ x:"Lavalle 1", y:11 }, { x:"Varela 2", y:11 }, { x:"Pueyrredon 2", y:9 }, { x:"Retiro", y:9 }, { x:"Escobar 1", y:8 }, { x:"Caballito 1", y:7 }, { x:"Flores 1", y:7 }, { x:"Munro", y:7 }, { x:"Pellegrini", y:7 }, { x:"Boulogne", y:6 }, { x:"Caseros 2", y:6 }, { x:"Ituzaingo", y:6 }, { x:"Paso Del Rey", y:6 }, { x:"Boedo", y:5 }, { x:"Corrientes 4", y:5 }, { x:"Maquinista Savio", y:5 }, { x:"Pacheco 1", y:5 }, { x:"Pte Saavedra", y:5 }, { x:"San Fernando", y:5 }, { x:"Tristan Suarez", y:5 }, { x:"Corrientes 1", y:4 }, { x:"Florida", y:4 }, { x:"Grand Bourg", y:4 }, { x:"Hurlingham 1", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"Quilmes 3", y:4 }, { x:"San Miguel 1", y:4 }, { x:"Barracas", y:3 }, { x:"Benavidez", y:3 }, { x:"Corrientes 2", y:3 }, { x:"Ezeiza", y:3 }, { x:"Garin", y:3 }, { x:"Gerli", y:3 }, { x:"Laferrere 1", y:3 }, { x:"Mar Del Plata 5", y:3 }, { x:"Monte Grande 2", y:3 }, { x:"Olivos", y:3 }, { x:"Quilmes 1", y:3 }, { x:"San Isidro 2", y:3 }, { x:"San Justo 2", y:3 }, { x:"San Justo 3", y:3 }, { x:"San Miguel 2", y:3 }, { x:"Varela 1", y:3 }, { x:"Wilde", y:3 }, { x:"Alberti", y:2 }, { x:"Belgrano", y:2 }, { x:"Caballito 2", y:2 }, { x:"Chilavert", y:2 }, { x:"Claypole", y:2 }, { x:"Corrientes 3", y:2 }, { x:"Del Viso", y:2 }, { x:"Entre Rios", y:2 }, { x:"Glew", y:2 }, { x:"Hurlingham 2", y:2 }, { x:"Jose C Paz 1", y:2 }, { x:"Liniers 1", y:2 }, { x:"Lomas De Zamora 5", y:2 }, { x:"Martinez", y:2 }, { x:"Maschwitz", y:2 }, { x:"Moron 3", y:2 }, { x:"Moron 5", y:2 }, { x:"Pacheco 2", y:2 }, { x:"Pilar 2", y:2 }, { x:"Pueyrredon 1", y:2 }, { x:"Rosario 2", y:2 }, { x:"San Isidro 1", y:2 }, { x:"San Martin 1", y:2 }, { x:"San Martin 2", y:2 }, { x:"Santos Lugares", y:2 }, { x:"Villa Ballester 1", y:2 }, { x:"Zarate", y:2 }, { x:"Berazategui 1", y:1 }, { x:"Caseros 1", y:1 }, { x:"Cruce Varela", y:1 }, { x:"Gonzalez Catan", y:1 }, { x:"Jose C Paz 2", y:1 }, { x:"La Plata 2", y:1 }, { x:"La Plata 4", y:1 }, { x:"Lanus 3", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 3", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Luján", y:1 }, { x:"Merlo 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Pilar 1", y:1 }, { x:"Pompeya", y:1 }, { x:"Quilmes 2", y:1 }, { x:"Ramos Mejia 3", y:1 }, { x:"Rosario 3", y:1 }, { x:"Solano", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Talar", y:1 }, { x:"Tapiales", y:1 }, { x:"Temperley 1", y:1 }, { x:"Temperley 2", y:1 }, { x:"Villa Urquiza", y:1 }, { x:"Virreyes", y:1 }, { x:"Williams Morris", y:1 }],
      "Agustín Sbampato": [{ x:"Varela 2", y:11 }, { x:"Tristan Suarez", y:5 }, { x:"Monte Grande 1", y:4 }, { x:"Quilmes 3", y:4 }, { x:"Ezeiza", y:3 }, { x:"Gerli", y:3 }, { x:"Mar Del Plata 5", y:3 }, { x:"Monte Grande 2", y:3 }, { x:"Quilmes 1", y:3 }, { x:"Varela 1", y:3 }, { x:"Wilde", y:3 }, { x:"Claypole", y:2 }, { x:"Glew", y:2 }, { x:"Berazategui 1", y:1 }, { x:"Cruce Varela", y:1 }, { x:"La Plata 2", y:1 }, { x:"La Plata 4", y:1 }, { x:"Lanus 3", y:1 }, { x:"Paso Del Rey", y:1 }, { x:"Quilmes 2", y:1 }, { x:"Solano", y:1 }, { x:"Temperley 1", y:1 }, { x:"Temperley 2", y:1 }],
      "Gustavo Cabrera": [{ x:"Caseros 2", y:6 }, { x:"Grand Bourg", y:4 }, { x:"Hurlingham 1", y:4 }, { x:"San Miguel 1", y:4 }, { x:"Laferrere 1", y:3 }, { x:"San Justo 2", y:3 }, { x:"San Justo 3", y:3 }, { x:"San Miguel 2", y:3 }, { x:"Alberti", y:2 }, { x:"Del Viso", y:2 }, { x:"Hurlingham 2", y:2 }, { x:"Jose C Paz 1", y:2 }, { x:"Pilar 2", y:2 }, { x:"Santos Lugares", y:2 }, { x:"Caseros 1", y:1 }, { x:"Gonzalez Catan", y:1 }, { x:"Jose C Paz 2", y:1 }, { x:"Lomas Del Mirador", y:1 }, { x:"Pilar 1", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Tapiales", y:1 }, { x:"Williams Morris", y:1 }],
      "Ivo Pisaniello": [{ x:"Lavalle 1", y:11 }, { x:"Pueyrredon 2", y:7 }, { x:"Corrientes 4", y:5 }, { x:"Retiro", y:5 }, { x:"Corrientes 1", y:4 }, { x:"Florida", y:4 }, { x:"Pellegrini", y:4 }, { x:"Barracas", y:3 }, { x:"Caballito 1", y:3 }, { x:"Corrientes 2", y:3 }, { x:"Caballito 2", y:2 }, { x:"Chilavert", y:2 }, { x:"Corrientes 3", y:2 }, { x:"Entre Rios", y:2 }, { x:"Flores 1", y:2 }, { x:"Lomas De Zamora 5", y:2 }, { x:"Belgrano", y:1 }, { x:"Boedo", y:1 }, { x:"Liniers 1", y:1 }, { x:"Liniers 2", y:1 }, { x:"Lomas De Zamora 3", y:1 }, { x:"Pompeya", y:1 }, { x:"Pte Saavedra", y:1 }, { x:"Villa Urquiza", y:1 }],
      "Lucía Vélez": [{ x:"Ituzaingo", y:6 }, { x:"Paso Del Rey", y:5 }, { x:"Moron 3", y:2 }, { x:"Moron 5", y:2 }, { x:"Luján", y:1 }, { x:"Merlo 1", y:1 }, { x:"Moron 2", y:1 }, { x:"Ramos Mejia 3", y:1 }],
      "Marcelo Biurra": [{ x:"Escobar 1", y:8 }, { x:"Munro", y:7 }, { x:"Boulogne", y:6 }, { x:"Maquinista Savio", y:5 }, { x:"Pacheco 1", y:5 }, { x:"San Fernando", y:5 }, { x:"Pte Saavedra", y:4 }, { x:"Benavidez", y:3 }, { x:"Garin", y:3 }, { x:"Olivos", y:3 }, { x:"San Isidro 2", y:3 }, { x:"Martinez", y:2 }, { x:"Maschwitz", y:2 }, { x:"Pacheco 2", y:2 }, { x:"Rosario 2", y:2 }, { x:"San Isidro 1", y:2 }, { x:"San Martin 1", y:2 }, { x:"San Martin 2", y:2 }, { x:"Villa Ballester 1", y:2 }, { x:"Zarate", y:2 }, { x:"Rosario 3", y:1 }, { x:"Talar", y:1 }, { x:"Virreyes", y:1 }],
      "Otros": [{ x:"Flores 1", y:5 }, { x:"Boedo", y:4 }, { x:"Caballito 1", y:4 }, { x:"Retiro", y:4 }, { x:"Pellegrini", y:3 }, { x:"Pueyrredon 1", y:2 }, { x:"Pueyrredon 2", y:2 }, { x:"Belgrano", y:1 }, { x:"Liniers 1", y:1 }],
    },
    jun26: {
      "total": [{ x:"Rosario 1", y:8 }, { x:"Chilavert", y:7 }, { x:"Lanus 3", y:7 }, { x:"Monte Grande 2", y:7 }, { x:"Retiro", y:7 }, { x:"Villa Urquiza", y:7 }, { x:"Flores 2", y:6 }, { x:"Lavalle 1", y:6 }, { x:"Varela 1", y:6 }, { x:"Belgrano", y:5 }, { x:"Constitucion", y:5 }, { x:"Escobar 1", y:5 }, { x:"Martinez", y:5 }, { x:"Tristan Suarez", y:5 }, { x:"Cruce Varela", y:4 }, { x:"El Palomar", y:4 }, { x:"Ezeiza", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"Munro", y:4 }, { x:"Virreyes", y:4 }, { x:"Berazategui 1", y:3 }, { x:"Caballito 1", y:3 }, { x:"Ciudadela", y:3 }, { x:"Corrientes 3", y:3 }, { x:"Gral Rodriguez", y:3 }, { x:"Grand Bourg", y:3 }, { x:"Laferrere 1", y:3 }, { x:"Liniers 1", y:3 }, { x:"Merlo 2", y:3 }, { x:"Pellegrini", y:3 }, { x:"Santa Fe", y:3 }, { x:"Sourdeaux", y:3 }, { x:"Tapiales", y:3 }, { x:"Banfield", y:2 }, { x:"Corrientes 1", y:2 }, { x:"Corrientes 2", y:2 }, { x:"Del Viso", y:2 }, { x:"Garin", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Hurlingham 2", y:2 }, { x:"Ituzaingo", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Lomas De Zamora 5", y:2 }, { x:"Luján", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Merlo 3", y:2 }, { x:"Moreno 1", y:2 }, { x:"Moron 2", y:2 }, { x:"Moron 3", y:2 }, { x:"Paso Del Rey", y:2 }, { x:"Pompeya", y:2 }, { x:"Pte Saavedra", y:2 }, { x:"Rafael Castillo", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Ramos Mejia 3", y:2 }, { x:"San Justo 2", y:2 }, { x:"San Martin 2", y:2 }, { x:"Temperley 1", y:2 }, { x:"Villa Ballester 1", y:2 }, { x:"Wilde", y:2 }, { x:"Barracas", y:1 }, { x:"Berazategui 2", y:1 }, { x:"Boedo", y:1 }, { x:"Boulogne", y:1 }, { x:"Caseros 2", y:1 }, { x:"Claypole", y:1 }, { x:"Corrientes 4", y:1 }, { x:"E.Adrogue", y:1 }, { x:"El Jaguel", y:1 }, { x:"Entre Rios", y:1 }, { x:"Gerli", y:1 }, { x:"Glew", y:1 }, { x:"Lezama", y:1 }, { x:"Lomas De Zamora 4", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Merlo 1", y:1 }, { x:"Olivos", y:1 }, { x:"Pacheco 2", y:1 }, { x:"Padua", y:1 }, { x:"Quilmes 1", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Rosario 2", y:1 }, { x:"San Fernando", y:1 }, { x:"San Isidro 2", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Miguel 2", y:1 }, { x:"Solano", y:1 }, { x:"Temperley 2", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Varela 2", y:1 }, { x:"Williams Morris", y:1 }],
      "Agustín Sbampato": [{ x:"Lanus 3", y:7 }, { x:"Monte Grande 2", y:7 }, { x:"Varela 1", y:6 }, { x:"Tristan Suarez", y:5 }, { x:"Cruce Varela", y:4 }, { x:"Ezeiza", y:4 }, { x:"Monte Grande 1", y:4 }, { x:"Berazategui 1", y:3 }, { x:"Banfield", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Temperley 1", y:2 }, { x:"Wilde", y:2 }, { x:"Berazategui 2", y:1 }, { x:"Claypole", y:1 }, { x:"El Jaguel", y:1 }, { x:"Gerli", y:1 }, { x:"Glew", y:1 }, { x:"Lezama", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Quilmes 1", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Solano", y:1 }],
      "Gustavo Cabrera": [{ x:"El Palomar", y:4 }, { x:"Grand Bourg", y:3 }, { x:"Laferrere 1", y:3 }, { x:"Sourdeaux", y:3 }, { x:"Tapiales", y:3 }, { x:"Del Viso", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Hurlingham 2", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"San Justo 2", y:2 }, { x:"Caseros 2", y:1 }, { x:"E.Adrogue", y:1 }, { x:"Los Polvorines", y:1 }, { x:"San Isidro 2", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Miguel 2", y:1 }, { x:"Temperley 2", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Virreyes", y:1 }, { x:"Williams Morris", y:1 }],
      "Ivo Pisaniello": [{ x:"Chilavert", y:7 }, { x:"Retiro", y:7 }, { x:"Villa Urquiza", y:7 }, { x:"Flores 2", y:6 }, { x:"Lavalle 1", y:6 }, { x:"Belgrano", y:5 }, { x:"Constitucion", y:5 }, { x:"Caballito 1", y:3 }, { x:"Ciudadela", y:3 }, { x:"Corrientes 3", y:3 }, { x:"Liniers 1", y:3 }, { x:"Pellegrini", y:3 }, { x:"Santa Fe", y:3 }, { x:"Corrientes 1", y:2 }, { x:"Corrientes 2", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Lomas De Zamora 5", y:2 }, { x:"Pompeya", y:2 }, { x:"Barracas", y:1 }, { x:"Boedo", y:1 }, { x:"Corrientes 4", y:1 }, { x:"Entre Rios", y:1 }, { x:"Lomas De Zamora 4", y:1 }],
      "Lucía Vélez": [{ x:"Gral Rodriguez", y:3 }, { x:"Merlo 2", y:3 }, { x:"Ituzaingo", y:2 }, { x:"Luján", y:2 }, { x:"Merlo 3", y:2 }, { x:"Moreno 1", y:2 }, { x:"Moron 2", y:2 }, { x:"Moron 3", y:2 }, { x:"Paso Del Rey", y:2 }, { x:"Rafael Castillo", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Ramos Mejia 3", y:2 }, { x:"Merlo 1", y:1 }, { x:"Padua", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Varela 2", y:1 }],
      "Marcelo Biurra": [{ x:"Rosario 1", y:8 }, { x:"Escobar 1", y:5 }, { x:"Martinez", y:5 }, { x:"Munro", y:4 }, { x:"Virreyes", y:3 }, { x:"Garin", y:2 }, { x:"Pte Saavedra", y:2 }, { x:"San Martin 2", y:2 }, { x:"Villa Ballester 1", y:2 }, { x:"Boulogne", y:1 }, { x:"Olivos", y:1 }, { x:"Pacheco 2", y:1 }, { x:"Rosario 2", y:1 }, { x:"San Fernando", y:1 }],
    },
    jul26: {
      "total": [{ x:"Flores 2", y:13 }, { x:"Villa Del Parque", y:12 }, { x:"Escobar 2", y:9 }, { x:"Pellegrini", y:7 }, { x:"Chilavert", y:5 }, { x:"Cruce Varela", y:5 }, { x:"San Fernando", y:5 }, { x:"Ciudadela", y:4 }, { x:"Pacheco 2", y:4 }, { x:"Villa Urquiza", y:4 }, { x:"Boedo", y:3 }, { x:"Boulogne", y:3 }, { x:"Caseros 1", y:3 }, { x:"Crovara", y:3 }, { x:"Entre Rios", y:3 }, { x:"Flores 1", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"Rosario 1", y:3 }, { x:"San Isidro 2", y:3 }, { x:"Williams Morris", y:3 }, { x:"Barracas", y:2 }, { x:"Constitucion", y:2 }, { x:"Corrientes 1", y:2 }, { x:"Corrientes 3", y:2 }, { x:"El Palomar", y:2 }, { x:"Florida", y:2 }, { x:"Grand Bourg", y:2 }, { x:"La Plata 1", y:2 }, { x:"Lanus 3", y:2 }, { x:"Liniers 2", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Martinez", y:2 }, { x:"Monte Grande 2", y:2 }, { x:"Pompeya", y:2 }, { x:"Rosario 2", y:2 }, { x:"San Isidro 1", y:2 }, { x:"San Martin 1", y:2 }, { x:"Sourdeaux", y:2 }, { x:"Tigre", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Belgrano", y:1 }, { x:"Berazategui 1", y:1 }, { x:"Caseros 2", y:1 }, { x:"Corrientes 4", y:1 }, { x:"Cruce Castelar", y:1 }, { x:"Del Viso", y:1 }, { x:"E.Adrogue", y:1 }, { x:"Ezeiza", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Ituzaingo", y:1 }, { x:"Laferrere 1", y:1 }, { x:"Lezama", y:1 }, { x:"Liniers 1", y:1 }, { x:"Lomas De Zamora 3", y:1 }, { x:"Lomas De Zamora 5", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Mar Del Plata 1", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 4", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Maschwitz", y:1 }, { x:"Merlo 2", y:1 }, { x:"Monte Grande 1", y:1 }, { x:"Moreno 1", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 4", y:1 }, { x:"Munro", y:1 }, { x:"Pacheco 1", y:1 }, { x:"Paso Del Rey", y:1 }, { x:"Pilar 1", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Retiro", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Justo 3", y:1 }, { x:"San Martin 2", y:1 }, { x:"San Nicolas", y:1 }, { x:"Santa Fe", y:1 }, { x:"Solano", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Varela 1", y:1 }, { x:"Villa Ballester 2", y:1 }, { x:"Wilde", y:1 }],
      "Agustín Sbampato": [{ x:"Cruce Varela", y:5 }, { x:"La Plata 1", y:2 }, { x:"Lanus 3", y:2 }, { x:"Monte Grande 2", y:2 }, { x:"Berazategui 1", y:1 }, { x:"E.Adrogue", y:1 }, { x:"Ezeiza", y:1 }, { x:"Lezama", y:1 }, { x:"Mar Del Plata 1", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 4", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Monte Grande 1", y:1 }, { x:"Quilmes 3", y:1 }, { x:"Solano", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Varela 1", y:1 }, { x:"Wilde", y:1 }],
      "Gustavo Cabrera": [{ x:"Caseros 1", y:3 }, { x:"Crovara", y:3 }, { x:"Williams Morris", y:3 }, { x:"El Palomar", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Sourdeaux", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Caseros 2", y:1 }, { x:"Cruce Castelar", y:1 }, { x:"Del Viso", y:1 }, { x:"Hurlingham 1", y:1 }, { x:"Laferrere 1", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Pilar 1", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Justo 3", y:1 }],
      "Ivo Pisaniello": [{ x:"Flores 2", y:13 }, { x:"Villa Del Parque", y:12 }, { x:"Pellegrini", y:7 }, { x:"Chilavert", y:5 }, { x:"Ciudadela", y:4 }, { x:"Villa Urquiza", y:4 }, { x:"Boedo", y:3 }, { x:"Entre Rios", y:3 }, { x:"Flores 1", y:3 }, { x:"Barracas", y:2 }, { x:"Constitucion", y:2 }, { x:"Corrientes 1", y:2 }, { x:"Corrientes 3", y:2 }, { x:"Florida", y:2 }, { x:"Liniers 2", y:2 }, { x:"Pompeya", y:2 }, { x:"Belgrano", y:1 }, { x:"Corrientes 4", y:1 }, { x:"Liniers 1", y:1 }, { x:"Lomas De Zamora 3", y:1 }, { x:"Lomas De Zamora 5", y:1 }, { x:"Retiro", y:1 }, { x:"Santa Fe", y:1 }],
      "Lucía Vélez": [{ x:"Ituzaingo", y:1 }, { x:"Merlo 2", y:1 }, { x:"Moreno 1", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 4", y:1 }, { x:"Paso Del Rey", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Ramos Mejia 2", y:1 }],
      "Marcelo Biurra": [{ x:"Escobar 2", y:9 }, { x:"San Fernando", y:5 }, { x:"Pacheco 2", y:4 }, { x:"Boulogne", y:3 }, { x:"Pte Saavedra", y:3 }, { x:"Rosario 1", y:3 }, { x:"San Isidro 2", y:3 }, { x:"Martinez", y:2 }, { x:"Rosario 2", y:2 }, { x:"San Isidro 1", y:2 }, { x:"San Martin 1", y:2 }, { x:"Tigre", y:2 }, { x:"Maschwitz", y:1 }, { x:"Munro", y:1 }, { x:"Pacheco 1", y:1 }, { x:"San Martin 2", y:1 }, { x:"San Nicolas", y:1 }, { x:"Villa Ballester 2", y:1 }],
    },
    ago26: {
      "total": [{ x:"Lanus 4", y:12 }, { x:"Corrientes 4", y:8 }, { x:"Ciudadela", y:6 }, { x:"Martinez", y:6 }, { x:"Rosario 1", y:6 }, { x:"Santa Fe", y:6 }, { x:"Barracas", y:5 }, { x:"Boedo", y:5 }, { x:"Caballito 1", y:5 }, { x:"Escobar 1", y:5 }, { x:"San Martin 2", y:5 }, { x:"Boulogne", y:4 }, { x:"Casanova", y:4 }, { x:"Crovara", y:4 }, { x:"Del Viso", y:4 }, { x:"Escobar 2", y:4 }, { x:"Gonzalez Catan", y:4 }, { x:"Pacheco 2", y:4 }, { x:"Padua", y:4 }, { x:"San Miguel 2", y:4 }, { x:"Zarate", y:4 }, { x:"Belgrano", y:3 }, { x:"Caballito 2", y:3 }, { x:"Caseros 1", y:3 }, { x:"Ezeiza", y:3 }, { x:"Gral Rodriguez", y:3 }, { x:"Luján", y:3 }, { x:"Pacheco 1", y:3 }, { x:"Pellegrini", y:3 }, { x:"San Fernando", y:3 }, { x:"Santos Lugares", y:3 }, { x:"Villa Ballester 2", y:3 }, { x:"Caseros 2", y:2 }, { x:"Chilavert", y:2 }, { x:"Cruce Castelar", y:2 }, { x:"Flores 1", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Jose C Paz 2", y:2 }, { x:"Liniers 1", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Mar Del Plata 3", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Merlo 1", y:2 }, { x:"Monte Grande 1", y:2 }, { x:"Moron 4", y:2 }, { x:"Pilar 1", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"San Justo 3", y:2 }, { x:"San Miguel 3", y:2 }, { x:"Tapiales", y:2 }, { x:"Temperley 1", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Villa Del Parque", y:2 }, { x:"Villa Urquiza", y:2 }, { x:"Alberti", y:1 }, { x:"Constitucion", y:1 }, { x:"Cruce Varela", y:1 }, { x:"E.Adrogue", y:1 }, { x:"El Jaguel", y:1 }, { x:"Entre Rios", y:1 }, { x:"Flores 2", y:1 }, { x:"Gerli", y:1 }, { x:"Ituzaingo", y:1 }, { x:"Jose C Paz 1", y:1 }, { x:"Lanus 2", y:1 }, { x:"Lavalle 1", y:1 }, { x:"Lavalle 2", y:1 }, { x:"Loma Hermosa", y:1 }, { x:"Lomas De Zamora 4", y:1 }, { x:"Lomas De Zamora 5", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Maschwitz", y:1 }, { x:"Monte Grande 2", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 3", y:1 }, { x:"Moron 5", y:1 }, { x:"Munro", y:1 }, { x:"Paso Del Rey", y:1 }, { x:"Pilar 2", y:1 }, { x:"Pompeya", y:1 }, { x:"Pte Saavedra", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Ramos Mejia 3", y:1 }, { x:"San Isidro 1", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Justo 2", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Tucuman", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Villa Ballester 1", y:1 }, { x:"Virreyes", y:1 }, { x:"Wilde", y:1 }, { x:"Williams Morris", y:1 }],
      "Agustín Sbampato": [{ x:"Lanus 4", y:12 }, { x:"Casanova", y:4 }, { x:"Ciudadela", y:4 }, { x:"Ezeiza", y:3 }, { x:"Mar Del Plata 1", y:2 }, { x:"Mar Del Plata 3", y:2 }, { x:"Mar Del Plata 4", y:2 }, { x:"Monte Grande 1", y:2 }, { x:"Temperley 1", y:2 }, { x:"Cruce Varela", y:1 }, { x:"E.Adrogue", y:1 }, { x:"El Jaguel", y:1 }, { x:"Gerli", y:1 }, { x:"Lanus 2", y:1 }, { x:"Mar Del Plata 2", y:1 }, { x:"Mar Del Plata 5", y:1 }, { x:"Monte Grande 2", y:1 }, { x:"Wilde", y:1 }],
      "Gustavo Cabrera": [{ x:"Crovara", y:4 }, { x:"Del Viso", y:4 }, { x:"Gonzalez Catan", y:4 }, { x:"San Miguel 2", y:4 }, { x:"Caseros 1", y:3 }, { x:"Santos Lugares", y:3 }, { x:"Caseros 2", y:2 }, { x:"Cruce Castelar", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Jose C Paz 2", y:2 }, { x:"Pilar 1", y:2 }, { x:"San Miguel 3", y:2 }, { x:"Tapiales", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Alberti", y:1 }, { x:"Jose C Paz 1", y:1 }, { x:"Loma Hermosa", y:1 }, { x:"Pilar 2", y:1 }, { x:"San Justo 1", y:1 }, { x:"San Justo 2", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Williams Morris", y:1 }],
      "Sebastián Calderón": [{ x:"Corrientes 4", y:8 }, { x:"Santa Fe", y:6 }, { x:"Barracas", y:5 }, { x:"Boedo", y:5 }, { x:"Caballito 1", y:5 }, { x:"Belgrano", y:3 }, { x:"Caballito 2", y:3 }, { x:"Pellegrini", y:3 }, { x:"Chilavert", y:2 }, { x:"Ciudadela", y:2 }, { x:"Flores 1", y:2 }, { x:"Liniers 1", y:2 }, { x:"Villa Del Parque", y:2 }, { x:"Villa Urquiza", y:2 }, { x:"Constitucion", y:1 }, { x:"Entre Rios", y:1 }, { x:"Flores 2", y:1 }, { x:"Lavalle 1", y:1 }, { x:"Lavalle 2", y:1 }, { x:"Lomas De Zamora 4", y:1 }, { x:"Lomas De Zamora 5", y:1 }, { x:"Pompeya", y:1 }, { x:"Tucuman", y:1 }],
      "Lucía Vélez": [{ x:"Padua", y:4 }, { x:"Gral Rodriguez", y:3 }, { x:"Luján", y:3 }, { x:"Merlo 1", y:2 }, { x:"Moron 4", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"San Justo 3", y:2 }, { x:"Ituzaingo", y:1 }, { x:"Moron 1", y:1 }, { x:"Moron 3", y:1 }, { x:"Moron 5", y:1 }, { x:"Paso Del Rey", y:1 }, { x:"Rafael Castillo", y:1 }, { x:"Ramos Mejia 2", y:1 }, { x:"Ramos Mejia 3", y:1 }],
      "Marcelo Biurra": [{ x:"Martinez", y:6 }, { x:"Rosario 1", y:6 }, { x:"Escobar 1", y:5 }, { x:"San Martin 2", y:5 }, { x:"Boulogne", y:4 }, { x:"Escobar 2", y:4 }, { x:"Pacheco 2", y:4 }, { x:"Zarate", y:4 }, { x:"Pacheco 1", y:3 }, { x:"San Fernando", y:3 }, { x:"Villa Ballester 2", y:3 }, { x:"Maschwitz", y:1 }, { x:"Munro", y:1 }, { x:"Pte Saavedra", y:1 }, { x:"San Isidro 1", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Villa Ballester 1", y:1 }, { x:"Virreyes", y:1 }],
    },
    sep26: {
      "total": [{ x:"Aper Parana", y:16 }, { x:"Aper Alsina", y:12 }, { x:"Lavalle 1", y:8 }, { x:"Ciudadela Mania", y:5 }, { x:"Corrientes 1", y:5 }, { x:"Zarate", y:5 }, { x:"Aper Flores 2", y:4 }, { x:"Crovara", y:4 }, { x:"Cruce Castelar", y:4 }, { x:"Lomas Del Mirador", y:4 }, { x:"Luján", y:4 }, { x:"Monte Grande", y:4 }, { x:"Pellegrini", y:4 }, { x:"Pilar 1", y:4 }, { x:"Bella Vista", y:3 }, { x:"Corrientes 2", y:3 }, { x:"Padua", y:3 }, { x:"Ramos Mejia 1", y:3 }, { x:"Casanova Mania", y:2 }, { x:"Caseros 2", y:2 }, { x:"Chilavert", y:2 }, { x:"Ciudadela", y:2 }, { x:"Del Viso", y:2 }, { x:"Ezeiza", y:2 }, { x:"Flores 1", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"Lanus 4", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Moreno 2", y:2 }, { x:"Moron 2", y:2 }, { x:"Moron 3", y:2 }, { x:"Rafael Castillo", y:2 }, { x:"Ramos Mejia 3", y:2 }, { x:"San Martin 1", y:2 }, { x:"San Miguel 2", y:2 }, { x:"Tucuman", y:2 }, { x:"Varela 1", y:2 }, { x:"Belgrano", y:1 }, { x:"Corrientes 4", y:1 }, { x:"Laferrere 2", y:1 }, { x:"Liniers 1", y:1 }, { x:"Pilar 2", y:1 }, { x:"Pueyrredon 2", y:1 }, { x:"San Nicolas", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Villa Ballester 2", y:1 }, { x:"Villa Del Parque", y:1 }, { x:"Villa Urquiza", y:1 }],
      "Agustín Sbampato": [{ x:"Aper Alsina", y:12 }, { x:"Ciudadela Mania", y:5 }, { x:"Monte Grande", y:4 }, { x:"Casanova Mania", y:2 }, { x:"Ezeiza", y:2 }, { x:"Lanus 4", y:2 }, { x:"Varela 1", y:2 }],
      "Gustavo Cabrera": [{ x:"Crovara", y:4 }, { x:"Cruce Castelar", y:4 }, { x:"Pilar 1", y:4 }, { x:"Zarate", y:4 }, { x:"Caseros 2", y:2 }, { x:"Del Viso", y:2 }, { x:"Hurlingham 1", y:2 }, { x:"San Miguel 2", y:2 }, { x:"Bella Vista", y:1 }, { x:"Laferrere 2", y:1 }, { x:"Pilar 2", y:1 }],
      "Sebastián Calderón": [{ x:"Lavalle 1", y:6 }, { x:"Pellegrini", y:4 }, { x:"Chilavert", y:2 }, { x:"Ciudadela", y:2 }, { x:"Flores 1", y:2 }, { x:"Lomas De Zamora 3", y:2 }, { x:"Moron 3", y:2 }, { x:"Tucuman", y:2 }, { x:"Aper Flores 2", y:1 }, { x:"Belgrano", y:1 }, { x:"Liniers 1", y:1 }, { x:"Pueyrredon 2", y:1 }, { x:"Villa Del Parque", y:1 }, { x:"Villa Urquiza", y:1 }],
      "Lucía Vélez": [{ x:"Corrientes 1", y:5 }, { x:"Lomas Del Mirador", y:4 }, { x:"Luján", y:4 }, { x:"Aper Flores 2", y:3 }, { x:"Corrientes 2", y:3 }, { x:"Padua", y:3 }, { x:"Ramos Mejia 1", y:3 }, { x:"Bella Vista", y:2 }, { x:"Lavalle 1", y:2 }, { x:"Moreno 2", y:2 }, { x:"Moron 2", y:2 }, { x:"Rafael Castillo", y:2 }, { x:"Ramos Mejia 3", y:2 }, { x:"Corrientes 4", y:1 }],
      "Marcelo Biurra": [{ x:"Aper Parana", y:16 }, { x:"San Martin 1", y:2 }, { x:"San Nicolas", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Villa Ballester 2", y:1 }, { x:"Zarate", y:1 }],
    },
    oct26: {
      "total": [{ x:"Aper Santa Fe Provincia", y:14 }, { x:"Aper Campana", y:13 }, { x:"Aper Cordoba", y:11 }, { x:"Aper Villa Real", y:8 }, { x:"Lugano", y:7 }, { x:"Zarate", y:6 }, { x:"Boulogne", y:5 }, { x:"Crovara", y:5 }, { x:"Garin", y:5 }, { x:"Benavidez", y:4 }, { x:"Olivos", y:4 }, { x:"Caseros 2", y:3 }, { x:"Mar Del Plata 5", y:3 }, { x:"Pilar 2", y:3 }, { x:"San Miguel 2", y:3 }, { x:"Aper Villa Soldati", y:2 }, { x:"Del Viso", y:2 }, { x:"Jose C Paz 2", y:2 }, { x:"Jose Leon Suarez", y:2 }, { x:"Lanus 4", y:2 }, { x:"Maquinista Savio", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Martinez", y:2 }, { x:"San Martin 1", y:2 }, { x:"Vicente Lopez", y:2 }, { x:"Villa Ballester 1", y:2 }, { x:"Villa Ballester 2", y:2 }, { x:"Alberti", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Maschwitz", y:1 }, { x:"Munro", y:1 }, { x:"Pacheco 1", y:1 }, { x:"Pilar 1", y:1 }, { x:"Saavedra", y:1 }, { x:"San Fernando", y:1 }, { x:"San Martin 2", y:1 }, { x:"Tapiales", y:1 }, { x:"Valentin Alsina", y:1 }],
      "Agustín Sbampato": [{ x:"Mar Del Plata 5", y:3 }, { x:"Lanus 4", y:2 }, { x:"Mar Del Plata 1", y:2 }, { x:"Valentin Alsina", y:1 }],
      "Gustavo Cabrera": [{ x:"Crovara", y:5 }, { x:"Benavidez", y:4 }, { x:"Caseros 2", y:3 }, { x:"Pilar 2", y:3 }, { x:"San Miguel 2", y:3 }, { x:"Del Viso", y:2 }, { x:"Alberti", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Pacheco 1", y:1 }, { x:"Pilar 1", y:1 }, { x:"Tapiales", y:1 }],
      "Sebastián Calderón": [{ x:"Aper Villa Real", y:8 }, { x:"Lugano", y:7 }, { x:"Aper Villa Soldati", y:2 }],
      "Marcelo Biurra": [{ x:"Aper Santa Fe Provincia", y:14 }, { x:"Aper Campana", y:13 }, { x:"Aper Cordoba", y:11 }, { x:"Zarate", y:6 }, { x:"Boulogne", y:5 }, { x:"Garin", y:5 }, { x:"Olivos", y:4 }, { x:"Jose C Paz 2", y:2 }, { x:"Jose Leon Suarez", y:2 }, { x:"Maquinista Savio", y:2 }, { x:"Martinez", y:2 }, { x:"San Martin 1", y:2 }, { x:"Vicente Lopez", y:2 }, { x:"Villa Ballester 1", y:2 }, { x:"Villa Ballester 2", y:2 }, { x:"Maschwitz", y:1 }, { x:"Munro", y:1 }, { x:"Saavedra", y:1 }, { x:"San Fernando", y:1 }, { x:"San Martin 2", y:1 }],
    },
    nov26: {
      "total": [{ x:"Lacroze", y:9 }, { x:"Chilavert", y:8 }, { x:"Palermo", y:8 }, { x:"Garin", y:7 }, { x:"Caseros 2", y:6 }, { x:"Ciudadela Mania", y:6 }, { x:"Luján", y:5 }, { x:"Rafael Castillo", y:5 }, { x:"Caballito 1", y:4 }, { x:"Crovara", y:4 }, { x:"Grand Bourg", y:4 }, { x:"Liniers 2", y:4 }, { x:"Tigre", y:4 }, { x:"Barracas", y:3 }, { x:"Constitucion", y:3 }, { x:"Liniers 1", y:3 }, { x:"Mar Del Plata 1", y:3 }, { x:"Maschwitz", y:3 }, { x:"Pilar 2", y:3 }, { x:"Pompeya", y:3 }, { x:"Alberti", y:2 }, { x:"Bella Vista", y:2 }, { x:"Boulogne", y:2 }, { x:"Caballito 2", y:2 }, { x:"Corrientes 1", y:2 }, { x:"Del Viso", y:2 }, { x:"Don Torcuato", y:2 }, { x:"Flores 1", y:2 }, { x:"Haedo", y:2 }, { x:"Lavalle 1", y:2 }, { x:"Lomas De Zamora 5", y:2 }, { x:"Lomas Del Mirador", y:2 }, { x:"Mar Del Plata 2", y:2 }, { x:"Moron 2", y:2 }, { x:"Palomar", y:2 }, { x:"Pilar", y:2 }, { x:"Pueyrredon 1", y:2 }, { x:"Pueyrredon 2", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Retiro", y:2 }, { x:"San Miguel 1", y:2 }, { x:"San Miguel 3", y:2 }, { x:"Santa Fe 1", y:2 }, { x:"Tapiales", y:2 }, { x:"Tucuman", y:2 }, { x:"Villa Del Parque", y:2 }, { x:"Villa Real", y:2 }, { x:"Villa Urquiza", y:2 }, { x:"Williams Morris", y:2 }, { x:"Belgrano", y:1 }, { x:"Benavidez", y:1 }, { x:"Caseros 1", y:1 }, { x:"Cruce Varela", y:1 }, { x:"Ezeiza", y:1 }, { x:"Flores", y:1 }, { x:"Gerli", y:1 }, { x:"Gral Rodriguez", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"Ituzaingo", y:1 }, { x:"Merlo 3", y:1 }, { x:"Padua", y:1 }, { x:"Paso Del Rey", y:1 }, { x:"Pellegrini", y:1 }, { x:"Ramos Mejia 3", y:1 }, { x:"San Fernando", y:1 }, { x:"San Isidro 1", y:1 }, { x:"San Miguel 2", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Valentin Alsina", y:1 }, { x:"Vicente Lopez", y:1 }, { x:"Wilde", y:1 }],
      "Agustín Sbampato": [{ x:"Ciudadela Mania", y:6 }, { x:"Cruce Varela", y:1 }, { x:"Ezeiza", y:1 }, { x:"Gerli", y:1 }, { x:"Tristan Suarez", y:1 }, { x:"Valentin Alsina", y:1 }, { x:"Wilde", y:1 }],
      "Gustavo Cabrera": [{ x:"Caseros 2", y:6 }, { x:"Crovara", y:4 }, { x:"Grand Bourg", y:4 }, { x:"Pilar 2", y:3 }, { x:"Alberti", y:2 }, { x:"Bella Vista", y:2 }, { x:"Del Viso", y:2 }, { x:"Don Torcuato", y:2 }, { x:"Palomar", y:2 }, { x:"Pilar", y:2 }, { x:"San Miguel 1", y:2 }, { x:"San Miguel 3", y:2 }, { x:"Tapiales", y:2 }, { x:"Williams Morris", y:2 }, { x:"Benavidez", y:1 }, { x:"Caseros 1", y:1 }, { x:"Hurlingham 2", y:1 }, { x:"San Miguel 2", y:1 }, { x:"Sourdeaux", y:1 }, { x:"Tortuguitas", y:1 }],
      "Lucía Vélez": [{ x:"Luján", y:5 }, { x:"Rafael Castillo", y:5 }, { x:"Corrientes 1", y:2 }, { x:"Haedo", y:2 }, { x:"Lomas Del Mirador", y:2 }, { x:"Moron 2", y:2 }, { x:"Ramos Mejia 1", y:2 }, { x:"Gral Rodriguez", y:1 }, { x:"Ituzaingo", y:1 }, { x:"Merlo 3", y:1 }, { x:"Padua", y:1 }, { x:"Paso Del Rey", y:1 }, { x:"Ramos Mejia 3", y:1 }],
      "Marcelo Biurra": [{ x:"Garin", y:7 }, { x:"Tigre", y:4 }, { x:"Mar Del Plata 1", y:3 }, { x:"Maschwitz", y:3 }, { x:"Boulogne", y:2 }, { x:"Mar Del Plata 2", y:2 }, { x:"San Fernando", y:1 }, { x:"San Isidro 1", y:1 }, { x:"Vicente Lopez", y:1 }],
      "Sebastián Calderón": [{ x:"Lacroze", y:9 }, { x:"Chilavert", y:8 }, { x:"Palermo", y:8 }, { x:"Caballito 1", y:4 }, { x:"Liniers 2", y:4 }, { x:"Barracas", y:3 }, { x:"Constitucion", y:3 }, { x:"Liniers 1", y:3 }, { x:"Pompeya", y:3 }, { x:"Caballito 2", y:2 }, { x:"Flores 1", y:2 }, { x:"Lavalle 1", y:2 }, { x:"Lomas De Zamora 5", y:2 }, { x:"Pueyrredon 1", y:2 }, { x:"Pueyrredon 2", y:2 }, { x:"Retiro", y:2 }, { x:"Santa Fe 1", y:2 }, { x:"Tucuman", y:2 }, { x:"Villa Del Parque", y:2 }, { x:"Villa Real", y:2 }, { x:"Villa Urquiza", y:2 }, { x:"Belgrano", y:1 }, { x:"Flores", y:1 }, { x:"Pellegrini", y:1 }],
    },
  },
  extremas: {
    may25: {
      "total": [{ x:"Once", y:5 }, { x:"E.Adrogue", y:4 }, { x:"Merlo", y:4 }, { x:"Boulogne", y:3 }, { x:"Luján", y:3 }, { x:"Munro", y:3 }, { x:"San Fernando", y:3 }, { x:"Caseros", y:2 }, { x:"Lanus", y:2 }, { x:"San Isidro", y:2 }, { x:"Solano", y:2 }, { x:"Varela", y:2 }, { x:"Wilde", y:2 }, { x:"Zarate", y:2 }, { x:"Caballito", y:1 }, { x:"Gral Rodriguez", y:1 }, { x:"Monte Grande", y:1 }, { x:"Moreno", y:1 }, { x:"Olivos", y:1 }, { x:"Pacheco", y:1 }, { x:"Palomar", y:1 }, { x:"San Miguel", y:1 }, { x:"Tortuguitas", y:1 }],
      "Facundo Aramburo": [{ x:"Once", y:5 }, { x:"E.Adrogue", y:4 }, { x:"Boulogne", y:3 }, { x:"Munro", y:3 }, { x:"Caseros", y:2 }, { x:"Lanus", y:2 }, { x:"Solano", y:2 }, { x:"Varela", y:2 }, { x:"Wilde", y:2 }, { x:"Caballito", y:1 }, { x:"Monte Grande", y:1 }],
      "Federico Gómez": [{ x:"Merlo", y:4 }, { x:"Luján", y:3 }, { x:"San Fernando", y:3 }, { x:"San Isidro", y:2 }, { x:"Zarate", y:2 }, { x:"Gral Rodriguez", y:1 }, { x:"Moreno", y:1 }, { x:"Olivos", y:1 }, { x:"Pacheco", y:1 }, { x:"San Miguel", y:1 }, { x:"Tortuguitas", y:1 }],
      "Gustavo Gómez": [{ x:"Palomar", y:1 }],
    },
    jun25: {
      "total": [{ x:"Moreno", y:9 }, { x:"Merlo", y:8 }, { x:"Wilde", y:8 }, { x:"Avellaneda", y:6 }, { x:"Caseros", y:6 }, { x:"E.Adrogue", y:6 }, { x:"Gral Rodriguez", y:6 }, { x:"Lanus", y:6 }, { x:"Munro", y:6 }, { x:"Pompeya", y:6 }, { x:"Luján", y:5 }, { x:"Moron", y:5 }, { x:"Solano", y:5 }, { x:"Varela", y:5 }, { x:"Jose C Paz", y:4 }, { x:"San Isidro", y:4 }, { x:"Olivos", y:3 }, { x:"Once", y:3 }, { x:"San Fernando", y:3 }, { x:"San Justo", y:3 }, { x:"Zarate", y:3 }, { x:"Boulogne", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Pacheco", y:2 }, { x:"San Miguel", y:2 }, { x:"Caballito", y:1 }, { x:"Castelar", y:1 }, { x:"Florida", y:1 }, { x:"Liniers", y:1 }, { x:"Monte Grande", y:1 }, { x:"Tucuman", y:1 }],
      "Facundo Aramburo": [{ x:"Wilde", y:8 }, { x:"Avellaneda", y:6 }, { x:"Caseros", y:6 }, { x:"E.Adrogue", y:6 }, { x:"Lanus", y:6 }, { x:"Munro", y:6 }, { x:"Pompeya", y:6 }, { x:"Solano", y:5 }, { x:"Varela", y:5 }, { x:"Once", y:3 }, { x:"Boulogne", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Caballito", y:1 }, { x:"Florida", y:1 }, { x:"Liniers", y:1 }, { x:"Monte Grande", y:1 }, { x:"Tucuman", y:1 }],
      "Federico Gómez": [{ x:"Moreno", y:9 }, { x:"Merlo", y:8 }, { x:"Gral Rodriguez", y:6 }, { x:"Luján", y:5 }, { x:"Moron", y:5 }, { x:"Jose C Paz", y:4 }, { x:"San Isidro", y:4 }, { x:"Olivos", y:3 }, { x:"San Fernando", y:3 }, { x:"San Justo", y:3 }, { x:"Zarate", y:3 }, { x:"Pacheco", y:2 }, { x:"San Miguel", y:2 }, { x:"Castelar", y:1 }],
    },
    jul25: {
      "total": [{ x:"Pilar", y:21 }, { x:"Manuel Alberti", y:16 }, { x:"Glew", y:15 }, { x:"Once", y:15 }, { x:"Flores 1", y:13 }, { x:"Munro", y:11 }, { x:"Lanus", y:9 }, { x:"Solano", y:9 }, { x:"Los Polvorines", y:8 }, { x:"Monte Grande", y:7 }, { x:"Zarate", y:7 }, { x:"Boulogne", y:6 }, { x:"Grand Bourg", y:6 }, { x:"San Justo", y:6 }, { x:"E.Adrogue", y:4 }, { x:"Loma Hermosa", y:4 }, { x:"Luján", y:4 }, { x:"Moron", y:4 }, { x:"Wilde", y:4 }, { x:"Gral Rodriguez", y:3 }, { x:"Moreno", y:3 }, { x:"Pompeya", y:3 }, { x:"San Fernando", y:3 }, { x:"San Miguel", y:3 }, { x:"Varela", y:3 }, { x:"Avellaneda", y:2 }, { x:"Hurlingham", y:2 }, { x:"Jose C Paz", y:2 }, { x:"Liniers", y:2 }, { x:"Merlo", y:2 }, { x:"Pacheco", y:2 }, { x:"Caballito", y:1 }, { x:"Caseros", y:1 }, { x:"Castelar", y:1 }, { x:"Florida", y:1 }, { x:"Garin", y:1 }, { x:"Olivos", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Tucuman", y:1 }],
      "Facundo Aramburo": [{ x:"Glew", y:15 }, { x:"Once", y:15 }, { x:"Flores 1", y:13 }, { x:"Munro", y:11 }, { x:"Lanus", y:9 }, { x:"Solano", y:9 }, { x:"Monte Grande", y:7 }, { x:"Boulogne", y:5 }, { x:"E.Adrogue", y:4 }, { x:"Loma Hermosa", y:4 }, { x:"Wilde", y:4 }, { x:"Pompeya", y:3 }, { x:"Varela", y:3 }, { x:"Avellaneda", y:2 }, { x:"Hurlingham", y:2 }, { x:"Liniers", y:2 }, { x:"Caballito", y:1 }, { x:"Caseros", y:1 }, { x:"Florida", y:1 }, { x:"Garin", y:1 }, { x:"Tucuman", y:1 }],
      "Federico Gómez": [{ x:"Pilar", y:21 }, { x:"Manuel Alberti", y:16 }, { x:"Los Polvorines", y:8 }, { x:"Zarate", y:7 }, { x:"Grand Bourg", y:6 }, { x:"San Justo", y:6 }, { x:"Luján", y:4 }, { x:"Moron", y:4 }, { x:"Gral Rodriguez", y:3 }, { x:"Moreno", y:3 }, { x:"San Fernando", y:3 }, { x:"San Miguel", y:3 }, { x:"Jose C Paz", y:2 }, { x:"Merlo", y:2 }, { x:"Pacheco", y:2 }, { x:"Boulogne", y:1 }, { x:"Castelar", y:1 }, { x:"Olivos", y:1 }, { x:"Tortuguitas", y:1 }],
    },
    ago25: {
      "total": [{ x:"Flores 1", y:21 }, { x:"Ramos Mejia", y:16 }, { x:"Once", y:13 }, { x:"Manuel Alberti", y:11 }, { x:"San Justo", y:11 }, { x:"Wilde", y:10 }, { x:"E.Adrogue", y:9 }, { x:"Munro", y:9 }, { x:"Zarate", y:9 }, { x:"Monte Grande", y:8 }, { x:"Boulogne", y:7 }, { x:"Jose C Paz", y:7 }, { x:"Luján", y:7 }, { x:"Glew", y:6 }, { x:"Laferrere", y:6 }, { x:"Avellaneda", y:5 }, { x:"Castelar", y:5 }, { x:"Loma Hermosa", y:5 }, { x:"Olivos", y:5 }, { x:"Pompeya", y:5 }, { x:"San Fernando", y:5 }, { x:"Hurlingham", y:4 }, { x:"Lanus", y:4 }, { x:"Liniers", y:4 }, { x:"Los Polvorines", y:4 }, { x:"Pacheco", y:4 }, { x:"San Miguel", y:4 }, { x:"Caballito", y:3 }, { x:"Caseros", y:3 }, { x:"Merlo", y:3 }, { x:"Moron", y:3 }, { x:"Pilar", y:3 }, { x:"San Isidro", y:3 }, { x:"Solano", y:3 }, { x:"Florida", y:2 }, { x:"Moreno", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Gral Rodriguez", y:1 }],
      "Facundo Aramburo": [{ x:"Flores 1", y:21 }, { x:"Once", y:13 }, { x:"Wilde", y:10 }, { x:"E.Adrogue", y:9 }, { x:"Munro", y:9 }, { x:"Monte Grande", y:8 }, { x:"Boulogne", y:7 }, { x:"Glew", y:6 }, { x:"Avellaneda", y:5 }, { x:"Loma Hermosa", y:5 }, { x:"Pompeya", y:5 }, { x:"Hurlingham", y:4 }, { x:"Lanus", y:4 }, { x:"Liniers", y:4 }, { x:"Caballito", y:3 }, { x:"Caseros", y:3 }, { x:"Solano", y:3 }, { x:"Florida", y:2 }],
      "Federico Gómez": [{ x:"Ramos Mejia", y:16 }, { x:"Manuel Alberti", y:11 }, { x:"San Justo", y:11 }, { x:"Zarate", y:9 }, { x:"Jose C Paz", y:7 }, { x:"Luján", y:7 }, { x:"Laferrere", y:6 }, { x:"Castelar", y:5 }, { x:"Olivos", y:5 }, { x:"San Fernando", y:5 }, { x:"Los Polvorines", y:4 }, { x:"Pacheco", y:4 }, { x:"San Miguel", y:4 }, { x:"Merlo", y:3 }, { x:"Moron", y:3 }, { x:"Pilar", y:3 }, { x:"San Isidro", y:3 }, { x:"Moreno", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Gral Rodriguez", y:1 }],
    },
    sep25: {
      "total": [{ x:"Crovara", y:29 }, { x:"Flores 1", y:13 }, { x:"Munro", y:9 }, { x:"San Justo", y:8 }, { x:"Wilde", y:8 }, { x:"Caseros", y:7 }, { x:"Florida", y:7 }, { x:"Talar", y:7 }, { x:"Boulogne", y:6 }, { x:"Once", y:6 }, { x:"Temperley", y:6 }, { x:"Lanus", y:5 }, { x:"Avellaneda", y:4 }, { x:"Castelar", y:4 }, { x:"Loma Hermosa", y:4 }, { x:"Luján", y:4 }, { x:"Monte Grande", y:4 }, { x:"Moron", y:4 }, { x:"Olivos", y:4 }, { x:"San Miguel", y:4 }, { x:"Tucuman", y:4 }, { x:"Hurlingham", y:3 }, { x:"Jose C Paz", y:3 }, { x:"Moreno", y:3 }, { x:"Pompeya", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Zarate", y:3 }, { x:"E.Adrogue", y:2 }, { x:"Glew", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"Laferrere", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Pacheco", y:2 }, { x:"San Fernando", y:2 }, { x:"Grand Bourg", y:1 }, { x:"Liniers", y:1 }, { x:"Merlo", y:1 }],
      "Facundo Aramburo": [{ x:"Flores 1", y:13 }, { x:"Munro", y:9 }, { x:"Wilde", y:8 }, { x:"Caseros", y:7 }, { x:"Florida", y:7 }, { x:"Boulogne", y:6 }, { x:"Once", y:6 }, { x:"Temperley", y:6 }, { x:"Lanus", y:5 }, { x:"Avellaneda", y:4 }, { x:"Loma Hermosa", y:4 }, { x:"Monte Grande", y:4 }, { x:"Tucuman", y:4 }, { x:"Hurlingham", y:3 }, { x:"Pompeya", y:3 }, { x:"E.Adrogue", y:2 }, { x:"Glew", y:2 }, { x:"Liniers", y:1 }],
      "Federico Gómez": [{ x:"Crovara", y:29 }, { x:"San Justo", y:8 }, { x:"Talar", y:7 }, { x:"Castelar", y:4 }, { x:"Luján", y:4 }, { x:"Moron", y:4 }, { x:"Olivos", y:4 }, { x:"San Miguel", y:4 }, { x:"Jose C Paz", y:3 }, { x:"Moreno", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Zarate", y:3 }, { x:"Gral Rodriguez", y:2 }, { x:"Laferrere", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Pacheco", y:2 }, { x:"San Fernando", y:2 }, { x:"Grand Bourg", y:1 }, { x:"Merlo", y:1 }],
    },
    oct25: {
      "total": [{ x:"Temperley", y:15 }, { x:"Flores 1", y:13 }, { x:"Munro", y:10 }, { x:"Florida", y:9 }, { x:"Once", y:7 }, { x:"San Justo", y:7 }, { x:"Tucuman", y:7 }, { x:"Wilde", y:6 }, { x:"Jose C Paz", y:5 }, { x:"Olivos", y:4 }, { x:"Pacheco", y:4 }, { x:"Zarate", y:4 }, { x:"Boulogne", y:3 }, { x:"Caballito", y:3 }, { x:"Glew", y:3 }, { x:"Moron", y:3 }, { x:"Talar", y:3 }, { x:"Avellaneda", y:2 }, { x:"Laferrere", y:2 }, { x:"Luján", y:2 }, { x:"Varela", y:2 }, { x:"Castelar", y:1 }, { x:"Crovara", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Liniers", y:1 }, { x:"Merlo", y:1 }, { x:"San Fernando", y:1 }],
      "Facundo Aramburo": [{ x:"Temperley", y:15 }, { x:"Flores 1", y:13 }, { x:"Munro", y:10 }, { x:"Florida", y:9 }, { x:"Once", y:7 }, { x:"Tucuman", y:7 }, { x:"Wilde", y:6 }, { x:"Boulogne", y:3 }, { x:"Caballito", y:3 }, { x:"Glew", y:3 }, { x:"Avellaneda", y:2 }, { x:"Varela", y:2 }, { x:"Liniers", y:1 }, { x:"Pacheco", y:1 }],
      "Federico Gómez": [{ x:"San Justo", y:7 }, { x:"Jose C Paz", y:5 }, { x:"Olivos", y:4 }, { x:"Zarate", y:4 }, { x:"Moron", y:3 }, { x:"Pacheco", y:3 }, { x:"Talar", y:3 }, { x:"Laferrere", y:2 }, { x:"Luján", y:2 }, { x:"Castelar", y:1 }, { x:"Crovara", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Merlo", y:1 }, { x:"San Fernando", y:1 }],
    },
    nov25: {
      "total": [{ x:"Flores 1", y:9 }, { x:"Temperley", y:9 }, { x:"Munro", y:8 }, { x:"Florida", y:5 }, { x:"Once", y:4 }, { x:"San Justo", y:4 }, { x:"Boulogne", y:3 }, { x:"Caballito", y:3 }, { x:"Jose C Paz", y:3 }, { x:"Tucuman", y:3 }, { x:"Zarate", y:3 }, { x:"Pacheco", y:2 }, { x:"Varela", y:2 }, { x:"Wilde", y:2 }, { x:"Avellaneda", y:1 }, { x:"Glew", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Olivos", y:1 }],
      "Facundo Aramburo": [{ x:"Flores 1", y:9 }, { x:"Temperley", y:9 }, { x:"Munro", y:8 }, { x:"Florida", y:5 }, { x:"Once", y:4 }, { x:"Boulogne", y:3 }, { x:"Caballito", y:3 }, { x:"Tucuman", y:3 }, { x:"Varela", y:2 }, { x:"Wilde", y:2 }, { x:"Avellaneda", y:1 }, { x:"Glew", y:1 }],
      "Federico Gómez": [{ x:"San Justo", y:4 }, { x:"Jose C Paz", y:3 }, { x:"Zarate", y:3 }, { x:"Pacheco", y:2 }, { x:"Grand Bourg", y:1 }, { x:"Olivos", y:1 }],
    },
    dic25: {
      "total": [{ x:"Flores 2", y:27 }, { x:"Pueyrredon", y:26 }, { x:"Banfield", y:24 }, { x:"Callao", y:23 }, { x:"La Plata", y:21 }, { x:"Glew", y:17 }, { x:"Wilde", y:15 }, { x:"Pacheco", y:13 }, { x:"Vicente Lopez", y:13 }, { x:"Monte Grande", y:12 }, { x:"Temperley", y:11 }, { x:"Avellaneda", y:9 }, { x:"Caballito", y:9 }, { x:"Jose C Paz", y:9 }, { x:"Once", y:9 }, { x:"San Justo", y:9 }, { x:"Florida", y:8 }, { x:"Laferrere", y:8 }, { x:"Pompeya", y:8 }, { x:"Liniers", y:7 }, { x:"San Isidro", y:7 }, { x:"Los Polvorines", y:6 }, { x:"San Fernando", y:6 }, { x:"San Miguel", y:6 }, { x:"Talar", y:6 }, { x:"Tucuman", y:6 }, { x:"Caseros", y:5 }, { x:"Lanus", y:5 }, { x:"Merlo", y:5 }, { x:"Zarate", y:5 }, { x:"Boulogne", y:4 }, { x:"Crovara", y:4 }, { x:"E.Adrogue", y:4 }, { x:"Grand Bourg", y:4 }, { x:"Hurlingham", y:4 }, { x:"Luján", y:4 }, { x:"Munro", y:4 }, { x:"Varela", y:4 }, { x:"Moreno", y:3 }, { x:"Olivos", y:3 }, { x:"Pilar", y:3 }, { x:"Ramos Mejia", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Flores 1", y:2 }, { x:"Solano", y:2 }, { x:"Loma Hermosa", y:1 }, { x:"Manuel Alberti", y:1 }],
      "Facundo Aramburo": [{ x:"Flores 2", y:27 }, { x:"Pueyrredon", y:26 }, { x:"Banfield", y:24 }, { x:"Callao", y:23 }, { x:"La Plata", y:21 }, { x:"Glew", y:17 }, { x:"Wilde", y:15 }, { x:"Monte Grande", y:12 }, { x:"Temperley", y:11 }, { x:"Avellaneda", y:9 }, { x:"Once", y:9 }, { x:"Florida", y:8 }, { x:"Pompeya", y:8 }, { x:"Tucuman", y:6 }, { x:"Caseros", y:5 }, { x:"Lanus", y:5 }, { x:"Boulogne", y:4 }, { x:"E.Adrogue", y:4 }, { x:"Hurlingham", y:4 }, { x:"Munro", y:4 }, { x:"Varela", y:4 }, { x:"Solano", y:2 }, { x:"Flores 1", y:1 }, { x:"Loma Hermosa", y:1 }],
      "Federico Gómez": [{ x:"Jose C Paz", y:9 }, { x:"San Justo", y:9 }, { x:"Laferrere", y:8 }, { x:"Los Polvorines", y:6 }, { x:"San Miguel", y:6 }, { x:"Merlo", y:5 }, { x:"Zarate", y:5 }, { x:"Crovara", y:4 }, { x:"Grand Bourg", y:4 }, { x:"Luján", y:4 }, { x:"Moreno", y:3 }, { x:"Pacheco", y:3 }, { x:"Pilar", y:3 }, { x:"Ramos Mejia", y:3 }, { x:"Tortuguitas", y:3 }, { x:"San Isidro", y:2 }, { x:"Manuel Alberti", y:1 }, { x:"Olivos", y:1 }],
      "Gustavo Gómez": [{ x:"Vicente Lopez", y:13 }, { x:"Pacheco", y:10 }, { x:"Caballito", y:9 }, { x:"Liniers", y:7 }, { x:"San Fernando", y:6 }, { x:"Talar", y:6 }, { x:"San Isidro", y:5 }, { x:"Olivos", y:2 }, { x:"Flores 1", y:1 }],
    },
    ene26: {
      "total": [{ x:"Virreyes", y:24 }, { x:"Los Polvorines", y:16 }, { x:"Munro", y:13 }, { x:"Luján", y:11 }, { x:"Pilar", y:10 }, { x:"Pueyrredon", y:9 }, { x:"Wilde", y:9 }, { x:"Callao", y:8 }, { x:"Caseros", y:8 }, { x:"Grand Bourg", y:8 }, { x:"Moron", y:8 }, { x:"Varela", y:8 }, { x:"Lezama", y:7 }, { x:"Once", y:6 }, { x:"Tucuman", y:6 }, { x:"Hurlingham", y:5 }, { x:"Olivos", y:5 }, { x:"Pacheco", y:5 }, { x:"San Justo", y:5 }, { x:"Boulogne", y:4 }, { x:"Flores 1", y:4 }, { x:"Gral Rodriguez", y:4 }, { x:"Zarate", y:4 }, { x:"Avellaneda", y:3 }, { x:"Moreno", y:3 }, { x:"Ramos Mejia", y:3 }, { x:"Solano", y:3 }, { x:"Caballito", y:2 }, { x:"Crovara", y:2 }, { x:"Flores 2", y:2 }, { x:"Florida", y:2 }, { x:"Laferrere", y:2 }, { x:"Pompeya", y:2 }, { x:"San Fernando", y:2 }, { x:"San Miguel", y:2 }, { x:"Talar", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Jose C Paz", y:1 }],
      "Facundo Aramburo": [{ x:"Munro", y:13 }, { x:"Pueyrredon", y:9 }, { x:"Wilde", y:9 }, { x:"Callao", y:8 }, { x:"Caseros", y:8 }, { x:"Varela", y:8 }, { x:"Lezama", y:7 }, { x:"Once", y:6 }, { x:"Tucuman", y:6 }, { x:"Hurlingham", y:5 }, { x:"Boulogne", y:4 }, { x:"Avellaneda", y:3 }, { x:"Solano", y:3 }, { x:"Florida", y:2 }, { x:"Pompeya", y:2 }],
      "Federico Gómez": [{ x:"Los Polvorines", y:16 }, { x:"Luján", y:11 }, { x:"Pilar", y:10 }, { x:"Grand Bourg", y:8 }, { x:"Moron", y:8 }, { x:"San Justo", y:5 }, { x:"Gral Rodriguez", y:4 }, { x:"Zarate", y:4 }, { x:"Moreno", y:3 }, { x:"Ramos Mejia", y:3 }, { x:"Crovara", y:2 }, { x:"Laferrere", y:2 }, { x:"San Miguel", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Jose C Paz", y:1 }, { x:"Talar", y:1 }],
      "Gustavo Gómez": [{ x:"Virreyes", y:24 }, { x:"Olivos", y:5 }, { x:"Pacheco", y:5 }, { x:"Flores 1", y:4 }, { x:"Caballito", y:2 }, { x:"Flores 2", y:2 }, { x:"San Fernando", y:2 }, { x:"Talar", y:1 }],
    },
    feb26: {
      "total": [{ x:"Munro", y:34 }, { x:"La Plata", y:11 }, { x:"Pellegrini", y:11 }, { x:"Garin", y:9 }, { x:"Flores 2", y:7 }, { x:"Flores 1", y:6 }, { x:"Lezama", y:6 }, { x:"Boulogne", y:5 }, { x:"E.Adrogue", y:5 }, { x:"Lanus", y:5 }, { x:"Merlo", y:5 }, { x:"San Justo", y:5 }, { x:"Castelar", y:4 }, { x:"Gral Rodriguez", y:4 }, { x:"Luján", y:4 }, { x:"Virreyes", y:4 }, { x:"Crovara", y:3 }, { x:"Glew", y:3 }, { x:"Jose C Paz", y:3 }, { x:"San Fernando", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Caseros", y:2 }, { x:"Monte Grande", y:2 }, { x:"Olivos", y:2 }, { x:"Pilar", y:2 }, { x:"Pueyrredon", y:2 }, { x:"Avellaneda", y:1 }, { x:"Caballito", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Liniers", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Moron", y:1 }, { x:"Pompeya", y:1 }, { x:"Tucuman", y:1 }, { x:"Varela", y:1 }, { x:"Zarate", y:1 }],
      "Facundo Aramburo": [{ x:"Munro", y:34 }, { x:"La Plata", y:11 }, { x:"Pellegrini", y:11 }, { x:"Lezama", y:6 }, { x:"Boulogne", y:5 }, { x:"E.Adrogue", y:5 }, { x:"Lanus", y:5 }, { x:"Glew", y:3 }, { x:"Caseros", y:2 }, { x:"Monte Grande", y:2 }, { x:"Pueyrredon", y:2 }, { x:"Avellaneda", y:1 }, { x:"Pompeya", y:1 }, { x:"Tucuman", y:1 }, { x:"Varela", y:1 }],
      "Federico Gómez": [{ x:"Garin", y:9 }, { x:"Merlo", y:5 }, { x:"San Justo", y:5 }, { x:"Castelar", y:4 }, { x:"Gral Rodriguez", y:4 }, { x:"Luján", y:4 }, { x:"Crovara", y:3 }, { x:"Jose C Paz", y:3 }, { x:"Tortuguitas", y:3 }, { x:"Pilar", y:2 }, { x:"Grand Bourg", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Moron", y:1 }, { x:"Zarate", y:1 }],
      "Gustavo Gómez": [{ x:"Flores 2", y:7 }, { x:"Flores 1", y:6 }, { x:"Virreyes", y:4 }, { x:"San Fernando", y:3 }, { x:"Olivos", y:2 }, { x:"Caballito", y:1 }, { x:"Liniers", y:1 }],
    },
    mar26: {
      "total": [{ x:"Garin", y:28 }, { x:"Adelina", y:19 }, { x:"Munro", y:14 }, { x:"San Fernando", y:14 }, { x:"Pilar", y:12 }, { x:"Boulogne", y:11 }, { x:"Pellegrini", y:10 }, { x:"San Isidro", y:10 }, { x:"Caballito", y:8 }, { x:"Pacheco", y:8 }, { x:"Hurlingham", y:7 }, { x:"Jose C Paz", y:7 }, { x:"La Plata", y:7 }, { x:"Manuel Alberti", y:7 }, { x:"Virreyes", y:7 }, { x:"Callao", y:6 }, { x:"Laferrere", y:6 }, { x:"Loma Hermosa", y:6 }, { x:"Pueyrredon", y:6 }, { x:"Avellaneda", y:5 }, { x:"Banfield", y:5 }, { x:"Flores 1", y:5 }, { x:"Flores 2", y:5 }, { x:"Lanus", y:5 }, { x:"Luján", y:5 }, { x:"Merlo", y:5 }, { x:"Moreno", y:5 }, { x:"San Miguel", y:5 }, { x:"Tucuman", y:5 }, { x:"Vicente Lopez", y:5 }, { x:"Gral Rodriguez", y:4 }, { x:"Liniers", y:4 }, { x:"Rosario", y:4 }, { x:"Castelar", y:3 }, { x:"Crovara", y:3 }, { x:"Florida", y:3 }, { x:"Once", y:3 }, { x:"E.Adrogue", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Lezama", y:2 }, { x:"Monte Grande", y:2 }, { x:"Olivos", y:2 }, { x:"San Justo", y:2 }, { x:"Zarate", y:2 }, { x:"Moron", y:1 }, { x:"Ramos Mejia", y:1 }, { x:"Talar", y:1 }],
      "Facundo Aramburo": [{ x:"Munro", y:14 }, { x:"Adelina", y:11 }, { x:"Boulogne", y:11 }, { x:"Pellegrini", y:10 }, { x:"Hurlingham", y:7 }, { x:"La Plata", y:7 }, { x:"Callao", y:6 }, { x:"Loma Hermosa", y:6 }, { x:"Avellaneda", y:5 }, { x:"Banfield", y:5 }, { x:"Lanus", y:5 }, { x:"Tucuman", y:5 }, { x:"Florida", y:3 }, { x:"Once", y:3 }, { x:"E.Adrogue", y:2 }, { x:"Lezama", y:2 }, { x:"Monte Grande", y:2 }, { x:"Pueyrredon", y:2 }],
      "Federico Gómez": [{ x:"Garin", y:28 }, { x:"Pilar", y:12 }, { x:"Jose C Paz", y:7 }, { x:"Manuel Alberti", y:7 }, { x:"Laferrere", y:6 }, { x:"Luján", y:5 }, { x:"Merlo", y:5 }, { x:"Moreno", y:5 }, { x:"San Miguel", y:5 }, { x:"Gral Rodriguez", y:4 }, { x:"Castelar", y:3 }, { x:"Crovara", y:3 }, { x:"Grand Bourg", y:2 }, { x:"San Justo", y:2 }, { x:"Zarate", y:2 }, { x:"Moron", y:1 }, { x:"Ramos Mejia", y:1 }, { x:"Talar", y:1 }],
      "Gustavo Gómez": [{ x:"San Fernando", y:14 }, { x:"San Isidro", y:10 }, { x:"Adelina", y:8 }, { x:"Caballito", y:8 }, { x:"Pacheco", y:8 }, { x:"Virreyes", y:7 }, { x:"Flores 1", y:5 }, { x:"Flores 2", y:5 }, { x:"Vicente Lopez", y:5 }, { x:"Liniers", y:4 }, { x:"Pueyrredon", y:4 }, { x:"Rosario", y:4 }, { x:"Olivos", y:2 }],
    },
    abr26: {
      "total": [{ x:"Luján", y:8 }, { x:"Munro", y:8 }, { x:"Pellegrini", y:8 }, { x:"Callao", y:7 }, { x:"Garin", y:7 }, { x:"Hurlingham", y:7 }, { x:"Pacheco", y:7 }, { x:"Pilar", y:7 }, { x:"Tucuman", y:7 }, { x:"Glew", y:6 }, { x:"Merlo", y:6 }, { x:"San Isidro", y:6 }, { x:"Boulogne", y:5 }, { x:"Caballito", y:5 }, { x:"E.Adrogue", y:5 }, { x:"Flores 2", y:5 }, { x:"Adelina", y:4 }, { x:"Banfield", y:4 }, { x:"Castelar", y:4 }, { x:"Laferrere", y:4 }, { x:"Once", y:4 }, { x:"Ramos Mejia", y:4 }, { x:"Rosario", y:4 }, { x:"Vicente Lopez", y:4 }, { x:"Flores 1", y:3 }, { x:"Florida", y:3 }, { x:"Gral Rodriguez", y:3 }, { x:"Jose C Paz", y:3 }, { x:"Manuel Alberti", y:3 }, { x:"Pueyrredon", y:3 }, { x:"San Justo", y:3 }, { x:"San Miguel", y:3 }, { x:"Zarate", y:3 }, { x:"Caseros", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Lanus", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Pompeya", y:2 }, { x:"Talar", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Virreyes", y:2 }, { x:"Liniers", y:1 }, { x:"Monte Grande", y:1 }, { x:"Olivos", y:1 }, { x:"Wilde", y:1 }],
      "Facundo Aramburo": [{ x:"Munro", y:8 }, { x:"Pellegrini", y:8 }, { x:"Callao", y:7 }, { x:"Hurlingham", y:7 }, { x:"Tucuman", y:7 }, { x:"Glew", y:6 }, { x:"Boulogne", y:5 }, { x:"E.Adrogue", y:5 }, { x:"Banfield", y:4 }, { x:"Once", y:4 }, { x:"Florida", y:3 }, { x:"Pueyrredon", y:3 }, { x:"Caseros", y:2 }, { x:"Lanus", y:2 }, { x:"Loma Hermosa", y:2 }, { x:"Pompeya", y:2 }, { x:"Monte Grande", y:1 }, { x:"Wilde", y:1 }],
      "Federico Gómez": [{ x:"Luján", y:8 }, { x:"Garin", y:7 }, { x:"Pilar", y:7 }, { x:"Merlo", y:6 }, { x:"Castelar", y:4 }, { x:"Laferrere", y:4 }, { x:"Ramos Mejia", y:4 }, { x:"Gral Rodriguez", y:3 }, { x:"Jose C Paz", y:3 }, { x:"Manuel Alberti", y:3 }, { x:"San Justo", y:3 }, { x:"San Miguel", y:3 }, { x:"Zarate", y:3 }, { x:"Grand Bourg", y:2 }, { x:"Talar", y:2 }, { x:"Tortuguitas", y:2 }],
      "Gustavo Gómez": [{ x:"Pacheco", y:7 }, { x:"San Isidro", y:6 }, { x:"Caballito", y:5 }, { x:"Flores 2", y:5 }, { x:"Adelina", y:4 }, { x:"Rosario", y:4 }, { x:"Vicente Lopez", y:4 }, { x:"Flores 1", y:3 }, { x:"Virreyes", y:2 }, { x:"Liniers", y:1 }, { x:"Olivos", y:1 }],
    },
    may26: {
      "total": [{ x:"Lomas De Zamora", y:17 }, { x:"Garin", y:13 }, { x:"Boulogne", y:10 }, { x:"Jose C Paz", y:9 }, { x:"Callao", y:8 }, { x:"Lanus", y:8 }, { x:"San Miguel", y:8 }, { x:"Adelina", y:7 }, { x:"Luján", y:7 }, { x:"Munro", y:7 }, { x:"Pacheco", y:7 }, { x:"Pellegrini", y:7 }, { x:"San Justo", y:7 }, { x:"E.Adrogue", y:6 }, { x:"Glew", y:6 }, { x:"Monte Grande", y:6 }, { x:"Olivos", y:6 }, { x:"Once", y:6 }, { x:"Manuel Alberti", y:5 }, { x:"Talar", y:5 }, { x:"Temperley", y:5 }, { x:"Vicente Lopez", y:5 }, { x:"Avellaneda", y:4 }, { x:"Florida", y:4 }, { x:"Hurlingham", y:4 }, { x:"Pompeya", y:4 }, { x:"Tucuman", y:4 }, { x:"Caseros", y:3 }, { x:"Laferrere", y:3 }, { x:"Merlo", y:3 }, { x:"Pilar", y:3 }, { x:"Pueyrredon", y:3 }, { x:"Zarate", y:3 }, { x:"Crovara", y:2 }, { x:"Flores 1", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Banfield", y:1 }, { x:"Castelar", y:1 }, { x:"Flores 2", y:1 }, { x:"Gral Rodriguez", y:1 }, { x:"La Plata", y:1 }, { x:"Moron", y:1 }, { x:"Palomar", y:1 }, { x:"San Fernando", y:1 }, { x:"San Isidro", y:1 }, { x:"Tortuguitas", y:1 }, { x:"Wilde", y:1 }],
      "Facundo Aramburo": [{ x:"Lomas De Zamora", y:17 }, { x:"Callao", y:8 }, { x:"Lanus", y:8 }, { x:"Munro", y:7 }, { x:"Pellegrini", y:7 }, { x:"E.Adrogue", y:6 }, { x:"Glew", y:6 }, { x:"Monte Grande", y:6 }, { x:"Once", y:6 }, { x:"Temperley", y:5 }, { x:"Avellaneda", y:4 }, { x:"Boulogne", y:4 }, { x:"Florida", y:4 }, { x:"Hurlingham", y:4 }, { x:"Pompeya", y:4 }, { x:"Tucuman", y:4 }, { x:"Caseros", y:3 }, { x:"Pueyrredon", y:3 }, { x:"Banfield", y:1 }, { x:"La Plata", y:1 }, { x:"Wilde", y:1 }],
      "Federico Gómez": [{ x:"Garin", y:13 }, { x:"Jose C Paz", y:9 }, { x:"San Miguel", y:8 }, { x:"Luján", y:7 }, { x:"San Justo", y:7 }, { x:"Manuel Alberti", y:5 }, { x:"Talar", y:5 }, { x:"Laferrere", y:3 }, { x:"Merlo", y:3 }, { x:"Pilar", y:3 }, { x:"Zarate", y:3 }, { x:"Crovara", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Castelar", y:1 }, { x:"Gral Rodriguez", y:1 }, { x:"Moron", y:1 }, { x:"Tortuguitas", y:1 }],
      "Gustavo Gómez": [{ x:"Adelina", y:7 }, { x:"Pacheco", y:7 }, { x:"Boulogne", y:6 }, { x:"Olivos", y:6 }, { x:"Vicente Lopez", y:5 }, { x:"Flores 1", y:2 }, { x:"Flores 2", y:1 }, { x:"Palomar", y:1 }, { x:"San Fernando", y:1 }, { x:"San Isidro", y:1 }],
    },
    jun26: {
      "total": [{ x:"Palomar", y:15 }, { x:"Pilar", y:14 }, { x:"Mataderos", y:12 }, { x:"Wilde", y:8 }, { x:"Boulogne", y:7 }, { x:"Merlo", y:7 }, { x:"Laferrere", y:6 }, { x:"Manuel Alberti", y:6 }, { x:"Moreno", y:6 }, { x:"San Justo", y:6 }, { x:"Caballito", y:5 }, { x:"Flores 1", y:5 }, { x:"Garin", y:5 }, { x:"Jose C Paz", y:5 }, { x:"Olivos", y:5 }, { x:"Once", y:5 }, { x:"Pellegrini", y:5 }, { x:"Pueyrredon", y:5 }, { x:"Rosario", y:5 }, { x:"Adelina", y:4 }, { x:"Callao", y:4 }, { x:"Castelar", y:4 }, { x:"Flores 2", y:4 }, { x:"Lomas De Zamora", y:4 }, { x:"Munro", y:4 }, { x:"Avellaneda", y:3 }, { x:"Crovara", y:3 }, { x:"Florida", y:3 }, { x:"Lanus", y:3 }, { x:"Pacheco", y:3 }, { x:"San Fernando", y:3 }, { x:"San Miguel", y:3 }, { x:"Tucuman", y:3 }, { x:"Varela", y:3 }, { x:"Zarate", y:3 }, { x:"Caseros", y:2 }, { x:"E.Adrogue", y:2 }, { x:"Glew", y:2 }, { x:"Grand Bourg", y:2 }, { x:"Hurlingham", y:2 }, { x:"Liniers", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Luján", y:2 }, { x:"Moron", y:2 }, { x:"Ramos Mejia", y:2 }, { x:"Solano", y:2 }, { x:"Talar", y:2 }, { x:"Temperley", y:2 }, { x:"Banfield", y:1 }, { x:"Monte Grande", y:1 }, { x:"San Isidro", y:1 }, { x:"Virreyes", y:1 }],
      "Facundo Aramburo": [{ x:"Wilde", y:8 }, { x:"Once", y:5 }, { x:"Pellegrini", y:5 }, { x:"Pueyrredon", y:5 }, { x:"Rosario", y:5 }, { x:"Callao", y:4 }, { x:"Lomas De Zamora", y:4 }, { x:"Avellaneda", y:3 }, { x:"Florida", y:3 }, { x:"Lanus", y:3 }, { x:"Tucuman", y:3 }, { x:"Varela", y:3 }, { x:"E.Adrogue", y:2 }, { x:"Glew", y:2 }, { x:"Solano", y:2 }, { x:"Temperley", y:2 }, { x:"Banfield", y:1 }, { x:"Grand Bourg", y:1 }, { x:"Jose C Paz", y:1 }, { x:"Monte Grande", y:1 }],
      "Federico Gómez": [{ x:"Palomar", y:15 }, { x:"Pilar", y:14 }, { x:"Merlo", y:7 }, { x:"Laferrere", y:6 }, { x:"Manuel Alberti", y:6 }, { x:"Moreno", y:6 }, { x:"San Justo", y:6 }, { x:"Garin", y:5 }, { x:"Castelar", y:4 }, { x:"Jose C Paz", y:4 }, { x:"Crovara", y:3 }, { x:"San Miguel", y:3 }, { x:"Zarate", y:3 }, { x:"Los Polvorines", y:2 }, { x:"Luján", y:2 }, { x:"Moron", y:2 }, { x:"Ramos Mejia", y:2 }, { x:"Talar", y:2 }, { x:"Grand Bourg", y:1 }],
      "Gustavo Gómez": [{ x:"Mataderos", y:12 }, { x:"Boulogne", y:7 }, { x:"Caballito", y:5 }, { x:"Flores 1", y:5 }, { x:"Olivos", y:5 }, { x:"Adelina", y:4 }, { x:"Flores 2", y:4 }, { x:"Munro", y:4 }, { x:"Pacheco", y:3 }, { x:"San Fernando", y:3 }, { x:"Caseros", y:2 }, { x:"Hurlingham", y:2 }, { x:"Liniers", y:2 }, { x:"San Isidro", y:1 }, { x:"Virreyes", y:1 }],
    },
    jul26: {
      "total": [{ x:"Jose Leon Suarez", y:22 }, { x:"Ballester", y:17 }, { x:"Monte Grande", y:9 }, { x:"Pilar", y:9 }, { x:"Mataderos", y:8 }, { x:"Caseros", y:7 }, { x:"Crovara", y:7 }, { x:"Garin", y:7 }, { x:"Adelina", y:6 }, { x:"Moreno", y:6 }, { x:"Palomar", y:6 }, { x:"Ramos Mejia", y:6 }, { x:"San Isidro", y:5 }, { x:"Wilde", y:5 }, { x:"Boulogne", y:4 }, { x:"Callao", y:4 }, { x:"E.Adrogue", y:4 }, { x:"Flores 2", y:4 }, { x:"Hurlingham", y:4 }, { x:"La Plata", y:4 }, { x:"Lanus", y:4 }, { x:"Liniers", y:4 }, { x:"Luján", y:4 }, { x:"Olivos", y:4 }, { x:"Rosario", y:4 }, { x:"Caballito", y:3 }, { x:"Flores 1", y:3 }, { x:"Laferrere", y:3 }, { x:"Munro", y:3 }, { x:"Once", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Virreyes", y:3 }, { x:"Banfield", y:2 }, { x:"Castelar", y:2 }, { x:"Florida", y:2 }, { x:"Glew", y:2 }, { x:"Jose C Paz", y:2 }, { x:"Manuel Alberti", y:2 }, { x:"Merlo", y:2 }, { x:"Pellegrini", y:2 }, { x:"San Miguel", y:2 }, { x:"Solano", y:2 }, { x:"Talar", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Tucuman", y:2 }, { x:"Varela", y:2 }, { x:"Avellaneda", y:1 }, { x:"Loma Hermosa", y:1 }, { x:"Los Polvorines", y:1 }, { x:"Moron", y:1 }, { x:"Pacheco", y:1 }, { x:"Pueyrredon", y:1 }, { x:"San Fernando", y:1 }, { x:"San Justo", y:1 }, { x:"Temperley", y:1 }, { x:"Zarate", y:1 }],
      "Facundo Aramburo": [{ x:"Monte Grande", y:9 }, { x:"Wilde", y:5 }, { x:"Callao", y:4 }, { x:"E.Adrogue", y:4 }, { x:"La Plata", y:4 }, { x:"Lanus", y:4 }, { x:"Rosario", y:4 }, { x:"Once", y:3 }, { x:"Banfield", y:2 }, { x:"Florida", y:2 }, { x:"Glew", y:2 }, { x:"Pellegrini", y:2 }, { x:"Solano", y:2 }, { x:"Tucuman", y:2 }, { x:"Varela", y:2 }, { x:"Avellaneda", y:1 }, { x:"Pueyrredon", y:1 }, { x:"Temperley", y:1 }],
      "Federico Gómez": [{ x:"Pilar", y:9 }, { x:"Crovara", y:7 }, { x:"Garin", y:7 }, { x:"Moreno", y:6 }, { x:"Palomar", y:6 }, { x:"Ramos Mejia", y:6 }, { x:"Luján", y:4 }, { x:"Laferrere", y:3 }, { x:"Castelar", y:2 }, { x:"Jose C Paz", y:2 }, { x:"Manuel Alberti", y:2 }, { x:"Merlo", y:2 }, { x:"San Miguel", y:2 }, { x:"Talar", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Los Polvorines", y:1 }, { x:"Moron", y:1 }, { x:"San Justo", y:1 }, { x:"Zarate", y:1 }],
      "Gustavo Gómez": [{ x:"Jose Leon Suarez", y:22 }, { x:"Ballester", y:17 }, { x:"Mataderos", y:8 }, { x:"Caseros", y:7 }, { x:"Adelina", y:6 }, { x:"San Isidro", y:5 }, { x:"Boulogne", y:4 }, { x:"Flores 2", y:4 }, { x:"Hurlingham", y:4 }, { x:"Liniers", y:4 }, { x:"Olivos", y:4 }, { x:"Caballito", y:3 }, { x:"Flores 1", y:3 }, { x:"Munro", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Virreyes", y:3 }, { x:"Loma Hermosa", y:1 }, { x:"Pacheco", y:1 }, { x:"San Fernando", y:1 }],
    },
    ago26: {
      "total": [{ x:"Quilmes", y:19 }, { x:"Berazategui", y:18 }, { x:"Rosario", y:11 }, { x:"Olivos", y:8 }, { x:"Boulogne", y:7 }, { x:"Caballito", y:7 }, { x:"Los Polvorines", y:7 }, { x:"Callao", y:6 }, { x:"Caseros", y:6 }, { x:"Flores 1", y:6 }, { x:"Garin", y:6 }, { x:"Jose Leon Suarez", y:6 }, { x:"E.Adrogue", y:5 }, { x:"Jose C Paz", y:5 }, { x:"Moreno", y:5 }, { x:"Moron", y:5 }, { x:"Munro", y:5 }, { x:"Once", y:5 }, { x:"San Justo", y:5 }, { x:"San Miguel", y:5 }, { x:"Wilde", y:5 }, { x:"Zarate", y:5 }, { x:"Grand Bourg", y:4 }, { x:"Hurlingham", y:4 }, { x:"Loma Hermosa", y:4 }, { x:"Luján", y:4 }, { x:"Merlo", y:4 }, { x:"Pellegrini", y:4 }, { x:"Flores 2", y:3 }, { x:"Glew", y:3 }, { x:"La Plata", y:3 }, { x:"Lomas De Zamora", y:3 }, { x:"Monte Grande", y:3 }, { x:"Pilar", y:3 }, { x:"Talar", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Adelina", y:2 }, { x:"Ballester", y:2 }, { x:"Crovara", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"Lanus", y:2 }, { x:"Palomar", y:2 }, { x:"Pompeya", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Tucuman", y:2 }, { x:"Avellaneda", y:1 }, { x:"Liniers", y:1 }, { x:"Manuel Alberti", y:1 }, { x:"Temperley", y:1 }, { x:"Varela", y:1 }],
      "Facundo Aramburo": [{ x:"Quilmes", y:19 }, { x:"Berazategui", y:18 }, { x:"Rosario", y:11 }, { x:"Callao", y:6 }, { x:"Jose Leon Suarez", y:6 }, { x:"E.Adrogue", y:5 }, { x:"Once", y:5 }, { x:"Wilde", y:5 }, { x:"Pellegrini", y:4 }, { x:"Glew", y:3 }, { x:"La Plata", y:3 }, { x:"Lomas De Zamora", y:3 }, { x:"Monte Grande", y:3 }, { x:"Hurlingham", y:2 }, { x:"Lanus", y:2 }, { x:"Pompeya", y:2 }, { x:"Tucuman", y:2 }, { x:"Avellaneda", y:1 }, { x:"Munro", y:1 }, { x:"Temperley", y:1 }, { x:"Varela", y:1 }],
      "Federico Gómez": [{ x:"Los Polvorines", y:7 }, { x:"Garin", y:6 }, { x:"Jose C Paz", y:5 }, { x:"Moreno", y:5 }, { x:"Moron", y:5 }, { x:"San Justo", y:5 }, { x:"San Miguel", y:5 }, { x:"Zarate", y:5 }, { x:"Grand Bourg", y:4 }, { x:"Luján", y:4 }, { x:"Merlo", y:4 }, { x:"Pilar", y:3 }, { x:"Talar", y:3 }, { x:"Crovara", y:2 }, { x:"Gral Rodriguez", y:2 }, { x:"Palomar", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Manuel Alberti", y:1 }],
      "Gustavo Gómez": [{ x:"Olivos", y:8 }, { x:"Boulogne", y:7 }, { x:"Caballito", y:7 }, { x:"Caseros", y:6 }, { x:"Flores 1", y:6 }, { x:"Loma Hermosa", y:4 }, { x:"Munro", y:4 }, { x:"Flores 2", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Adelina", y:2 }, { x:"Ballester", y:2 }, { x:"Hurlingham", y:2 }, { x:"Liniers", y:1 }],
    },
    sep26: {
      "total": [{ x:"Aper Escobar", y:19 }, { x:"Flores 2", y:8 }, { x:"Caseros", y:7 }, { x:"Jose Leon Suarez", y:7 }, { x:"Monte Grande", y:7 }, { x:"Liniers", y:5 }, { x:"Loma Hermosa", y:5 }, { x:"Munro", y:5 }, { x:"Talar", y:5 }, { x:"Zarate", y:5 }, { x:"Aper Berazategui", y:4 }, { x:"Avellaneda", y:4 }, { x:"Gral Rodriguez", y:4 }, { x:"Luján", y:4 }, { x:"Mataderos", y:4 }, { x:"Moron", y:4 }, { x:"Aper Quilmes", y:3 }, { x:"Ballester", y:3 }, { x:"Flores 1", y:3 }, { x:"Florida", y:3 }, { x:"Manuel Alberti", y:3 }, { x:"Pilar", y:3 }, { x:"Tucuman", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Wilde", y:3 }, { x:"Banfield", y:2 }, { x:"Boulogne", y:2 }, { x:"Garin", y:2 }, { x:"Jose C Paz", y:2 }, { x:"Laferrere", y:2 }, { x:"Moreno", y:2 }, { x:"San Isidro", y:2 }, { x:"San Miguel", y:2 }, { x:"Adelina", y:1 }, { x:"Caballito", y:1 }, { x:"La Plata", y:1 }, { x:"Lanus", y:1 }, { x:"Lomas De Zamora", y:1 }, { x:"Quilmes", y:1 }, { x:"San Justo", y:1 }, { x:"Temperley", y:1 }, { x:"Tortuguitas", y:1 }],
      "Facundo Aramburo": [{ x:"Monte Grande", y:7 }, { x:"Aper Berazategui", y:4 }, { x:"Avellaneda", y:4 }, { x:"Aper Quilmes", y:3 }, { x:"Florida", y:3 }, { x:"Tucuman", y:3 }, { x:"Wilde", y:3 }, { x:"Banfield", y:2 }, { x:"La Plata", y:1 }, { x:"Lanus", y:1 }, { x:"Lomas De Zamora", y:1 }, { x:"Quilmes", y:1 }, { x:"Temperley", y:1 }],
      "Federico Gómez": [{ x:"Aper Escobar", y:19 }, { x:"Talar", y:5 }, { x:"Zarate", y:5 }, { x:"Gral Rodriguez", y:4 }, { x:"Luján", y:4 }, { x:"Moron", y:4 }, { x:"Manuel Alberti", y:3 }, { x:"Pilar", y:3 }, { x:"Garin", y:2 }, { x:"Jose C Paz", y:2 }, { x:"Laferrere", y:2 }, { x:"Moreno", y:2 }, { x:"San Miguel", y:2 }, { x:"San Justo", y:1 }, { x:"Tortuguitas", y:1 }],
      "Gustavo Gómez": [{ x:"Flores 2", y:8 }, { x:"Caseros", y:7 }, { x:"Jose Leon Suarez", y:7 }, { x:"Liniers", y:5 }, { x:"Loma Hermosa", y:5 }, { x:"Munro", y:5 }, { x:"Mataderos", y:4 }, { x:"Ballester", y:3 }, { x:"Flores 1", y:3 }, { x:"Vicente Lopez", y:3 }, { x:"Boulogne", y:2 }, { x:"San Isidro", y:2 }, { x:"Adelina", y:1 }, { x:"Caballito", y:1 }],
    },
    oct26: {
      "total": [{ x:"Aper San Martin", y:16 }, { x:"San Justo", y:8 }, { x:"Villa Ballester", y:8 }, { x:"Aper Quilmes", y:6 }, { x:"Flores 2", y:6 }, { x:"Jose C Paz", y:6 }, { x:"La Plata", y:6 }, { x:"Pilar", y:6 }, { x:"Vicente Lopez", y:6 }, { x:"Aper Escobar", y:5 }, { x:"Flores 1", y:5 }, { x:"Lomas De Zamora", y:5 }, { x:"Moreno", y:5 }, { x:"Caseros", y:4 }, { x:"Crovara", y:4 }, { x:"Monte Grande", y:4 }, { x:"San Isidro", y:4 }, { x:"Villa Adelina", y:4 }, { x:"Adrogue", y:3 }, { x:"Aper Cordoba Prov", y:3 }, { x:"Grand Bourg", y:3 }, { x:"Lanus", y:3 }, { x:"Liniers", y:3 }, { x:"Ramos Mejia", y:3 }, { x:"Rosario", y:3 }, { x:"San Miguel", y:3 }, { x:"Caballito", y:2 }, { x:"Florida", y:2 }, { x:"Garin", y:2 }, { x:"Laferrere", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Luján", y:2 }, { x:"Manuel Alberti", y:2 }, { x:"Once", y:2 }, { x:"Pacheco", y:2 }, { x:"Pueyrredon", y:2 }, { x:"San Fernando", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Virreyes", y:2 }, { x:"Wilde", y:2 }, { x:"Avellaneda", y:1 }, { x:"Berazategui", y:1 }, { x:"Glew", y:1 }, { x:"Hurlingham", y:1 }, { x:"Loma Hermosa", y:1 }, { x:"Mataderos", y:1 }, { x:"Munro", y:1 }, { x:"Pompeya", y:1 }, { x:"Rodriguez", y:1 }, { x:"Varela", y:1 }],
      "Facundo Aramburo": [{ x:"Aper Quilmes", y:6 }, { x:"La Plata", y:6 }, { x:"Lomas De Zamora", y:5 }, { x:"Monte Grande", y:4 }, { x:"Adrogue", y:3 }, { x:"Lanus", y:3 }, { x:"Rosario", y:3 }, { x:"Florida", y:2 }, { x:"Once", y:2 }, { x:"Pueyrredon", y:2 }, { x:"Wilde", y:2 }, { x:"Avellaneda", y:1 }, { x:"Berazategui", y:1 }, { x:"Glew", y:1 }, { x:"Pompeya", y:1 }, { x:"Varela", y:1 }],
      "Federico Gómez": [{ x:"San Justo", y:8 }, { x:"Jose C Paz", y:6 }, { x:"Pilar", y:6 }, { x:"Aper Escobar", y:5 }, { x:"Moreno", y:5 }, { x:"Crovara", y:4 }, { x:"Grand Bourg", y:3 }, { x:"Ramos Mejia", y:3 }, { x:"San Miguel", y:3 }, { x:"Garin", y:2 }, { x:"Laferrere", y:2 }, { x:"Los Polvorines", y:2 }, { x:"Luján", y:2 }, { x:"Manuel Alberti", y:2 }, { x:"Tortuguitas", y:2 }, { x:"Rodriguez", y:1 }],
      "Gustavo Gómez": [{ x:"Aper San Martin", y:16 }, { x:"Villa Ballester", y:8 }, { x:"Flores 2", y:6 }, { x:"Vicente Lopez", y:6 }, { x:"Flores 1", y:5 }, { x:"Caseros", y:4 }, { x:"San Isidro", y:4 }, { x:"Villa Adelina", y:4 }, { x:"Aper Cordoba Prov", y:3 }, { x:"Liniers", y:3 }, { x:"Caballito", y:2 }, { x:"Pacheco", y:2 }, { x:"San Fernando", y:2 }, { x:"Virreyes", y:2 }, { x:"Hurlingham", y:1 }, { x:"Loma Hermosa", y:1 }, { x:"Mataderos", y:1 }, { x:"Munro", y:1 }],
    },
    nov26: {
      "total": [{ x:"San Martin", y:12 }, { x:"Villa Adelina", y:9 }, { x:"Berazategui", y:8 }, { x:"Loma Hermosa", y:7 }, { x:"Luján", y:7 }, { x:"Mataderos", y:7 }, { x:"Monte Grande", y:7 }, { x:"Aper Quilmes", y:6 }, { x:"Lanus", y:6 }, { x:"Vicente Lopez", y:6 }, { x:"Aper Escobar", y:5 }, { x:"Avellaneda", y:5 }, { x:"Caseros", y:5 }, { x:"Laferrere", y:5 }, { x:"Munro", y:5 }, { x:"Palomar", y:5 }, { x:"Pueyrredon", y:5 }, { x:"Virreyes", y:5 }, { x:"Wilde", y:5 }, { x:"Crovara", y:4 }, { x:"Garin", y:4 }, { x:"Jose Leon Suarez", y:4 }, { x:"Liniers", y:4 }, { x:"Lomas De Zamora", y:4 }, { x:"Los Polvorines", y:4 }, { x:"Merlo", y:4 }, { x:"San Justo", y:4 }, { x:"Villa Ballester", y:4 }, { x:"Adrogue", y:3 }, { x:"Aper San Martin", y:3 }, { x:"Grand Bourg", y:3 }, { x:"Jose C Paz", y:3 }, { x:"Manuel Alberti", y:3 }, { x:"Moreno", y:3 }, { x:"Pilar", y:3 }, { x:"Rodriguez", y:3 }, { x:"San Isidro", y:3 }, { x:"Zarate", y:3 }, { x:"Callao", y:2 }, { x:"Flores", y:2 }, { x:"Flores 2", y:2 }, { x:"Glew", y:2 }, { x:"La Plata", y:2 }, { x:"Olivos", y:2 }, { x:"Once", y:2 }, { x:"Pellegrini", y:2 }, { x:"Varela", y:2 }, { x:"Boulogne", y:1 }, { x:"Pacheco", y:1 }, { x:"Pompeya", y:1 }, { x:"Quilmes", y:1 }, { x:"Ramos Mejia", y:1 }, { x:"Rosario", y:1 }, { x:"San Fernando", y:1 }, { x:"Solano", y:1 }, { x:"Tucuman", y:1 }],
      "Facundo Aramburo": [{ x:"Berazategui", y:8 }, { x:"Monte Grande", y:7 }, { x:"Aper Quilmes", y:6 }, { x:"Lanus", y:6 }, { x:"Avellaneda", y:5 }, { x:"Pueyrredon", y:5 }, { x:"Wilde", y:5 }, { x:"Lomas De Zamora", y:4 }, { x:"Adrogue", y:3 }, { x:"Callao", y:2 }, { x:"Glew", y:2 }, { x:"La Plata", y:2 }, { x:"Once", y:2 }, { x:"Pellegrini", y:2 }, { x:"Varela", y:2 }, { x:"Pompeya", y:1 }, { x:"Quilmes", y:1 }, { x:"Rosario", y:1 }, { x:"Solano", y:1 }, { x:"Tucuman", y:1 }],
      "Federico Gómez": [{ x:"Luján", y:7 }, { x:"Aper Escobar", y:5 }, { x:"Laferrere", y:5 }, { x:"Palomar", y:5 }, { x:"Crovara", y:4 }, { x:"Garin", y:4 }, { x:"Los Polvorines", y:4 }, { x:"Merlo", y:4 }, { x:"San Justo", y:4 }, { x:"Grand Bourg", y:3 }, { x:"Jose C Paz", y:3 }, { x:"Manuel Alberti", y:3 }, { x:"Moreno", y:3 }, { x:"Pilar", y:3 }, { x:"Rodriguez", y:3 }, { x:"Zarate", y:3 }, { x:"Ramos Mejia", y:1 }],
      "Gustavo Gómez": [{ x:"San Martin", y:12 }, { x:"Villa Adelina", y:9 }, { x:"Loma Hermosa", y:7 }, { x:"Mataderos", y:7 }, { x:"Vicente Lopez", y:6 }, { x:"Caseros", y:5 }, { x:"Munro", y:5 }, { x:"Virreyes", y:5 }, { x:"Jose Leon Suarez", y:4 }, { x:"Liniers", y:4 }, { x:"Villa Ballester", y:4 }, { x:"Aper San Martin", y:3 }, { x:"San Isidro", y:3 }, { x:"Flores", y:2 }, { x:"Flores 2", y:2 }, { x:"Olivos", y:2 }, { x:"Boulogne", y:1 }, { x:"Pacheco", y:1 }, { x:"San Fernando", y:1 }],
    },
  },
};

window.MONTHS = [
  { key: 'may25', short: 'MAY', year: 2025 },
  { key: 'jun25', short: 'JUN', year: 2025 },
  { key: 'jul25', short: 'JUL', year: 2025 },
  { key: 'ago25', short: 'AGO', year: 2025 },
  { key: 'sep25', short: 'SEP', year: 2025 },
  { key: 'oct25', short: 'OCT', year: 2025 },
  { key: 'nov25', short: 'NOV', year: 2025 },
  { key: 'dic25', short: 'DIC', year: 2025 },
  { key: 'ene26', short: 'ENE', year: 2026 },
  { key: 'feb26', short: 'FEB', year: 2026 },
  { key: 'mar26', short: 'MAR', year: 2026 },
  { key: 'abr26', short: 'ABR', year: 2026 },
  { key: 'may26', short: 'MAY', year: 2026 },
  { key: 'jun26', short: 'JUN', year: 2026 },
  { key: 'jul26', short: 'JUL', year: 2026 },
  { key: 'ago26', short: 'AGO', year: 2026 },
  { key: 'sep26', short: 'SEP', year: 2026 },
  { key: 'oct26', short: 'OCT', year: 2026 },
  { key: 'nov26', short: 'NOV', year: 2026 },
];

// ─── BAJAS — empresa total (ambas marcas), por mes ───
// Fuente: planilla de bajas.xlsx (fila "Bajas"), May 2025 – Sep 2026. Oct 2026: suma de las bajas
// de las tablas "Rotación por Regional" de Sabores y Extremas (Oct y Nov 2026).
window.BAJAS_MENSUAL = {
  may25: 172,
  jun25: 168,
  jul25: 179,
  ago25: 242,
  sep25: 217,
  oct25: 222,
  nov25: 170,
  dic25: 309,
  ene26: 381,
  feb26: 337,
  mar26: 424,
  abr26: 332,
  may26: 288,
  jun26: 224,
  jul26: 260,
  ago26: 276,
  sep26: 290,
  oct26: 349,
  nov26: 463,
};

// ─── INGRESOS POR APERTURAS — por marca y por mes ───
// Fuente: referencia "EXTREMAS - YTD" (Jul / Ago 2026). Pendiente: Sabores y Sep 2026.
window.APERTURAS = {
  extremas: { jul26: 47, ago26: 44 },
};

// ─── ROTACIÓN POR REGIONAL — por marca y por mes ───
// Fuente: tablas "ROTACIÓN SABORES" / "ROTACIÓN EXTREMAS" (Jul–Sep 2026) y "Rotación por Regional" (Oct 2026).
// "x" debe coincidir con el matchLabel de window.GERENCIAS. El % de rotación se
// calcula en vivo: ((altas + bajas) / 2) / ((dotación inicial + final) / 2).
// Oct 2026 Sabores: la tabla traía invertidas las altas de Calderón (79) y Biurra (17); se usan las
// del listado de altas (Calderón 17, Biurra 79) y la dotación final se recalcula como
// inicial + altas − bajas (Calderón 450 → 388, Biurra 465 → 527; el total de la marca no cambia).
// Nov 2026: tal cual la tabla (la dotación inicial de Calderón 450 y Biurra 465 es la final de la
// tabla original de octubre). dotIdeal = dotación ideal de la regional.
window.ROTACION = {
  sabores: {
    jul26: [
      { x:'Agustín Sbampato', dotIni:452, dotFin:449, altas:24, bajas:27 },
      { x:'Gustavo Cabrera',  dotIni:422, dotFin:415, altas:26, bajas:33 },
      { x:'Ivo Pisaniello',       dotIni:382, dotFin:413, altas:71, bajas:40 },
      { x:'Lucía Vélez',      dotIni:253, dotFin:247, altas: 7, bajas:13 },
      { x:'Marcelo Biurra',   dotIni:460, dotFin:472, altas:46, bajas:34 },
    ],
    ago26: [
      { x:'Agustín Sbampato', dotIni:449, dotFin:470, altas:42, bajas:21 },
      { x:'Gustavo Cabrera',  dotIni:415, dotFin:436, altas:48, bajas:27 },
      { x:'Sebastián Calderón', dotIni:413, dotFin:430, altas:58, bajas:41 },
      { x:'Lucía Vélez',      dotIni:247, dotFin:252, altas:26, bajas:21 },
      { x:'Marcelo Biurra',   dotIni:472, dotFin:498, altas:54, bajas:28 },
    ],
    sep26: [
      { x:'Agustín Sbampato',   dotIni:470, dotFin:456, altas:24, bajas:38 },
      { x:'Gustavo Cabrera',    dotIni:436, dotFin:426, altas:22, bajas:32 },
      { x:'Sebastián Calderón', dotIni:430, dotFin:420, altas:20, bajas:30 },
      { x:'Lucía Vélez',        dotIni:252, dotFin:265, altas:25, bajas:12 },
      { x:'Marcelo Biurra',     dotIni:498, dotFin:483, altas:22, bajas:37 },
    ],
    oct26: [
      { x:'Agustín Sbampato',    dotIni:456, dotFin:411, altas: 8, bajas:53 },
      { x:'Gustavo Cabrera',     dotIni:426, dotFin:410, altas:25, bajas:41 },
      { x:'Sebastián Calderón',  dotIni:420, dotFin:388, altas:17, bajas:49 },
      { x:'Lucía Vélez',         dotIni:265, dotFin:238, altas: 0, bajas:27 },
      { x:'Marcelo Biurra',      dotIni:483, dotFin:527, altas:79, bajas:35 },
    ],
    nov26: [
      { x:'Agustín Sbampato',    dotIdeal:395, dotIni:411, dotFin:381, altas:12, bajas:42 },
      { x:'Gustavo Cabrera',     dotIdeal:343, dotIni:410, dotFin:360, altas:43, bajas:93 },
      { x:'Sebastián Calderón',  dotIdeal:290, dotIni:450, dotFin:436, altas:72, bajas:86 },
      { x:'Lucía Vélez',         dotIdeal:304, dotIni:238, dotFin:232, altas:26, bajas:32 },
      { x:'Marcelo Biurra',      dotIdeal:432, dotIni:465, dotFin:438, altas:26, bajas:53 },
    ],
  },
  extremas: {
    jul26: [
      { x:'Facundo Aramburo', dotIni:458, dotFin:465, altas: 52, bajas:45 },
      { x:'Federico Gómez',   dotIni:486, dotFin:509, altas: 66, bajas:43 },
      { x:'Gustavo Gómez',    dotIni:287, dotFin:362, altas:100, bajas:25 },
    ],
    ago26: [
      { x:'Facundo Aramburo', dotIni:465, dotFin:524, altas:103, bajas:44 },
      { x:'Federico Gómez',   dotIni:509, dotFin:537, altas: 70, bajas:42 },
      { x:'Gustavo Gómez',    dotIni:362, dotFin:365, altas: 55, bajas:52 },
    ],
    sep26: [
      { x:'Facundo Aramburo', dotIni:524, dotFin:507, altas:27, bajas:44 },
      { x:'Federico Gómez',   dotIni:537, dotFin:547, altas:60, bajas:50 },
      { x:'Gustavo Gómez',    dotIni:365, dotFin:369, altas:51, bajas:47 },
    ],
    oct26: [
      { x:'Facundo Aramburo',    dotIni:507, dotFin:497, altas:34, bajas:44 },
      { x:'Federico Gómez',      dotIni:547, dotFin:550, altas:51, bajas:48 },
      { x:'Gustavo Gómez',       dotIni:369, dotFin:375, altas:58, bajas:52 },
    ],
    nov26: [
      { x:'Facundo Aramburo',    dotIdeal:461, dotIni:497, dotFin:487, altas:40, bajas:50 },
      { x:'Federico Gómez',      dotIdeal:543, dotIni:550, dotFin:527, altas:33, bajas:56 },
      { x:'Gustavo Gómez',       dotIdeal:472, dotIni:375, dotFin:388, altas:64, bajas:51 },
    ],
  },
};

// ─── FÁBRICAS (Recursos Humanos Soft) — ingresos por dirección y por mes ───
// Fuente: "Resultados AGO / SEP - Fábrica" (Gerencia Soft) y "Datos Selección Fábrica Octubre",
// Ene–Oct 2026, y "Ingresos Noviembre" (Nov 2026). Por dirección: exp = ingresos por expansión de nómina, rot = ingresos por rotación
// de personal (reemplazos). Desde octubre el informe viene por dirección; Ene–Sep se re-sumaron
// desde las áreas del informe anterior: Logística → Supply Chain, Calidad → Calidad,
// Mantenimiento + Fábricas + Admin → Producción (el detalle por área queda en el historial de git).
// gerencias = gerencias y jefaturas a cargo de cada dirección (del mismo Excel de octubre).
window.FABRICAS = {
  direcciones: [
    { key:'produccion', name:'Producción',   short:'Producción', icon:'factory',     color:'#7A5BB0',
      director:'Daniel Mena Segura',
      gerencias:['Gerencia de Producción', 'Gerencia de Mantenimiento', 'Jefatura de Control Administrativo'] },
    { key:'supply',     name:'Supply Chain', short:'Supply Chain', icon:'truck',       color:'#3B66A8',
      director:'Martín Gonzalez Minardi',
      gerencias:['Gerencia de Distribución', 'Gerencia de Depósito Extremas y Papelera'] },
    { key:'calidad',    name:'Calidad',      short:'Calidad',    icon:'badge-check', color:'#B97C33',
      director:'Sabrina Gomez',
      gerencias:['Gerencia de Aseguramiento de Calidad', 'Gerencia de Control de Calidad', 'Gerencia de Auditoría', 'Gerencia de Investigación y Desarrollo'] },
  ],
  ingresos: {
    ene26: { produccion:{ exp:1, rot: 6 }, supply:{ exp:19, rot: 5 }, calidad:{ exp:2, rot:8 } },
    feb26: { produccion:{ exp:2, rot: 4 }, supply:{ exp: 0, rot: 2 }, calidad:{ exp:0, rot:1 } },
    mar26: { produccion:{ exp:4, rot: 8 }, supply:{ exp: 2, rot:13 }, calidad:{ exp:2, rot:1 } },
    abr26: { produccion:{ exp:1, rot: 9 }, supply:{ exp: 1, rot: 6 }, calidad:{ exp:0, rot:3 } },
    may26: { produccion:{ exp:1, rot: 4 }, supply:{ exp: 0, rot:10 }, calidad:{ exp:1, rot:2 } },
    jun26: { produccion:{ exp:8, rot: 5 }, supply:{ exp: 1, rot:16 }, calidad:{ exp:0, rot:4 } },
    jul26: { produccion:{ exp:8, rot: 5 }, supply:{ exp: 0, rot: 7 }, calidad:{ exp:0, rot:5 } },
    ago26: { produccion:{ exp:1, rot: 2 }, supply:{ exp: 1, rot:31 }, calidad:{ exp:0, rot:1 } },
    sep26: { produccion:{ exp:5, rot: 8 }, supply:{ exp: 0, rot:17 }, calidad:{ exp:0, rot:4 } },
    oct26: { produccion:{ exp:4, rot: 2 }, supply:{ exp: 2, rot:11 }, calidad:{ exp:0, rot:1 } },
    nov26: { produccion:{ exp:0, rot: 5 }, supply:{ exp: 0, rot: 6 }, calidad:{ exp:0, rot:0 } },
  },
};
// Meses de Fábricas: los de window.MONTHS más los que Fábricas tenga y las marcas todavía no
// (siempre al final, así los índices coinciden con window.MONTHS). Hoy no hay ninguno extra.
window.MONTHS_FABRICAS = [...window.MONTHS]
  .filter((m, i, arr) => arr.findIndex(x => x.key === m.key) === i);

const acc = {
  // Sabores = azul acero, Extremas = pizarra (tema "Editorial" de los informes)
  blue:   { '--accent': 'linear-gradient(90deg,#3F6189,#3F6189)', '--accent-color': '#3F6189', '--accent-soft': '#E8EDF4', '--accent-glow': 'rgba(63,97,137,0.22)' },
  cyan:   { '--accent': 'linear-gradient(90deg,#3D5A62,#3D5A62)', '--accent-color': '#3D5A62', '--accent-soft': '#E6EDEE', '--accent-glow': 'rgba(61,90,98,0.22)' },
  purple: { '--accent': 'linear-gradient(90deg,#5B5A85,#787AA8)', '--accent-color': '#3D3D63', '--accent-soft': '#EAEAF2', '--accent-glow': 'rgba(61,61,99,0.28)' },
  amber:  { '--accent': 'linear-gradient(90deg,#8A6A38,#A4855A)', '--accent-color': '#5E4622', '--accent-soft': '#EFEAE0', '--accent-glow': 'rgba(94,70,34,0.26)' },
  green:  { '--accent': 'linear-gradient(90deg,#2C6E51,#3F8A6A)', '--accent-color': '#1B4A36', '--accent-soft': '#E2ECE7', '--accent-glow': 'rgba(27,74,54,0.26)' },
  red:    { '--accent': 'linear-gradient(90deg,#8C3D36,#A85850)', '--accent-color': '#5E2B26', '--accent-soft': '#EFE3E1', '--accent-glow': 'rgba(94,43,38,0.26)' },
  // Fábricas = azul marino (portada del informe de Recursos Humanos Soft)
  navy:   { '--accent': 'linear-gradient(90deg,#24395A,#24395A)', '--accent-color': '#24395A', '--accent-soft': '#E6EAF0', '--accent-glow': 'rgba(36,57,90,0.24)' },
};
window.ACCENTS = acc;

// Nota: se dejan visibles únicamente las unidades Sabores Express y Extremas.
// El resto de las unidades/gestión (Empresa Total, Staff, Fábrica, Judiciales,
// Inspecciones, Horas Extras, Accidentabilidad) permanecen en SECTOR_DATA por si
// se necesitan reactivar, pero no se listan en window.SECTORS.
window.SECTORS = [
  { id:'sabores',         group:'UNIDADES', name:'Sabores Express',  sub:'Cadena de locales gastronómicos',                 accent:'blue',   iconKey:'utensils',  logo:'assets/sabores.png',             headerSub:'Cadena de locales gastronómicos · Altas May 2025–Nov 2026',    tags:['2.493 altas en 2026','77 no presentes en 2026'] },
  { id:'extremas',        group:'UNIDADES', name:'Extremas',         sub:'Operación logística y distribución',             accent:'cyan',   iconKey:'truck',     logo:'assets/extremas.png',            headerSub:'Operación logística y distribución · Altas May 2025–Nov 2026', tags:['2.084 altas en 2026','111 no presentes en 2026'] },
  // Fábricas: grupo propio (no entra en el resumen "ambas marcas" ni en los informes de las
  // marcas); se abre con su propia vista (fabricas.jsx) a partir de window.FABRICAS.
  { id:'fabricas',        group:'FÁBRICAS', name:'Fábricas',         sub:'Recursos Humanos Soft · plantas productivas',    accent:'navy',   iconKey:'factory',   logo:'assets/fabricas/fabricas.png',   headerSub:'Recursos Humanos Soft · Ingresos Ene–Nov 2026', tags:(() => {
    let exp = 0, rot = 0;
    Object.values(window.FABRICAS.ingresos).forEach(m => Object.values(m).forEach(a => { exp += a.exp; rot += a.rot; }));
    return [`${exp + rot} ingresos en 2026`, `${rot} por rotación · ${exp} por expansión`];
  })() },
];

// ─── TENDENCIAS AUSENTISMO ───
const ausEmpresaTend  = [{x:'Ene',y:4.26},{x:'Feb',y:4.33},{x:'Mar',y:6.82},{x:'Abr',y:5.99},{x:'May',y:5.37},{x:'Jun',y:5.57}];
const ausSaboresTond  = [{x:'Ene',y:4.74},{x:'Feb',y:4.16},{x:'Mar',y:5.17},{x:'Abr',y:3.56},{x:'May',y:3.99},{x:'Jun',y:3.57}];
const ausExtremasTend = [{x:'Ene',y:1.40},{x:'Feb',y:1.29},{x:'Mar',y:7.17},{x:'Abr',y:4.38},{x:'May',y:4.13},{x:'Jun',y:4.56}];
const ausStaffTend    = [{x:'Ene',y:null},{x:'Feb',y:6.56},{x:'Mar',y:5.74},{x:'Abr',y:9.28},{x:'May',y:5.28},{x:'Jun',y:4.88}];
const ausFabricaTend  = [{x:'Ene',y:8.60},{x:'Feb',y:6.67},{x:'Mar',y:9.21},{x:'Abr',y:11.43},{x:'May',y:9.61},{x:'Jun',y:10.94}];

// ─── TENDENCIAS ROTACIÓN (Jun: Sabores/Extremas según métrica "Personas X Cese" de indicador_junio_global.xlsx) ───
const rotEmpresaTend  = [{x:'Ene',y:null},{x:'Feb',y:null},{x:'Mar',y:null},{x:'Abr',y:11.62},{x:'May',y:9.96},{x:'Jun',y:10.59}];
const rotSaboresTend  = [{x:'Ene',y:13.90},{x:'Feb',y:13.05},{x:'Mar',y:18.81},{x:'Abr',y:14.52},{x:'May',y:8.50},{x:'Jun',y:9.28}];
const rotExtremasTend = [{x:'Ene',y:17.80},{x:'Feb',y:11.48},{x:'Mar',y:12.16},{x:'Abr',y:13.58},{x:'May',y:12.15},{x:'Jun',y:13.78}];
const rotStaffTend    = [{x:'Ene',y:5.20},{x:'Feb',y:2.63},{x:'Mar',y:4.54},{x:'Abr',y:4.64},{x:'May',y:5.66},{x:'Jun',y:4.04}];
const rotFabricaTend  = [{x:'Ene',y:11.60},{x:'Feb',y:7.82},{x:'Mar',y:7.46},{x:'Abr',y:6.54},{x:'May',y:7.51},{x:'Jun',y:11.97}];

// ─── TENDENCIAS DOTACIÓN (Jun corregido contra INDICADOR_JUNIO_global.xlsx) ───
const dotEmpresaTend  = [{x:'Ene',y:null},{x:'Feb',y:null},{x:'Mar',y:4067},{x:'Abr',y:4101},{x:'May',y:4235},{x:'Jun',y:4443}];
const dotSaboresTend  = [{x:'Ene',y:null},{x:'Feb',y:null},{x:'Mar',y:1668},{x:'Abr',y:1754},{x:'May',y:1845},{x:'Jun',y:1910}];
const dotExtremasTend = [{x:'Ene',y:null},{x:'Feb',y:null},{x:'Mar',y:1107},{x:'Abr',y:1102},{x:'May',y:1121},{x:'Jun',y:1180}];
const dotStaffTend    = [{x:'Ene',y:null},{x:'Feb',y:null},{x:'Mar',y:364},{x:'Abr',y:368},{x:'May',y:374},{x:'Jun',y:393}];
const dotFabricaTend  = [{x:'Ene',y:null},{x:'Feb',y:null},{x:'Mar',y:928},{x:'Abr',y:877},{x:'May',y:895},{x:'Jun',y:960}];

// ─── HORAS EXTRAS ───
const hsTendencia    = [{x:'Ene',y:6325},{x:'Feb',y:4479},{x:'Mar',y:3779},{x:'Abr',y:4169},{x:'May',y:3922},{x:'Jun',y:4141}];
const costoTendencia = [{x:'Ene',y:67.3},{x:'Feb',y:49.4},{x:'Mar',y:38.8},{x:'Abr',y:49.2},{x:'May',y:43.9},{x:'Jun',y:48.1}];

// ─── ACCIDENTABILIDAD ───
const sinTendencia    = [{x:'Ene',y:34},{x:'Feb',y:24},{x:'Mar',y:24},{x:'Abr',y:28},{x:'May',y:20},{x:'Jun',y:24}];
const diasTendencia   = [{x:'Ene',y:926},{x:'Feb',y:396},{x:'Mar',y:846},{x:'Abr',y:607},{x:'May',y:246},{x:'Jun',y:209}];

// ─── ROTACIÓN POR GERENCIA — MAY 2026 (fuente: xlsx ROTACION) ───
const rotSaboresPorGerencia = [
  { x:'A. Sbampato',   y: 8.34 },
  { x:'G. Cabrera',    y: 6.28 },
  { x:'S. Calderón', y:16.05 },
  { x:'L. Velez',      y: 4.06 },
  { x:'M. Biurra',     y: 9.05 },
];
const rotExtremasPorGerencia = [
  { x:'F. Aramburo', y:17.82 },
  { x:'F. Gomez',    y:12.94 },
  { x:'G. Gomez',    y:12.94 },
];
const rotFabricaPorSector = [
  { x:'S. Martín',   y: 7.02 },
  { x:'S. Miguel',   y: 3.23 },
  { x:'Tapas 1',     y:31.43 },
  { x:'Tapas 2',     y:11.86 },
  { x:'Extremas',    y:12.82 },
  { x:'Papelera',    y: 6.17 },
  { x:'Pizzas',      y: 9.09 },
  { x:'J Y Q',       y: 2.15 },
  { x:'Procesadora', y: 6.90 },
  { x:'Mantto.',     y: 5.56 },
  { x:'Calidad',     y: 6.12 },
  { x:'Adm.',        y: 3.45 },
  { x:'Logística',   y: 4.48 },
  { x:'Panificad.',  y:13.67 },
];
const rotFabricaBajasPorSector = [
  { label:'S. Martín',  value: 7 },
  { label:'Tapas 1',    value: 8 },
  { label:'Panificad.', value:11 },
  { label:'Tapas 2',    value: 3 },
  { label:'Extremas',   value: 1 },
  { label:'J Y Q',      value: 4 },
  { label:'Pizzas',     value: 3 },
  { label:'S. Miguel',  value: 6 },
  { label:'Proce.',     value: 1 },
  { label:'Logística',  value: 4 },
  { label:'Otros',      value: 7 },
];
const sdGerencia = { type:'bar', title:'Rotación por gerencia / sector', sub:'S/D para este período — desglose disponible solo en May 2026', data:[{x:'S/D',y:null}] };
const sdGerenciaStaff = { type:'bar', title:'Rotación por área / gerencia', sub:'S/D — sin desglose en la fuente para Staff', data:[{x:'S/D',y:null}] };

// ─── FÁBRICA · GESTIÓN Y ACOMPAÑAMIENTO DE BAJAS VOLUNTARIAS (fuente: xlsx GESTION_Y_ACOMPAÑAMIENTO_DE_BAJAS_VOLUNTARIAS) ───
// Detalle nominal por persona: sector, puesto, fechas, razón social, acción, liquidación final,
// costo teórico de despido sin causa y ahorro de gestión (diferencia). Datos reales Mar-Jun 2026.

const bajasVolCols = [
  { key:'sector',  label:'SECTOR' },
  { key:'nombre',  label:'APELLIDO Y NOMBRE' },
  { key:'puesto',  label:'PUESTO' },
  { key:'ingreso', label:'F. INGRESO' },
  { key:'egreso',  label:'F. EGRESO' },
  { key:'razon',   label:'RAZÓN SOCIAL' },
  { key:'accion',  label:'ACCIÓN', badge:true },
  { key:'liq',     label:'LIQ. FINAL',        align:'right' },
  { key:'desp',    label:'DESPIDO S/C',       align:'right' },
  { key:'ahorro',  label:'AHORRO / GESTIÓN',  align:'right', strong:true },
];

const bajasVolMarRows = [
  { sector:'San Miguel',      nombre:'CASTRO, YORDANO',            puesto:'Operario/a',              ingreso:'21/12/2023', egreso:'19/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$547.665,45',    desp:'$40.600.800',  ahorro:'$40.053.134,55' },
  { sector:'San Miguel',      nombre:'TOLEDO, DYLAN',              puesto:'Operario/a',              ingreso:'20/09/2023', egreso:'09/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$330.993,00',    desp:'$5.966.821',   ahorro:'$5.635.828,00' },
  { sector:'Logística',       nombre:'GARAY, ERICA',               puesto:'Líder Logístico',         ingreso:'26/10/2021', egreso:'17/03/2026', razon:'Dick And Mac',   accion:'Desvinculación por acuerdo',           liq:'$7.500.000,00',  desp:'$11.722.200',  ahorro:'$4.222.200,00' },
  { sector:'Logística',       nombre:'GOMEZ DE OLIVERA, ALAN',     puesto:'Coordinador',             ingreso:'07/04/2025', egreso:'27/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$2.000.000,00',  desp:'$6.912.100',   ahorro:'$4.912.100,00' },
  { sector:'San Martín',      nombre:'ALEGRE, ANGEL GABRIEL',      puesto:'Operario/a',              ingreso:'03/07/2025', egreso:'27/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$1.291.677,10',  desp:'$2.096.600',   ahorro:'$804.922,90' },
  { sector:'Tapas 2',         nombre:'FLORES, JUAN',               puesto:'Operario/a',              ingreso:'12/03/2025', egreso:'03/03/2026', razon:'Sancor',         accion:'Desvinculación por acuerdo',           liq:'$2.000.000,00',  desp:'$4.890.000',   ahorro:'$2.890.000,00' },
  { sector:'Jamón y Queso',   nombre:'DAVALOS CANDIA, ESTEBAN',    puesto:'Operario/a',              ingreso:'15/06/2024', egreso:'16/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$977.338,66',    desp:'$4.773.900',   ahorro:'$3.796.561,34' },
  { sector:'Procesadora',     nombre:'DUARTE, FACUNDO',            puesto:'Operario/a',              ingreso:'08/11/2025', egreso:'09/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$319.227,68',    desp:'$2.096.600',   ahorro:'$1.777.372,32' },
  { sector:'San Martín',      nombre:'INSAURRALDE, GUILLERMO',     puesto:'Operario/a',              ingreso:'06/02/2023', egreso:'04/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$528.549,03',    desp:'$6.162.700',   ahorro:'$5.634.150,97' },
  { sector:'Pizzas',          nombre:'RULOFF, ELIZABETH',          puesto:'Operario/a',              ingreso:'17/12/2025', egreso:'28/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$931.738,93',    desp:'$5.096.600',   ahorro:'$4.164.861,07' },
  { sector:'Pizzas',          nombre:'GARCIA, AYELEN',             puesto:'Operario/a',              ingreso:'10/12/2024', egreso:'12/03/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$836.593,98',    desp:'$3.200.000',   ahorro:'$2.363.406,02' },
  { sector:'Pizzas',          nombre:'IÑIGO, CAMILA',              puesto:'Operario/a',              ingreso:'30/12/2024', egreso:'18/03/2026', razon:'Certaldo',       accion:'Gestión y acompañamiento / Renuncia', liq:'$505.493,29',    desp:'$3.200.000',   ahorro:'$2.694.506,71' },
];

const bajasVolAbrRows = [
  { sector:'Jamón y Queso',   nombre:'ALEGRE, FERNANDO EMANUEL',   puesto:'Operario/a', ingreso:'08/12/2025', egreso:'14/04/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$619.151,00',    desp:'$2.850.000',  ahorro:'$2.230.849,00' },
  { sector:'Jamón y Queso',   nombre:'DUARTE, ARIEL',              puesto:'Operario/a', ingreso:'11/12/2025', egreso:'14/04/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$477.822,90',    desp:'$2.650.000',  ahorro:'$2.172.177,10' },
  { sector:'Pizzas',          nombre:'BERDEN, SASHA',              puesto:'Operario/a', ingreso:'27/01/2026', egreso:'17/04/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$508.229,02',    desp:'$2.510.000',  ahorro:'$2.001.770,98' },
  { sector:'Extremas',        nombre:'PEREZ, BRIAN',               puesto:'Ayudante de Chofer', ingreso:'01/06/2023', egreso:'16/04/2026', razon:'Sancor',  accion:'Gestión y acompañamiento / Renuncia', liq:'$1.851.735,73',  desp:'$7.971.900',  ahorro:'$6.120.164,27' },
  { sector:'Pizzas',          nombre:'GUTIERREZ, MARIA',           puesto:'Operario/a', ingreso:'24/01/2025', egreso:'30/04/2026', razon:'Certaldo',       accion:'Desvinculación por acuerdo',           liq:'$2.000.000,00',  desp:'$4.195.500',  ahorro:'$2.195.500,00' },
  { sector:'Medialunas',      nombre:'QUINTEROS, ALEJO',           puesto:'Operario/a', ingreso:'21/02/2025', egreso:'09/04/2026', razon:'La Empanadería', accion:'Gestión y acompañamiento / Renuncia', liq:'$908.279,56',    desp:'$4.195.500',  ahorro:'$3.287.220,44' },
  { sector:'San Miguel',      nombre:'SANCHEZ, BRIAN',             puesto:'Operario/a', ingreso:'08/06/2025', egreso:'07/04/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$1.215.144,32',  desp:'$4.095.600',  ahorro:'$2.880.455,68' },
  { sector:'Jamón y Queso',   nombre:'VELASQUEZ, DAIANA',          puesto:'Operario/a', ingreso:'06/12/2024', egreso:'20/04/2026', razon:'Sancor',         accion:'Gestión y acompañamiento / Renuncia', liq:'$206.383,94',    desp:'$3.651.000',  ahorro:'$3.444.616,06' },
];

const bajasVolMayRows = [
  { sector:'Extremas',         nombre:'DOLAGARAY, IVAN',            puesto:'Operario/a',                  ingreso:'28/02/2025', egreso:'20/05/2026', razon:'Sancor',       accion:'Gestión y acompañamiento / Renuncia', liq:'$402.266,81',    desp:'$5.087.600',  ahorro:'$4.685.333,19' },
  { sector:'Calidad Fábricas', nombre:'RAMIREZ, GUILLERMO',         puesto:'Jefe de Calidad Operativo',   ingreso:'10/04/2024', egreso:'04/05/2026', razon:'Sancor',       accion:'Gestión y acompañamiento / Renuncia', liq:'$780.048,21',    desp:'$7.287.500',  ahorro:'$6.507.451,79' },
  { sector:'San Martín',       nombre:'ALMADA, NARELA',             puesto:'Operario/a',                  ingreso:'23/06/2025', egreso:'12/05/2026', razon:'Dick And Mac', accion:'Gestión y acompañamiento / Renuncia', liq:'$1.533.926,64',  desp:'$5.096.600',  ahorro:'$3.562.673,36' },
  { sector:'Pizzas',           nombre:'SANCHEZ, VICTOR',            puesto:'Operario/a',                  ingreso:'15/11/2021', egreso:'21/05/2026', razon:'Sancor',       accion:'Desvinculación por acuerdo',           liq:'$853.048,63',    desp:'$9.102.000',  ahorro:'$8.248.951,37' },
  { sector:'San Martín',       nombre:'FERRARO, DAVID',             puesto:'Operario/a',                  ingreso:'04/05/2025', egreso:'12/05/2026', razon:'Sancor',       accion:'Gestión y acompañamiento / Renuncia', liq:'$509.339,06',    desp:'$4.025.500',  ahorro:'$3.516.160,94' },
];

const bajasVolJunRows = [
  { sector:'San Miguel', nombre:'BARRIONUEVO, NAHUEL',       puesto:'Operario/a', ingreso:'30/06/2024', egreso:'27/06/2026', razon:'Bollos y Rellenos', accion:'Desvinculación por acuerdo',           liq:'$2.000.000,00',  desp:'$6.101.800',  ahorro:'$4.101.800,00' },
  { sector:'San Miguel', nombre:'CARABAJAL, BRENDA',         puesto:'Operario/a', ingreso:'10/07/2024', egreso:'27/06/2026', razon:'Bollos y Rellenos', accion:'Gestión y acompañamiento / Renuncia', liq:'$844.181,37',    desp:'$6.101.800',  ahorro:'$5.257.618,63' },
  { sector:'San Martín',  nombre:'RIBAS, PAMELA',             puesto:'Operario/a', ingreso:'10/07/2024', egreso:'12/06/2026', razon:'La Empanadería',    accion:'Gestión y acompañamiento / Renuncia', liq:'$896.872,09',    desp:'$6.101.800',  ahorro:'$5.204.927,91' },
  { sector:'San Martín',  nombre:'AGÜERO, ALAN',              puesto:'Operario/a', ingreso:'23/09/2025', egreso:'02/06/2026', razon:'La Empanadería',    accion:'Gestión y acompañamiento / Renuncia', liq:'$665.681,00',    desp:'$2.650.000',  ahorro:'$1.984.319,00' },
  { sector:'San Martín',  nombre:'PERALTA, TOMAS',            puesto:'Operario/a', ingreso:'13/11/2024', egreso:'02/06/2026', razon:'La Empanadería',    accion:'Gestión y acompañamiento / Renuncia', liq:'$928.642,40',    desp:'$6.101.800',  ahorro:'$5.173.157,60' },
  { sector:'San Miguel', nombre:'FRIAS, NAHUEL',             puesto:'Operario/a', ingreso:'17/12/2024', egreso:'27/06/2026', razon:'Bollos y Rellenos', accion:'Gestión y acompañamiento / Renuncia', liq:'$844.667,50',    desp:'$6.101.800',  ahorro:'$5.257.132,50' },
  { sector:'San Miguel', nombre:'GOMEZ, FABRICIO',           puesto:'Operario/a', ingreso:'04/11/2021', egreso:'27/06/2026', razon:'Bollos y Rellenos', accion:'Desvinculación por acuerdo',           liq:'$4.000.000,00',  desp:'$10.243.400', ahorro:'$6.243.400,00' },
];

function bajasVolDetail(key, mesLabel, rows, totalLiq, totalDesp, totalAhorro, cantidad, acumulado) {
  return {
    key, title:`Gestión y Acompañamiento de Bajas Voluntarias — ${mesLabel}`, iconEmoji:'🤝', accent:'amber', type:'table',
    topChips:[
      { label:'Casos', value:String(cantidad), tone:'amber' },
      { label:'Liq. final', value: totalLiq, tone:'blue' },
      { label:'Ahorro gestión', value: totalAhorro, tone:'green' },
      { label:'Ahorro acum. (Ene-Jun)', value: acumulado, tone:'green' },
    ],
    columns: bajasVolCols,
    rows,
    totalRow:{
      label: `TOTAL ${mesLabel.toUpperCase()} — ${cantidad} casos`,
      value: totalAhorro,
      chips:[
        { label:'Liq. final', value: totalLiq, tone:'blue' },
        { label:'Ahorro gestión', value: totalAhorro, tone:'green' },
        { label:'Ahorro acum.', value: acumulado, tone:'green' },
      ],
    },
  };
}

// Total ahorrado histórico (Mar-Jun 2026, todas las razones sociales): $163.024.723,70

// ─── ACCIDENTABILIDAD · ARRASTRE — SINIESTROS CERRADOS DE MESES ANTERIORES (Jun 2026) ───
// Fuente: excel de siniestralidad histórico. 13 de 14 casos confirmados; falta 1 por cargar.
const arrastreCerradosJunCols = [
  { key:'siniestro',  label:'N° SINIESTRO' },
  { key:'nombre',     label:'APELLIDO Y NOMBRE' },
  { key:'fecha',      label:'FECHA SINIESTRO' },
  { key:'fechaAlta',  label:'FECHA DE ALTA' },
  { key:'sector',     label:'SECTOR', badge:true },
  { key:'modulo',     label:'MÓDULO/LOCAL' },
  { key:'lesion',     label:'TIPO DE LESIÓN' },
  { key:'diasAcum',   label:'DÍAS ACUM.', align:'right' },
  { key:'diasCierre', label:'DÍAS AL CIERRE', align:'right' },
  { key:'razon',      label:'RAZÓN SOCIAL' },
  { key:'tipo',       label:'TIPO DE SINIESTRO' },
  { key:'gravedad',   label:'GRAVEDAD', badge:true },
];

const arrastreCerradosJunRows = [
  { siniestro:'2648702',   nombre:'DALLER ALEJO ABEL',            fecha:'19/10/2025', fechaAlta:'29/06/2026', sector:'LOCALES', modulo:'Local Escobar Sabores',        lesion:'Fractura',      diasAcum:253, diasCierre:225, razon:'Castro Cintia Noemí',   tipo:'In Itinere', gravedad:'Grave'    },
  { siniestro:'600518933', nombre:'BARRIOS LAUTARO',              fecha:'17/12/2025', fechaAlta:'24/06/2026', sector:'FÁBRICA', modulo:'Fábrica San Miguel',           lesion:'Corte',         diasAcum:189, diasCierre:23,  razon:'Sancor Seguros',        tipo:'Laboral',     gravedad:'Leve'     },
  { siniestro:'2683675',   nombre:'EISENACHT LEANDRO EZEQUIEL',   fecha:'27/01/2026', fechaAlta:'11/06/2026', sector:'LOCALES', modulo:'Local Caballito Extremas',     lesion:'Traumatismo',   diasAcum:135, diasCierre:10,  razon:'González Miguel Ángel', tipo:'In Itinere', gravedad:'Moderado' },
  { siniestro:'2693445',   nombre:'BERTINO GUSTAVO OSCAR',        fecha:'01/03/2026', fechaAlta:'22/06/2026', sector:'FÁBRICA', modulo:'Fábrica San Miguel Logística', lesion:'Traumatismo',   diasAcum:113, diasCierre:21,  razon:'Bollos y Rellenos S.A', tipo:'Laboral',     gravedad:'Leve'     },
  { siniestro:'2707557',   nombre:'CASAL ADRIAN FERNANDO',        fecha:'10/04/2026', fechaAlta:'16/06/2026', sector:'FÁBRICA', modulo:'Fábrica Panificados',          lesion:'Traumatismo',   diasAcum:67,  diasCierre:15,  razon:'Bollos y Rellenos S.A', tipo:'Laboral',     gravedad:'Grave'    },
  { siniestro:'600531471', nombre:'SAUCEDO LEZCANO PABLO NAHUEL', fecha:'19/04/2026', fechaAlta:'11/06/2026', sector:'STAFF',   modulo:'Mantenimiento Staff',          lesion:'Traumatismo',   diasAcum:53,  diasCierre:10,  razon:'Sancor Seguros',        tipo:'Laboral',     gravedad:'Leve'     },
  { siniestro:'1854586',   nombre:'SANTANDER MAXIMILIANO',        fecha:'05/05/2026', fechaAlta:'26/06/2026', sector:'FÁBRICA', modulo:'Fábrica San Martín',           lesion:'Traumatismo',   diasAcum:52,  diasCierre:25,  razon:'La Empanadería',        tipo:'Laboral',     gravedad:'Moderado' },
  { siniestro:'1860526',   nombre:'JUAREZ JOAQUIN',               fecha:'16/05/2026', fechaAlta:'12/06/2026', sector:'LOCALES', modulo:'Local Vicente López Extremas', lesion:'Corte',         diasAcum:27,  diasCierre:11,  razon:'Ruano Rojas Greissi',   tipo:'Laboral',     gravedad:'Leve'     },
  { siniestro:'600536331', nombre:'OJEDA GONZALO DAMIAN',         fecha:'19/05/2026', fechaAlta:'09/06/2026', sector:'STAFF',   modulo:'Mantenimiento Staff',          lesion:'Traumatismos',  diasAcum:21,  diasCierre:8,   razon:'Sancor Seguros',        tipo:'Laboral',     gravedad:'Leve'     },
  { siniestro:'1862065',   nombre:'ALVARENGA JULIO',              fecha:'22/05/2026', fechaAlta:'30/06/2026', sector:'FÁBRICA', modulo:'Fábrica San Martín Logística', lesion:'Traumatismos',  diasAcum:46,  diasCierre:36,  razon:'La Empanadería',        tipo:'In Itinere', gravedad:'Leve'     },
  { siniestro:'2722960',   nombre:'FLORES MIÑO JOHANNA',          fecha:'23/05/2026', fechaAlta:'10/06/2026', sector:'LOCALES', modulo:'Local Crovara Extremas',       lesion:'Traumatismos',  diasAcum:19,  diasCierre:10,  razon:'González Miguel Ángel', tipo:'Laboral',     gravedad:'Leve'     },
  { siniestro:'2723121',   nombre:'VEGA THOMAS',                  fecha:'24/05/2026', fechaAlta:'10/06/2026', sector:'FÁBRICA', modulo:'Fábrica Extremas Logística',   lesion:'Traumatismos',  diasAcum:17,  diasCierre:9,   razon:'Dick and Mack',         tipo:'Laboral',     gravedad:'Leve'     },
  { siniestro:'S/D',       nombre:'VAZQUEZ LUDMILA',              fecha:'29/05/2026', fechaAlta:'13/06/2026', sector:'FÁBRICA', modulo:'Fábrica San Miguel',           lesion:'Traumatismos',  diasAcum:15,  diasCierre:12,  razon:'S/D',                   tipo:'S/D',         gravedad:'S/D'      },
  { siniestro:'2723780',   nombre:'ROJAS NOELIA',                 fecha:'26/05/2026', fechaAlta:'08/06/2026', sector:'STAFF',   modulo:'Cuentas a Pagar',              lesion:'Traumatismos',  diasAcum:13,  diasCierre:7,   razon:'La Empanadería',        tipo:'In Itinere', gravedad:'Leve'     },
];

const arrastreCerradosJunDetail = {
  key:'arrastre-cerrados-jun', title:'Arrastre — Siniestros Cerrados de Meses Anteriores (Jun 2026)', iconEmoji:'✅', accent:'green', type:'table',
  topChips:[
    { label:'Casos cargados', value:'14 de 14', tone:'green' },
  ],
  columns: arrastreCerradosJunCols,
  rows: arrastreCerradosJunRows,
  totalRow:{ label:'TOTAL CERRADOS — 14 de 14 casos', value:'225 días' },
};

// ══════════════════════════════════════════════════════
window.SECTOR_DATA = {

  // ════════════════════════════════════
  // EMPRESA TOTAL
  // ════════════════════════════════════
  empresa: {
    ene: {
      kpis: [
        { label:'Dotación',   value:'S/D',   delta:{ dir:'neutral', text:'Sin dato Ene 2026' } },
        { label:'Ausentismo', value:'4.26%', delta:{ dir:'neutral', text:'Base 93.981 días · Ene 2026' } },
        { label:'Rotación',   value:'S/D',   delta:{ dir:'neutral', text:'Sin dato consolidado Ene' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',  sub:'Ene–Jun 2026 · resultado mes activo', data: dotEmpresaTend },
        { type:'bar',  title:'Ausentismo',          sub:'% por mes', data: ausEmpresaTend },
        { type:'line', title:'Rotación',            sub:'% por mes', data: rotEmpresaTend },
        { type:'bar',  title:'Rotación por unidad', sub:'% mes activo', data:[{x:'Sabores',y:13.90},{x:'Extremas',y:17.80},{x:'Staff',y:5.20},{x:'Fábrica',y:11.60}] },
      ],
    },
    feb: {
      kpis: [
        { label:'Dotación',   value:'S/D',   delta:{ dir:'neutral', text:'Sin dato Feb 2026' } },
        { label:'Ausentismo', value:'4.33%', delta:{ dir:'down',      text:'+0.07 pp vs. mes ant.' } },
        { label:'Rotación',   value:'S/D',   delta:{ dir:'neutral', text:'Sin dato consolidado Feb' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',  sub:'Ene–Jun 2026 · resultado mes activo', data: dotEmpresaTend },
        { type:'bar',  title:'Ausentismo',          sub:'% por mes', data: ausEmpresaTend },
        { type:'line', title:'Rotación',            sub:'% por mes', data: rotEmpresaTend },
        { type:'bar',  title:'Rotación por unidad', sub:'% mes activo', data:[{x:'Sabores',y:13.05},{x:'Extremas',y:11.48},{x:'Staff',y:2.63},{x:'Fábrica',y:7.82}] },
      ],
    },
    mar: {
      kpis: [
        { label:'Dotación',   value:'4.067', delta:{ dir:'neutral', text:'Fin Mar 2026 · derivado inicio Abr' } },
        { label:'Ausentismo', value:'6.82%', delta:{ dir:'down',      text:'+2.49 pp vs. mes ant.' } },
        { label:'Rotación',   value:'S/D',   delta:{ dir:'neutral', text:'Sin dato consolidado Mar' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',  sub:'Ene–Jun 2026 · resultado mes activo', data: dotEmpresaTend },
        { type:'bar',  title:'Ausentismo',          sub:'% por mes', data: ausEmpresaTend },
        { type:'line', title:'Rotación',            sub:'% por mes', data: rotEmpresaTend },
        { type:'bar',  title:'Rotación por unidad', sub:'% mes activo', data:[{x:'Sabores',y:18.81},{x:'Extremas',y:12.16},{x:'Staff',y:4.54},{x:'Fábrica',y:7.46}] },
      ],
    },
    abr: {
      kpis: [
        { label:'Dotación',   value:'4.101', delta:{ dir:'down', text:'+34 vs. fin de Mar (4.067)' } },
        { label:'Ausentismo', value:'5.99%', delta:{ dir:'up',    text:'−0.83 pp vs. mes ant.' } },
        { label:'Rotación',   value:'11.62%',delta:{ dir:'neutral', text:'Calculado: 412 bajas · 537 altas' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',  sub:'Ene–Jun 2026 · resultado mes activo', data: dotEmpresaTend },
        { type:'bar',  title:'Ausentismo',          sub:'% por mes', data: ausEmpresaTend },
        { type:'line', title:'Rotación',            sub:'% por mes', data: rotEmpresaTend },
        { type:'bar',  title:'Rotación por unidad', sub:'% mes activo', data:[{x:'Sabores',y:14.52},{x:'Extremas',y:13.58},{x:'Staff',y:4.64},{x:'Fábrica',y:6.54}] },
      ],
    },
    may: {
      kpis: [
        { label:'Dotación',   value:'4.235', delta:{ dir:'down',      text:'+134 vs. inicio del mes (4.101)' } },
        { label:'Ausentismo', value:'5.37%', delta:{ dir:'up',    text:'−0.62 pp vs. mes ant.' } },
        { label:'Rotación',   value:'9.96%', delta:{ dir:'up',    text:'−1.66 pp vs. mes ant. · 364 bajas · 466 altas' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',  sub:'Ene–Jun 2026 · resultado mes activo', data: dotEmpresaTend },
        { type:'bar',  title:'Ausentismo',          sub:'% por mes', data: ausEmpresaTend },
        { type:'line', title:'Rotación',            sub:'% por mes', data: rotEmpresaTend },
        { type:'bar',  title:'Rotación por unidad', sub:'% mes activo', data:[{x:'Sabores',y:8.50},{x:'Extremas',y:12.15},{x:'Staff',y:5.66},{x:'Fábrica',y:7.51}] },
      ],
    },
    jun: {
      kpis: [
        { label:'Dotación',   value:'4.443', delta:{ dir:'up',   text:'+208 vs. mes ant. (4.235)' } },
        { label:'Ausentismo', value:'5.57%', delta:{ dir:'down', text:'+0.20 pp vs. mes ant.' } },
        { label:'Rotación',   value:'10.59%',delta:{ dir:'down', text:'+2.04 pp vs. mes ant. · 419 bajas · 621 altas' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',  sub:'Ene–Jun 2026 · resultado mes activo', data: dotEmpresaTend },
        { type:'bar',  title:'Ausentismo',          sub:'% por mes', data: ausEmpresaTend },
        { type:'line', title:'Rotación',            sub:'% por mes', data: rotEmpresaTend },
        { type:'bar',  title:'Rotación por unidad', sub:'% mes activo', data:[{x:'Sabores',y:9.28},{x:'Extremas',y:13.78},{x:'Staff',y:4.04},{x:'Fábrica',y:11.97}] },
      ],
    },
  },

  // ════════════════════════════════════
  // SABORES EXPRESS
  // ════════════════════════════════════
  sabores: {
    may25: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"285" },
        { label:'No presentes — mes activo', value:"17 (6.0%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Mayo 2025', data: [{ x:"Marcelo Biurra", y:82 }, { x:"Gustavo Cabrera", y:64 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:139 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Mayo 2025', data: [{ x:"Marcelo Biurra", y:1 }, { x:"Gustavo Cabrera", y:6 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:10 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    jun25: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"188" },
        { label:'No presentes — mes activo', value:"11 (5.9%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Junio 2025', data: [{ x:"Marcelo Biurra", y:29 }, { x:"Gustavo Cabrera", y:33 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:126 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Junio 2025', data: [{ x:"Marcelo Biurra", y:0 }, { x:"Gustavo Cabrera", y:1 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:10 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    jul25: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"255" },
        { label:'No presentes — mes activo', value:"15 (5.9%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Julio 2025', data: [{ x:"Marcelo Biurra", y:49 }, { x:"Gustavo Cabrera", y:68 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:138 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Julio 2025', data: [{ x:"Marcelo Biurra", y:5 }, { x:"Gustavo Cabrera", y:3 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:7 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    ago25: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"220" },
        { label:'No presentes — mes activo', value:"9 (4.1%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Agosto 2025', data: [{ x:"Marcelo Biurra", y:57 }, { x:"Gustavo Cabrera", y:55 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:108 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Agosto 2025', data: [{ x:"Marcelo Biurra", y:2 }, { x:"Gustavo Cabrera", y:2 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:5 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    sep25: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"267" },
        { label:'No presentes — mes activo', value:"11 (4.1%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Septiembre 2025', data: [{ x:"Marcelo Biurra", y:67 }, { x:"Gustavo Cabrera", y:49 }, { x:"Agustín Sbampato", y:4 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:147 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Septiembre 2025', data: [{ x:"Marcelo Biurra", y:3 }, { x:"Gustavo Cabrera", y:0 }, { x:"Agustín Sbampato", y:0 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:8 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    oct25: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"206" },
        { label:'No presentes — mes activo', value:"17 (8.3%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Octubre 2025', data: [{ x:"Marcelo Biurra", y:43 }, { x:"Gustavo Cabrera", y:69 }, { x:"Agustín Sbampato", y:22 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:72 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Octubre 2025', data: [{ x:"Marcelo Biurra", y:5 }, { x:"Gustavo Cabrera", y:5 }, { x:"Agustín Sbampato", y:2 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:5 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    nov25: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"142" },
        { label:'No presentes — mes activo', value:"9 (6.3%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Noviembre 2025', data: [{ x:"Marcelo Biurra", y:24 }, { x:"Gustavo Cabrera", y:24 }, { x:"Agustín Sbampato", y:30 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:64 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Noviembre 2025', data: [{ x:"Marcelo Biurra", y:3 }, { x:"Gustavo Cabrera", y:1 }, { x:"Agustín Sbampato", y:1 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:4 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    dic25: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"326" },
        { label:'No presentes — mes activo', value:"31 (9.5%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Diciembre 2025', data: [{ x:"Marcelo Biurra", y:46 }, { x:"Gustavo Cabrera", y:56 }, { x:"Agustín Sbampato", y:78 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:146 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Diciembre 2025', data: [{ x:"Marcelo Biurra", y:6 }, { x:"Gustavo Cabrera", y:9 }, { x:"Agustín Sbampato", y:7 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:9 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    ene26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"281" },
        { label:'No presentes — mes activo', value:"15 (5.3%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Enero 2026', data: [{ x:"Marcelo Biurra", y:104 }, { x:"Gustavo Cabrera", y:68 }, { x:"Agustín Sbampato", y:45 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:20 }, { x:"Otros", y:44 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Enero 2026', data: [{ x:"Marcelo Biurra", y:8 }, { x:"Gustavo Cabrera", y:4 }, { x:"Agustín Sbampato", y:1 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:2 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    feb26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"234" },
        { label:'No presentes — mes activo', value:"7 (3.0%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Febrero 2026', data: [{ x:"Marcelo Biurra", y:66 }, { x:"Gustavo Cabrera", y:50 }, { x:"Agustín Sbampato", y:42 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:18 }, { x:"Otros", y:58 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Febrero 2026', data: [{ x:"Marcelo Biurra", y:6 }, { x:"Gustavo Cabrera", y:0 }, { x:"Agustín Sbampato", y:1 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    mar26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"352" },
        { label:'No presentes — mes activo', value:"7 (2.0%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Marzo 2026', data: [{ x:"Marcelo Biurra", y:80 }, { x:"Gustavo Cabrera", y:48 }, { x:"Agustín Sbampato", y:74 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:43 }, { x:"Otros", y:107 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Marzo 2026', data: [{ x:"Marcelo Biurra", y:0 }, { x:"Gustavo Cabrera", y:2 }, { x:"Agustín Sbampato", y:2 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:3 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    abr26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"304" },
        { label:'No presentes — mes activo', value:"6 (2.0%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Abril 2026', data: [{ x:"Marcelo Biurra", y:75 }, { x:"Gustavo Cabrera", y:46 }, { x:"Agustín Sbampato", y:78 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:29 }, { x:"Otros", y:76 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Abril 2026', data: [{ x:"Marcelo Biurra", y:0 }, { x:"Gustavo Cabrera", y:2 }, { x:"Agustín Sbampato", y:3 }, { x:"Ivo Pisaniello", y:0 }, { x:"Lucía Vélez", y:1 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    may26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"296" },
        { label:'No presentes — mes activo', value:"15 (5.1%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Mayo 2026', data: [{ x:"Marcelo Biurra", y:73 }, { x:"Gustavo Cabrera", y:50 }, { x:"Agustín Sbampato", y:59 }, { x:"Ivo Pisaniello", y:69 }, { x:"Lucía Vélez", y:19 }, { x:"Otros", y:26 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Mayo 2026', data: [{ x:"Marcelo Biurra", y:4 }, { x:"Gustavo Cabrera", y:3 }, { x:"Agustín Sbampato", y:3 }, { x:"Ivo Pisaniello", y:5 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    jun26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"240" },
        { label:'No presentes — mes activo', value:"10 (4.2%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Junio 2026', data: [{ x:"Marcelo Biurra", y:38 }, { x:"Gustavo Cabrera", y:36 }, { x:"Agustín Sbampato", y:60 }, { x:"Ivo Pisaniello", y:76 }, { x:"Lucía Vélez", y:30 }, { x:"Otros", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Junio 2026', data: [{ x:"Marcelo Biurra", y:3 }, { x:"Gustavo Cabrera", y:2 }, { x:"Agustín Sbampato", y:1 }, { x:"Ivo Pisaniello", y:3 }, { x:"Lucía Vélez", y:1 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    jul26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"182" },
        { label:'No presentes — mes activo', value:"10 (5.5%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Julio 2026', data: [{ x:"Marcelo Biurra", y:46 }, { x:"Gustavo Cabrera", y:28 }, { x:"Agustín Sbampato", y:25 }, { x:"Ivo Pisaniello", y:75 }, { x:"Lucía Vélez", y:8 }, { x:"Otros", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Julio 2026', data: [{ x:"Marcelo Biurra", y:0 }, { x:"Gustavo Cabrera", y:2 }, { x:"Agustín Sbampato", y:2 }, { x:"Ivo Pisaniello", y:5 }, { x:"Lucía Vélez", y:1 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    ago26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"229" },
        { label:'No presentes — mes activo', value:"5 (2.2%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Agosto 2026', data: [{ x:"Marcelo Biurra", y:54 }, { x:"Gustavo Cabrera", y:48 }, { x:"Agustín Sbampato", y:42 }, { x:"Sebastián Calderón", y:59 }, { x:"Lucía Vélez", y:26 }, { x:"Otros", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Agosto 2026', data: [{ x:"Marcelo Biurra", y:0 }, { x:"Gustavo Cabrera", y:0 }, { x:"Agustín Sbampato", y:2 }, { x:"Sebastián Calderón", y:3 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    sep26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"144" },
        { label:'No presentes — mes activo', value:"2 (1.4%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Septiembre 2026', data: [{ x:"Marcelo Biurra", y:22 }, { x:"Gustavo Cabrera", y:27 }, { x:"Agustín Sbampato", y:29 }, { x:"Sebastián Calderón", y:28 }, { x:"Lucía Vélez", y:38 }, { x:"Otros", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Septiembre 2026', data: [{ x:"Marcelo Biurra", y:0 }, { x:"Gustavo Cabrera", y:0 }, { x:"Agustín Sbampato", y:0 }, { x:"Sebastián Calderón", y:2 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    oct26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"129" },
        { label:'No presentes — mes activo', value:"0 (0.0%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Octubre 2026', data: [{ x:"Marcelo Biurra", y:79 }, { x:"Gustavo Cabrera", y:25 }, { x:"Agustín Sbampato", y:8 }, { x:"Sebastián Calderón", y:17 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Octubre 2026', data: [{ x:"Marcelo Biurra", y:0 }, { x:"Gustavo Cabrera", y:0 }, { x:"Agustín Sbampato", y:0 }, { x:"Sebastián Calderón", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    nov26: {
      kpis: [
        { label:'Altas acumuladas', value:"4.459" },
        { label:'Altas — mes activo', value:"179" },
        { label:'No presentes — mes activo', value:"0 (0.0%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:285 }, { x:"Jun 25", y:188 }, { x:"Jul 25", y:255 }, { x:"Ago 25", y:220 }, { x:"Sep 25", y:267 }, { x:"Oct 25", y:206 }, { x:"Nov 25", y:142 }, { x:"Dic 25", y:326 }, { x:"Ene 26", y:281 }, { x:"Feb 26", y:234 }, { x:"Mar 26", y:352 }, { x:"Abr 26", y:304 }, { x:"May 26", y:296 }, { x:"Jun 26", y:240 }, { x:"Jul 26", y:182 }, { x:"Ago 26", y:229 }, { x:"Sep 26", y:144 }, { x:"Oct 26", y:129 }, { x:"Nov 26", y:179 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Noviembre 2026 (tabla de rotación)', data: [{ x:"Marcelo Biurra", y:26 }, { x:"Gustavo Cabrera", y:43 }, { x:"Agustín Sbampato", y:12 }, { x:"Sebastián Calderón", y:72 }, { x:"Lucía Vélez", y:26 }, { x:"Otros", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo · "Otros" = regionales que ya no est\u00e1n activos', center:"4.459", data: [{ label:"Marcelo Biurra", value:1060 }, { label:"Gustavo Cabrera", value:887 }, { label:"Agustín Sbampato", value:608 }, { label:"Ivo Pisaniello", value:220 }, { label:"Sebastián Calderón", value:176 }, { label:"Lucía Vélez", value:257 }, { label:"Otros", value:1251 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Noviembre 2026 · las altas de la tabla de rotación ya son netas', data: [{ x:"Marcelo Biurra", y:0 }, { x:"Gustavo Cabrera", y:0 }, { x:"Agustín Sbampato", y:0 }, { x:"Sebastián Calderón", y:0 }, { x:"Lucía Vélez", y:0 }, { x:"Otros", y:0 }], matchKind:'no-presentes-gerencia' },
              ],
    },
  },
  extremas: {
    may25: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"48" },
        { label:'No presentes — mes activo', value:"1 (2.1%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Mayo 2025', data: [{ x:"Facundo Aramburo", y:27 }, { x:"Federico Gómez", y:20 }, { x:"Gustavo Gómez", y:1 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Mayo 2025', data: [{ x:"Facundo Aramburo", y:1 }, { x:"Federico Gómez", y:0 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    jun25: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"124" },
        { label:'No presentes — mes activo', value:"9 (7.3%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Junio 2025', data: [{ x:"Facundo Aramburo", y:66 }, { x:"Federico Gómez", y:58 }, { x:"Gustavo Gómez", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Junio 2025', data: [{ x:"Facundo Aramburo", y:5 }, { x:"Federico Gómez", y:4 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    jul25: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"207" },
        { label:'No presentes — mes activo', value:"10 (4.8%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Julio 2025', data: [{ x:"Facundo Aramburo", y:113 }, { x:"Federico Gómez", y:94 }, { x:"Gustavo Gómez", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Julio 2025', data: [{ x:"Facundo Aramburo", y:6 }, { x:"Federico Gómez", y:4 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    ago25: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"232" },
        { label:'No presentes — mes activo', value:"12 (5.2%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Agosto 2025', data: [{ x:"Facundo Aramburo", y:121 }, { x:"Federico Gómez", y:111 }, { x:"Gustavo Gómez", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Agosto 2025', data: [{ x:"Facundo Aramburo", y:4 }, { x:"Federico Gómez", y:8 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    sep25: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"182" },
        { label:'No presentes — mes activo', value:"12 (6.6%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Septiembre 2025', data: [{ x:"Facundo Aramburo", y:94 }, { x:"Federico Gómez", y:88 }, { x:"Gustavo Gómez", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Septiembre 2025', data: [{ x:"Facundo Aramburo", y:7 }, { x:"Federico Gómez", y:5 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    oct25: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"120" },
        { label:'No presentes — mes activo', value:"15 (12.5%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Octubre 2025', data: [{ x:"Facundo Aramburo", y:82 }, { x:"Federico Gómez", y:38 }, { x:"Gustavo Gómez", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Octubre 2025', data: [{ x:"Facundo Aramburo", y:11 }, { x:"Federico Gómez", y:4 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    nov25: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"64" },
        { label:'No presentes — mes activo', value:"5 (7.8%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Noviembre 2025', data: [{ x:"Facundo Aramburo", y:50 }, { x:"Federico Gómez", y:14 }, { x:"Gustavo Gómez", y:0 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Noviembre 2025', data: [{ x:"Facundo Aramburo", y:3 }, { x:"Federico Gómez", y:2 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    dic25: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"388" },
        { label:'No presentes — mes activo', value:"21 (5.4%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Diciembre 2025', data: [{ x:"Facundo Aramburo", y:250 }, { x:"Federico Gómez", y:79 }, { x:"Gustavo Gómez", y:59 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Diciembre 2025', data: [{ x:"Facundo Aramburo", y:16 }, { x:"Federico Gómez", y:1 }, { x:"Gustavo Gómez", y:4 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    ene26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"220" },
        { label:'No presentes — mes activo', value:"17 (7.7%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Enero 2026', data: [{ x:"Facundo Aramburo", y:93 }, { x:"Federico Gómez", y:82 }, { x:"Gustavo Gómez", y:45 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Enero 2026', data: [{ x:"Facundo Aramburo", y:8 }, { x:"Federico Gómez", y:5 }, { x:"Gustavo Gómez", y:4 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    feb26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"160" },
        { label:'No presentes — mes activo', value:"14 (8.8%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Febrero 2026', data: [{ x:"Facundo Aramburo", y:90 }, { x:"Federico Gómez", y:46 }, { x:"Gustavo Gómez", y:24 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Febrero 2026', data: [{ x:"Facundo Aramburo", y:2 }, { x:"Federico Gómez", y:10 }, { x:"Gustavo Gómez", y:2 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    mar26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"289" },
        { label:'No presentes — mes activo', value:"11 (3.8%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Marzo 2026', data: [{ x:"Facundo Aramburo", y:106 }, { x:"Federico Gómez", y:99 }, { x:"Gustavo Gómez", y:84 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Marzo 2026', data: [{ x:"Facundo Aramburo", y:4 }, { x:"Federico Gómez", y:4 }, { x:"Gustavo Gómez", y:3 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    abr26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"183" },
        { label:'No presentes — mes activo', value:"5 (2.7%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Abril 2026', data: [{ x:"Facundo Aramburo", y:77 }, { x:"Federico Gómez", y:64 }, { x:"Gustavo Gómez", y:42 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Abril 2026', data: [{ x:"Facundo Aramburo", y:2 }, { x:"Federico Gómez", y:0 }, { x:"Gustavo Gómez", y:3 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    may26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"220" },
        { label:'No presentes — mes activo', value:"13 (5.9%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Mayo 2026', data: [{ x:"Facundo Aramburo", y:109 }, { x:"Federico Gómez", y:74 }, { x:"Gustavo Gómez", y:37 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Mayo 2026', data: [{ x:"Facundo Aramburo", y:6 }, { x:"Federico Gómez", y:6 }, { x:"Gustavo Gómez", y:1 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    jun26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"216" },
        { label:'No presentes — mes activo', value:"7 (3.2%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Junio 2026', data: [{ x:"Facundo Aramburo", y:63 }, { x:"Federico Gómez", y:93 }, { x:"Gustavo Gómez", y:60 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Junio 2026', data: [{ x:"Facundo Aramburo", y:3 }, { x:"Federico Gómez", y:3 }, { x:"Gustavo Gómez", y:1 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    jul26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"223" },
        { label:'No presentes — mes activo', value:"5 (2.2%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Julio 2026', data: [{ x:"Facundo Aramburo", y:54 }, { x:"Federico Gómez", y:66 }, { x:"Gustavo Gómez", y:103 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Julio 2026', data: [{ x:"Facundo Aramburo", y:1 }, { x:"Federico Gómez", y:1 }, { x:"Gustavo Gómez", y:3 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    ago26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"228" },
        { label:'No presentes — mes activo', value:"6 (2.6%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Agosto 2026', data: [{ x:"Facundo Aramburo", y:103 }, { x:"Federico Gómez", y:70 }, { x:"Gustavo Gómez", y:55 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Agosto 2026', data: [{ x:"Facundo Aramburo", y:5 }, { x:"Federico Gómez", y:1 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    sep26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"149" },
        { label:'No presentes — mes activo', value:"6 (4.0%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Septiembre 2026', data: [{ x:"Facundo Aramburo", y:34 }, { x:"Federico Gómez", y:59 }, { x:"Gustavo Gómez", y:56 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Septiembre 2026', data: [{ x:"Facundo Aramburo", y:3 }, { x:"Federico Gómez", y:2 }, { x:"Gustavo Gómez", y:1 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    oct26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"170" },
        { label:'No presentes — mes activo', value:"27 (15.9%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Octubre 2026', data: [{ x:"Facundo Aramburo", y:43 }, { x:"Federico Gómez", y:56 }, { x:"Gustavo Gómez", y:71 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Cantidad de no presentes · Octubre 2026', data: [{ x:"Facundo Aramburo", y:7 }, { x:"Federico Gómez", y:7 }, { x:"Gustavo Gómez", y:13 }], matchKind:'no-presentes-gerencia' },
      ],
    },
    nov26: {
      kpis: [
        { label:'Altas acumuladas', value:"3.560" },
        { label:'Altas — mes activo', value:"137" },
        { label:'No presentes — mes activo', value:"0 (0.0%)" },
      ],
      charts: [
        { type:'line', title:'Altas por mes', sub:'May 2025 – Nov 2026 · total del período', data: [{ x:"May 25", y:48 }, { x:"Jun 25", y:124 }, { x:"Jul 25", y:207 }, { x:"Ago 25", y:232 }, { x:"Sep 25", y:182 }, { x:"Oct 25", y:120 }, { x:"Nov 25", y:64 }, { x:"Dic 25", y:388 }, { x:"Ene 26", y:220 }, { x:"Feb 26", y:160 }, { x:"Mar 26", y:289 }, { x:"Abr 26", y:183 }, { x:"May 26", y:220 }, { x:"Jun 26", y:216 }, { x:"Jul 26", y:223 }, { x:"Ago 26", y:228 }, { x:"Sep 26", y:149 }, { x:"Oct 26", y:170 }, { x:"Nov 26", y:137 }], wide:true, full:true },
        { type:'bar',  title:'Altas por gerencia — mes activo', sub:'Cantidad de altas · Noviembre 2026 (tabla de rotación)', data: [{ x:"Facundo Aramburo", y:40 }, { x:"Federico Gómez", y:33 }, { x:"Gustavo Gómez", y:64 }], matchKind:'gerencia-mes' },
        { type:'donut', title:'Distribución de altas por gerencia', sub:'Acumulado del período completo', center:"3.560", data: [{ label:"Facundo Aramburo", value:1615 }, { label:"Federico Gómez", value:1244 }, { label:"Gustavo Gómez", value:701 }], matchKind:'gerencia-total' },
        { type:'hbar', title:'Top 5 zonales con más altas', sub:'', data: [], matchKind:'top5-zonales' },
        { type:'bar', title:'No presentes por gerencia — mes activo', sub:'Noviembre 2026 · las altas de la tabla de rotación ya son netas', data: [{ x:"Facundo Aramburo", y:0 }, { x:"Federico Gómez", y:0 }, { x:"Gustavo Gómez", y:0 }], matchKind:'no-presentes-gerencia' },
              ],
    },
  },
  staff: {
    ene: {
      kpis: [
        { label:'Dotación',   value:'S/D',   delta:{ dir:'neutral', text:'Sin dato Ene 2026' } },
        { label:'Ausentismo', value:'S/D',   delta:{ dir:'neutral', text:'Sin registro Ene 2026' } },
        { label:'Rotación',   value:'5.20%', delta:{ dir:'neutral', text:'Ene 2026' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotStaffTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausStaffTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotStaffTend },
        sdGerenciaStaff,
      ],
    },
    feb: {
      kpis: [
        { label:'Dotación',   value:'S/D',   delta:{ dir:'neutral', text:'Sin dato Feb 2026' } },
        { label:'Ausentismo', value:'6.56%', delta:{ dir:'neutral', text:'Feb 2026' } },
        { label:'Rotación',   value:'2.63%', delta:{ dir:'up',    text:'−2.57 pp vs. mes ant.' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotStaffTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausStaffTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotStaffTend },
        sdGerenciaStaff,
      ],
    },
    mar: {
      kpis: [
        { label:'Dotación',   value:'364', delta:{ dir:'neutral', text:'Fin Mar 2026 · derivado inicio Abr' } },
        { label:'Ausentismo', value:'5.74%', delta:{ dir:'up',    text:'−0.82 pp vs. mes ant.' } },
        { label:'Rotación',   value:'4.54%', delta:{ dir:'down',      text:'+1.91 pp vs. mes ant.' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotStaffTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausStaffTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotStaffTend },
        sdGerenciaStaff,
      ],
    },
    abr: {
      kpis: [
        { label:'Dotación',   value:'368', delta:{ dir:'down', text:'+4 vs. fin de Mar (364)' } },
        { label:'Ausentismo', value:'9.28%', delta:{ dir:'down',      text:'+3.54 pp vs. mes ant.' } },
        { label:'Rotación',   value:'4.64%', delta:{ dir:'down',      text:'+0.10 pp vs. mes ant.' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotStaffTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausStaffTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotStaffTend },
        sdGerenciaStaff,
      ],
    },
    may: {
      kpis: [
        { label:'Dotación',   value:'374',   delta:{ dir:'down',      text:'+6 vs. inicio del mes (368)' } },
        { label:'Ausentismo', value:'5.28%', delta:{ dir:'up',    text:'−4.00 pp vs. mes ant.' } },
        { label:'Rotación',   value:'5.66%', delta:{ dir:'down',      text:'+1.02 pp vs. mes ant.' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotStaffTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausStaffTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotStaffTend },
        sdGerenciaStaff,
      ],
    },
    jun: {
      kpis: [
        { label:'Dotación',   value:'393',   delta:{ dir:'down', text:'+19 vs. mes ant. (374)' } },
        { label:'Ausentismo', value:'4.88%', delta:{ dir:'up',   text:'−0.40 pp vs. mes ant.' } },
        { label:'Rotación',   value:'4.04%', delta:{ dir:'up',   text:'−1.62 pp vs. mes ant. · 13 bajas · 18 altas' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotStaffTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausStaffTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotStaffTend },
        {
          type:'bar',
          title:'Rotación por área / gerencia — Jun 2026',
          sub:'% · áreas con movimiento',
          data:[
            { x:'Capacitación',      y:19.44 },
            { x:'Mantenimiento',     y:14.71 },
            { x:'Expansión',         y:12.50 },
            { x:'Auditoría Op.',     y: 7.50 },
            { x:'C. Monitoreo',      y: 7.14 },
            { x:'Compras',           y: 6.52 },
            { x:'RRHH',              y: 6.52 },
            { x:'Marketing',         y: 5.56 },
            { x:'Tesorería',         y: 4.76 },
            { x:'Administración',    y: 3.85 },
            { x:'Control Gestión',   y: 2.94 },
          ],
        },
      ],
    },
  },

  // ════════════════════════════════════
  // FÁBRICA
  // ════════════════════════════════════
  fabrica: {
    ene: {
      kpis: [
        { label:'Dotación',   value:'S/D',    delta:{ dir:'neutral', text:'Sin dato Ene 2026' } },
        { label:'Ausentismo', value:'8.60%',  delta:{ dir:'neutral', text:'Base 21.087 días · Ene 2026' } },
        { label:'Rotación',   value:'11.60%', delta:{ dir:'neutral', text:'Ene 2026' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotFabricaTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausFabricaTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotFabricaTend },
        sdGerencia,
      ],
    },
    feb: {
      kpis: [
        { label:'Dotación',   value:'S/D',   delta:{ dir:'neutral', text:'Sin dato Feb 2026' } },
        { label:'Ausentismo', value:'6.67%', delta:{ dir:'up',    text:'−1.93 pp vs. mes ant.' } },
        { label:'Rotación',   value:'7.82%', delta:{ dir:'up',    text:'−3.78 pp vs. mes ant.' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotFabricaTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausFabricaTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotFabricaTend },
        sdGerencia,
      ],
    },
    mar: {
      kpis: [
        { label:'Dotación',   value:'928', delta:{ dir:'neutral', text:'Fin Mar 2026 · derivado inicio Abr' } },
        { label:'Ausentismo', value:'9.21%', delta:{ dir:'down',      text:'+2.54 pp vs. mes ant.' } },
        { label:'Rotación',   value:'7.46%', delta:{ dir:'up',    text:'−0.36 pp vs. mes ant.' } },
        { label:'Ahorro gestión bajas', value:'$78.9M', delta:{ dir:'neutral', text:'Primer mes con dato · 12 casos' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotFabricaTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausFabricaTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotFabricaTend },
        sdGerencia,
      ],
      details: [
        bajasVolDetail('bajas-vol-mar', 'Marzo 2026', bajasVolMarRows, '$17.769.277,12', '$96.718.321', '$78.949.043,88', 12, '$78.949.043,88'),
      ],
    },
    abr: {
      kpis: [
        { label:'Dotación',   value:'877', delta:{ dir:'up', text:'−51 vs. fin de Mar (928)' } },
        { label:'Ausentismo', value:'11.43%', delta:{ dir:'down',      text:'+2.22 pp vs. mes ant.' } },
        { label:'Rotación',   value:'6.54%',  delta:{ dir:'up',    text:'−0.92 pp vs. mes ant.' } },
        { label:'Ahorro gestión bajas', value:'$24.3M', delta:{ dir:'down', text:'−$54.6M vs. mes ant. ($78.9M)' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotFabricaTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausFabricaTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotFabricaTend },
        sdGerencia,
      ],
      details: [
        bajasVolDetail('bajas-vol-abr', 'Abril 2026', bajasVolAbrRows, '$7.786.746,47', '$32.119.500', '$24.332.753,53', 8, '$103.281.797,41'),
      ],
    },
    may: {
      kpis: [
        { label:'Dotación',   value:'895',   delta:{ dir:'down',      text:'+18 vs. inicio del mes (877)' } },
        { label:'Ausentismo', value:'9.61%', delta:{ dir:'up',    text:'−1.82 pp vs. mes ant.' } },
        { label:'Rotación',   value:'7.51%', delta:{ dir:'down',      text:'+0.97 pp vs. mes ant.' } },
        { label:'Ahorro gestión bajas', value:'$26.5M', delta:{ dir:'up', text:'+$2.2M vs. mes ant. ($24.3M)' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotFabricaTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausFabricaTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotFabricaTend },
        {
          type:'donut',
          title:'Distribución de bajas por sector — May 2026',
          sub:'Personas × cese · Fábrica total: 55 bajas',
          center:'55',
          data: rotFabricaBajasPorSector,
        },
        {
          type:'bar',
          title:'Rotación por sector / línea — May 2026',
          sub:'% · desglose por línea productiva',
          data: rotFabricaPorSector,
        },
      ],
      details: [
        bajasVolDetail('bajas-vol-may', 'Mayo 2026', bajasVolMayRows, '$4.078.629,35', '$30.599.200', '$26.520.570,65', 5, '$129.802.368,06'),
      ],
    },
    jun: {
      kpis: [
        { label:'Dotación',   value:'960',   delta:{ dir:'down',   text:'+65 vs. mes ant. (895)' } },
        { label:'Ausentismo', value:'10.94%',delta:{ dir:'down',   text:'+1.33 pp vs. mes ant.' } },
        { label:'Rotación',   value:'11.97%',delta:{ dir:'down',   text:'+4.46 pp vs. mes ant. · 74 bajas · 147 altas' } },
        { label:'Ahorro gestión bajas', value:'$33.2M', delta:{ dir:'up', text:'+$6.7M vs. mes ant. ($26.5M)' } },
      ],
      charts: [
        { type:'line', title:'Evolución Dotación',    sub:'Ene–Jun 2026 · resultado mes activo', data: dotFabricaTend },
        { type:'bar',  title:'Ausentismo',            sub:'% por mes', data: ausFabricaTend },
        { type:'line', title:'Rotación',              sub:'% por mes', data: rotFabricaTend },
        {
          type:'bar',
          title:'Rotación por sector / línea — Jun 2026',
          sub:'% · desglose por línea productiva (corregido contra INDICADOR_JUNIO_global.xlsx)',
          data:[
            { x:'Congelados',   y:36.28 },
            { x:'Extremas',     y:20.00 },
            { x:'Procesadora',  y:18.75 },
            { x:'Tapas 2',      y:17.07 },
            { x:'Adm.',         y:16.13 },
            { x:'Mantto.',      y:13.58 },
            { x:'S. Martín',    y:11.21 },
            { x:'Tapas 1',      y:11.11 },
            { x:'Logística',    y: 9.61 },
            { x:'Calidad',      y: 9.43 },
            { x:'S. Miguel',    y: 8.50 },
            { x:'J Y Q',        y: 6.95 },
            { x:'Panificad.',   y: 9.27 },
          ],
        },
      ],
      details: [
        bajasVolDetail('bajas-vol-jun', 'Junio 2026', bajasVolJunRows, '$10.180.044,36', '$43.402.400', '$33.222.355,64', 7, '$163.024.723,70'),
      ],
    },
  },

  // ════════════════════════════════════
  // JUDICIALES
  // ════════════════════════════════════
  judiciales: {
    ene: {
      kpis: [
        { label:'Total acuerdos — mes activo', value:'$95.2M',  delta:{ dir:'neutral', text:'17 acuerdos · Ene 2026 · solo actor' } },
        { label:'Total acuerdos — año ant.',   value:'S/D',     delta:{ dir:'neutral', text:'Sin dato Ene 2025' } },
        { label:'Total pago — mes activo',     value:'$39.5M',  delta:{ dir:'neutral', text:'Cuotas con vto. Ene 2026' } },
        { label:'Cuotas pendientes',           value:'$55.7M',  delta:{ dir:'neutral', text:'Vto. Feb 2026 en adelante · acuerdos de Ene' } },
      ],
      charts: [
        { type:'bar', title:'Evolución acuerdos', sub:'Millones $ · total por mes (actor)', data:[{x:'Ene',y:95.2},{x:'Feb',y:18.5},{x:'Mar',y:55.9},{x:'Abr',y:85.7},{x:'May',y:140.8}] },
        { type:'bar', title:'Evolución pagos mensuales', sub:'Millones $ · cuotas vencidas por mes', data:[{x:'Ene',y:39.5},{x:'Feb',y:46.2},{x:'Mar',y:67.3},{x:'Abr',y:84.4},{x:'May',y:145.4}] },
      ],
    },
    feb: {
      kpis: [
        { label:'Total acuerdos — mes activo', value:'$18.5M',  delta:{ dir:'down',    text:'4 acuerdos · Feb 2026 · solo actor' } },
        { label:'Total acuerdos — año ant.',   value:'S/D',     delta:{ dir:'neutral', text:'Sin dato Feb 2025' } },
        { label:'Total pago — mes activo',     value:'$46.2M',  delta:{ dir:'up',      text:'+$6.7M vs. mes ant.' } },
        { label:'Cuotas pendientes',           value:'$8.0M',   delta:{ dir:'down',    text:'Vto. Mar 2026 en adelante · acuerdos de Feb' } },
      ],
      charts: [
        { type:'bar', title:'Evolución acuerdos', sub:'Millones $ · total por mes (actor)', data:[{x:'Ene',y:95.2},{x:'Feb',y:18.5},{x:'Mar',y:55.9},{x:'Abr',y:85.7},{x:'May',y:140.8}] },
        { type:'bar', title:'Evolución pagos mensuales', sub:'Millones $ · cuotas vencidas por mes', data:[{x:'Ene',y:39.5},{x:'Feb',y:46.2},{x:'Mar',y:67.3},{x:'Abr',y:84.4},{x:'May',y:145.4}] },
      ],
    },
    mar: {
      kpis: [
        { label:'Total acuerdos — mes activo', value:'$55.9M',  delta:{ dir:'up',      text:'21 acuerdos · Mar 2026 · solo actor' } },
        { label:'Total acuerdos — año ant.',   value:'S/D',     delta:{ dir:'neutral', text:'Sin dato Mar 2025' } },
        { label:'Total pago — mes activo',     value:'$67.3M',  delta:{ dir:'up',      text:'+$21.1M vs. mes ant.' } },
        { label:'Cuotas pendientes',           value:'$12.9M',  delta:{ dir:'neutral', text:'Vto. Abr 2026 en adelante · acuerdos de Mar' } },
      ],
      charts: [
        { type:'bar', title:'Evolución acuerdos', sub:'Millones $ · total por mes (actor)', data:[{x:'Ene',y:95.2},{x:'Feb',y:18.5},{x:'Mar',y:55.9},{x:'Abr',y:85.7},{x:'May',y:140.8}] },
        { type:'bar', title:'Evolución pagos mensuales', sub:'Millones $ · cuotas vencidas por mes', data:[{x:'Ene',y:39.5},{x:'Feb',y:46.2},{x:'Mar',y:67.3},{x:'Abr',y:84.4},{x:'May',y:145.4}] },
      ],
    },
    abr: {
      kpis: [
        { label:'Total acuerdos — mes activo', value:'$85.7M',  delta:{ dir:'up',      text:'30 acuerdos · Abr 2026 · solo actor' } },
        { label:'Total acuerdos — año ant.',   value:'S/D',     delta:{ dir:'neutral', text:'Sin informe Abr 2025' } },
        { label:'Total pago — mes activo',     value:'$84.4M',  delta:{ dir:'up',      text:'+$17.1M vs. mes ant.' } },
        { label:'Cuotas pendientes',           value:'$34.1M',  delta:{ dir:'up',      text:'Vto. May 2026 en adelante · acuerdos de Abr' } },
      ],
      charts: [
        { type:'hbar', title:'Monto por razón social — mes activo', sub:'Millones $ · solo actor', data:[
          {x:'PISANIELLO IVO',                    y:15.20},
          {x:'LA EMPANADERIA S.A',                y:14.50},
          {x:'CASUT FRIJON MATIAS EZEQUIEL',      y:11.60},
          {x:'SAYAGO MARCIO HUMBERTO NICOLAS',    y:8.00},
          {x:'CASTRO CINTIA NOEMI',               y:6.00},
          {x:'BOLLOS Y RELLENOS S.A',             y:5.00},
          {x:'SORIA FRANCISCO ADRIAN',            y:5.00},
          {x:'RIOS BRUNO',                        y:4.00},
          {x:'RUANO ROJAS GREISSI',               y:3.80},
          {x:'COMACHI VALERIA SABRINA',           y:3.00},
          {x:'GONZALEZ MIGUEL ANGEL',             y:1.16},
        ]},
        { type:'donut', title:'Distribución por tipo (monto)', sub:'% del total · Abr 2026', center:'$85.7M', data:[
          {label:'Sabores',  value:56.9},
          {label:'Fábrica',  value:22.8},
          {label:'Extremas', value:10.5},
          {label:'Staff',    value:9.8},
        ]},
      ],
      details: [{
        key:'detalle-abr', title:'Detalle acuerdos — Abr 2026', iconEmoji:'⚖️', accent:'purple', type:'table',
        topChips:[{label:'Sabores',value:'56.9%',tone:'green'},{label:'Fábrica',value:'22.8%',tone:'blue'},{label:'Extremas',value:'10.5%',tone:'purple'}],
        columns:[{key:'razon',label:'RAZÓN SOCIAL'},{key:'unidad',label:'LOCAL / FÁBRICA'},{key:'tipo',label:'TIPO',badge:true},{key:'actor',label:'ACTOR',align:'right'},{key:'total',label:'TOTAL',align:'right',strong:true}],
        rows:[
          {razon:'BOLLOS Y RELLENOS S.A',          unidad:'MANTENIMIENTO FABRICA',    tipo:'Fábrica',  actor:'$5.000.000',  total:'$5.000.000'},
          {razon:'CASTRO CINTIA NOEMI',            unidad:'SABORES ENTRE RIOS',       tipo:'Sabores',  actor:'$4.000.000',  total:'$4.000.000'},
          {razon:'CASTRO CINTIA NOEMI',            unidad:'EXTREMAS SAN FERNANDO',    tipo:'Extremas', actor:'$2.000.000',  total:'$2.000.000'},
          {razon:'CASUT FRIJON MATIAS EZEQUIEL',   unidad:'SABORES LANUS',            tipo:'Sabores',  actor:'$3.600.000',  total:'$3.600.000'},
          {razon:'CASUT FRIJON MATIAS EZEQUIEL',   unidad:'HURLINGHAM SABORES II',    tipo:'Sabores',  actor:'$8.000.000',  total:'$8.000.000'},
          {razon:'CASUT FRIJON MATIAS EZEQUIEL',   unidad:'EXTREMAS LUJAN',           tipo:'Extremas', actor:'$2.018.000',  total:'$2.018.000'},
          {razon:'COMACHI VALERIA SABRINA',        unidad:'SABORES BALLESTER II',     tipo:'Sabores',  actor:'$3.000.000',  total:'$3.000.000'},
          {razon:'GONZALEZ MIGUEL ANGEL',          unidad:'SABORES MDQ I',            tipo:'Sabores',  actor:'$1.157.360',  total:'$1.157.360'},
          {razon:'LA EMPANADERIA S.A',             unidad:'FABRICA SAN MARTIN',       tipo:'Fábrica',  actor:'$2.200.000',  total:'$2.200.000'},
          {razon:'LA EMPANADERIA S.A',             unidad:'FABRICA SAN MARTIN',       tipo:'Fábrica',  actor:'$3.400.000',  total:'$3.400.000'},
          {razon:'LA EMPANADERIA S.A',             unidad:'LOGISTICA FABRICA',        tipo:'Fábrica',  actor:'$3.500.000',  total:'$3.500.000'},
          {razon:'LA EMPANADERIA S.A',             unidad:'FABRICA SAN MARTIN',       tipo:'Fábrica',  actor:'$8.800.000',  total:'$8.800.000'},
          {razon:'PISANIELLO IVO',                 unidad:'EXTREMAS SAN ISIDRO',      tipo:'Extremas', actor:'$2.000.000',  total:'$2.000.000'},
          {razon:'PISANIELLO IVO',                 unidad:'MANTENIMIENTO LOCALES',    tipo:'Sabores',  actor:'$12.000.000', total:'$12.000.000'},
          {razon:'PISANIELLO IVO',                 unidad:'SABORES PACHECO',          tipo:'Sabores',  actor:'$2.300.000',  total:'$2.300.000'},
          {razon:'PISANIELLO IVO',                 unidad:'EXTREMAS SAN ISIDRO',      tipo:'Extremas', actor:'$1.200.000',  total:'$1.200.000'},
          {razon:'RIOS BRUNO',                     unidad:'SABORES HURLINGHAM II',    tipo:'Sabores',  actor:'$4.000.000',  total:'$4.000.000'},
          {razon:'RUANO ROJAS GREISSI',            unidad:'EXTREMAS SAN FERNANDO',    tipo:'Extremas', actor:'$1.800.000',  total:'$1.800.000'},
          {razon:'RUANO ROJAS GREISSI',            unidad:'EXTREMAS POMPEYA',         tipo:'Extremas', actor:'$2.000.000',  total:'$2.000.000'},
          {razon:'SAYAGO MARCIO HUMBERTO NICOLAS', unidad:'SABORES PALOMAR',          tipo:'Sabores',  actor:'$4.000.000',  total:'$4.000.000'},
          {razon:'SAYAGO MARCIO HUMBERTO NICOLAS', unidad:'SABORES SAN FERNANDO',     tipo:'Sabores',  actor:'$2.000.000',  total:'$2.000.000'},
          {razon:'SORIA FRANCISCO ADRIAN',         unidad:'SABORES BOULOGNE',         tipo:'Sabores',  actor:'$5.000.000',  total:'$5.000.000'},
        ],
        totalRow:{ label:'TOTAL ABR 2026 (solo actor)', value:'$85.657.360' },
      }],
    },
    may: {
      kpis: [
        { label:'Total acuerdos cerrados en mayo', value:'$185.950.281', delta:{ dir:'neutral', text:'38 acuerdos celebrados' } },
        { label:'Total pagado en mayo',            value:'$145.420.194', delta:{ dir:'neutral', text:'Acuerdos anteriores + acuerdos mayo' } },
        { label:'Total a pagar (Jun–Ago)',         value:'$80.613.421',  delta:{ dir:'neutral', text:'Cuotas pendientes de acuerdos cerrados' } },
      ],
      charts: [],
      details: [
        {
          key:'cierre-may', title:'Cierre de acuerdos — Mayo 2026', iconEmoji:'⚖️', accent:'purple', type:'table',
          columns:[
            {key:'concepto',label:'CONCEPTO'},
            {key:'detalle',label:'DETALLE'},
            {key:'monto',label:'MONTO',align:'right',strong:true},
            {key:'spm',label:'SE PAGA EN MAYO',align:'right'},
          ],
          rows:[
            {concepto:'Fábricas',                     detalle:'18% de 38', monto:'$46.514.631',  spm:'$28.414.631'},
            {concepto:'Locales / Sabores / Extremas', detalle:'82% de 38', monto:'$139.435.650', spm:'$89.188.896'},
          ],
          totalRow:{ label:'Total acuerdos cerrados en mayo — 38 acuerdos celebrados', value:'$185.950.281' },
        },
        {
          key:'pagos-may', title:'Pagos emitidos en mayo 2026', iconEmoji:'💰', accent:'green', type:'table',
          columns:[{key:'concepto',label:'CONCEPTO'},{key:'detalle',label:'DETALLE'},{key:'monto',label:'MONTO',align:'right',strong:true}],
          rows:[
            {concepto:'Acuerdos de meses anteriores', detalle:'Cuotas correspondientes a acuerdos previos a mayo', monto:'$27.816.667'},
            {concepto:'Acuerdos celebrados en mayo',  detalle:'Cuotas abonadas de acuerdos firmados en mayo',      monto:'$117.603.527'},
          ],
          totalRow:{ label:'TOTAL PAGADO EN MAYO', value:'$145.420.194' },
        },
        {
          key:'pagos-pendientes-may', title:'Pagos a emitir — acuerdos cerrados en mayo y anteriores', iconEmoji:'📅', accent:'amber', type:'table',
          columns:[
            {key:'mes',label:'CONCEPTO'},
            {key:'detalle',label:'DETALLE'},
            {key:'fabrica',label:'FÁBRICA',align:'right'},
            {key:'locales',label:'LOCALES',align:'right'},
            {key:'monto',label:'MONTO',align:'right',strong:true},
          ],
          rows:[
            {mes:'Junio 2026',  detalle:'Cuotas de acuerdos cerrados en mayo y anteriores', fabrica:'$13.700.000', locales:'$43.663.421', monto:'$57.363.421'},
            {mes:'Julio 2026',  detalle:'Cuotas de acuerdos cerrados en mayo y anteriores', fabrica:'$4.500.000',  locales:'$8.625.000',  monto:'$13.125.000'},
            {mes:'Agosto 2026', detalle:'Cuotas de acuerdos cerrados en mayo',              fabrica:'$4.500.000',  locales:'$5.625.000',  monto:'$10.125.000'},
          ],
          totalRow:{ label:'TOTAL A PAGAR (Jun–Ago)', value:'$80.613.421' },
        },
      ],
    },
    jun: {
      kpis: [
        { label:'Total acuerdos cerrados en junio', value:'$143.060.233', delta:{ dir:'neutral', text:'22 acuerdos celebrados' } },
        { label:'Total pagado en junio',            value:'$142.939.709', delta:{ dir:'neutral', text:'Acuerdos anteriores + acuerdos junio' } },
        { label:'Total a pagar (Jul–Oct)',          value:'$75.900.000',  delta:{ dir:'neutral', text:'Cuotas pendientes de acuerdos cerrados' } },
        { label:'Efectividad de acuerdos',          value:'42%',          delta:{ dir:'up', text:'Ahorro $195.021.274 vs. reclamado $338.081.507' } },
      ],
      charts: [],
      details: [
        {
          key:'cierre-jun', title:'Cierre de acuerdos — Junio 2026', iconEmoji:'⚖️', accent:'purple', type:'table',
          columns:[
            {key:'concepto',label:'CONCEPTO'},
            {key:'detalle',label:'DETALLE'},
            {key:'monto',label:'MONTO',align:'right',strong:true},
            {key:'spm',label:'SE PAGA EN JUNIO',align:'right'},
          ],
          rows:[
            {concepto:'Fábricas',                     detalle:'18% de 22', monto:'$28.018.750',  spm:'$11.530.100'},
            {concepto:'Locales / Sabores / Extremas', detalle:'82% de 22', monto:'$115.041.483', spm:'74.046.188'},
          ],
          totalRow:{ label:'Total acuerdos cerrados en junio — 22 acuerdos celebrados', value:'$143.060.233' },
        },
        {
          key:'pagos-jun', title:'Pagos emitidos en junio 2026', iconEmoji:'💰', accent:'green', type:'table',
          columns:[{key:'concepto',label:'CONCEPTO'},{key:'detalle',label:'DETALLE'},{key:'monto',label:'MONTO',align:'right',strong:true}],
          rows:[
            {concepto:'Acuerdos de meses anteriores', detalle:'Cuotas correspondientes a acuerdos previos a junio', monto:'$57.363.421'},
            {concepto:'Acuerdos celebrados en junio',  detalle:'Cuotas abonadas de acuerdos firmados en junio',     monto:'$85.576.288'},
          ],
          totalRow:{ label:'TOTAL PAGADO EN JUNIO', value:'$142.939.709' },
        },
        {
          key:'pagos-pendientes-jun', title:'Pagos a emitir — acuerdos cerrados en junio y anteriores', iconEmoji:'📅', accent:'amber', type:'table',
          columns:[
            {key:'mes',label:'CONCEPTO'},
            {key:'detalle',label:'DETALLE'},
            {key:'fabrica',label:'FÁBRICA',align:'right'},
            {key:'locales',label:'LOCALES',align:'right'},
            {key:'monto',label:'MONTO',align:'right',strong:true},
          ],
          rows:[
            {mes:'Julio 2026',      detalle:'Cuotas de acuerdos cerrados en junio y anteriores', fabrica:'$10.850.000', locales:'$22.375.000', monto:'$33.225.000'},
            {mes:'Agosto 2026',     detalle:'Cuotas de acuerdos cerrados en junio y anteriores', fabrica:'$9.500.000',  locales:'$16.625.000', monto:'$26.125.000'},
            {mes:'Septiembre 2026', detalle:'Cuotas de acuerdos cerrados en junio y anteriores', fabrica:'$4.550.000',  locales:'$6.000.000',  monto:'$10.550.000'},
            {mes:'Octubre 2026',    detalle:'Cuotas de acuerdos cerrados en junio y anteriores', fabrica:'$0',          locales:'$6.000.000',  monto:'$6.000.000'},
          ],
          totalRow:{ label:'TOTAL A PAGAR (Jul–Oct)', value:'$75.900.000' },
        },
        {
          key:'efectividad-jun', title:'Efectividad de Acuerdos — Junio 2026', iconEmoji:'🎯', accent:'green', type:'table',
          topChips:[
            {label:'Cierre de acuerdos', value:'$143.060.233', tone:'purple'},
            {label:'Montos reclamados',  value:'$338.081.507', tone:'red'},
            {label:'Ahorro',             value:'$195.021.274', tone:'green'},
            {label:'Efectividad',        value:'42%',          tone:'amber'},
          ],
          columns:[
            {key:'concepto',label:'CONCEPTO'},
            {key:'monto',label:'MONTO',align:'right',strong:true},
          ],
          rows:[
            {concepto:'Cierre de acuerdos', monto:'$143.060.233'},
            {concepto:'Montos reclamados',  monto:'$338.081.507'},
            {concepto:'Ahorro',             monto:'$195.021.274'},
          ],
          totalRow:{ label:'EFECTIVIDAD DE ACUERDOS — JUN 2026', value:'42%' },
        },
      ],
    },
  },

  // ════════════════════════════════════
  // INSPECCIONES
  // ════════════════════════════════════
  inspecciones: {
    ene: {
      kpis: [
        { label:'Inspecciones MT',           value:'S/D', delta:{ dir:'neutral', text:'Sin informe Ene 2026' } },
        { label:'Documentación entregada MT', value:'S/D', delta:{ dir:'neutral', text:'Sin informe Ene 2026' } },
        { label:'Audiencias',                 value:'S/D', delta:{ dir:'neutral', text:'Sin informe Ene 2026' } },
      ],
      charts: [
        { type:'bar',  title:'Inspecciones por unidad', sub:'Mes activo — sin dato', data:[{x:'S/D',y:null}] },
        { type:'donut',title:'Composición de actividad', sub:'Inspecciones + audiencias — sin dato', data:[{label:'S/D',value:100}] },
      ],
    },
    feb: {
      kpis: [
        { label:'Inspecciones MT',           value:'S/D', delta:{ dir:'neutral', text:'Sin informe Feb 2026' } },
        { label:'Documentación entregada MT', value:'S/D', delta:{ dir:'neutral', text:'Sin informe Feb 2026' } },
        { label:'Audiencias',                 value:'S/D', delta:{ dir:'neutral', text:'Sin informe Feb 2026' } },
      ],
      charts: [
        { type:'bar',  title:'Inspecciones por unidad', sub:'Mes activo — sin dato', data:[{x:'S/D',y:null}] },
        { type:'donut',title:'Composición de actividad', sub:'Inspecciones + audiencias — sin dato', data:[{label:'S/D',value:100}] },
      ],
    },
    mar: {
      kpis: [
        { label:'Inspecciones MT',           value:'38',  delta:{ dir:'neutral', text:'Mar 2026' } },
        { label:'Documentación entregada MT', value:'S/D', delta:{ dir:'neutral', text:'Sin dato Mar 2026' } },
        { label:'Audiencias',                 value:'S/D', delta:{ dir:'neutral', text:'Sin dato Mar 2026' } },
      ],
      charts: [
        { type:'bar',  title:'Inspecciones por unidad', sub:'Mes activo', data:[{x:'Sabores',y:32},{x:'Extremas',y:4},{x:'Fábrica',y:2},{x:'Staff',y:0}] },
        { type:'donut',title:'Composición de actividad', sub:'Inspecciones · Mar 2026 (audiencias S/D)', center:'38', data:[{label:'Inspecciones',value:38}] },
      ],
      details: [{
        key:'multas-mar', title:'Multas — Mar 2026', iconEmoji:'🔍', accent:'red', type:'table',
        columns:[{key:'razon',label:'RAZÓN SOCIAL'},{key:'local',label:'LOCAL'},{key:'monto',label:'MONTO',align:'right',strong:true}],
        rows:[{razon:'TABEIRA DELGADO GABRIEL', local:'Pto. San Bernardo', monto:'$2.745.332'}],
        totalRow:{ label:'TOTAL', value:'$2.745.332' },
      }],
    },
    abr: {
      kpis: [
        { label:'Inspecciones MT',           value:'17',   delta:{ dir:'neutral', text:'−21 vs. mes anterior' } },
        { label:'Documentación entregada MT', value:'100%', delta:{ dir:'neutral', text:'Abr 2026' } },
        { label:'Audiencias',                 value:'7',    delta:{ dir:'neutral', text:'Abr 2026' } },
      ],
      charts: [
        { type:'bar',  title:'Inspecciones por unidad', sub:'Mes activo', data:[{x:'Sabores',y:12},{x:'Extremas',y:5},{x:'Fábrica',y:0},{x:'Staff',y:0}] },
        { type:'donut',title:'Composición de actividad', sub:'Inspecciones + audiencias · Abr 2026', center:'24', data:[{label:'Inspecciones',value:17},{label:'Audiencias',value:7}] },
      ],
      details: [{
        key:'multas-abr', title:'Multas — Abr 2026', iconEmoji:'🔍', accent:'red', type:'table',
        columns:[{key:'razon',label:'RAZÓN SOCIAL'},{key:'local',label:'LOCAL'},{key:'monto',label:'MONTO',align:'right',strong:true}],
        rows:[
          {razon:'SORIA ADRIAN FRANCISCO',      local:'SE - Boulogne',          monto:'$9.000'},
          {razon:'SAYAGO MARCIO H.N.',           local:'SE - Múltiples locales',  monto:'$120.298'},
          {razon:'SAYAGO LEANDRO M.A.',          local:'SE - Cruce Castelar',     monto:'$2.407.235'},
          {razon:'BOLLOS Y RELLENOS',            local:'Oficina 228 Paralelo',    monto:'$6.164.035'},
        ],
        totalRow:{ label:'TOTAL', value:'$8.700.568' },
      }],
    },
    may: {
      kpis: [
        { label:'Inspecciones totales',  value:'20',           delta:{ dir:'down',    text:'+3 vs. mes anterior' } },
        { label:'Documentación (audiencias)', value:'18 de 18', delta:{ dir:'up',      text:'100% entregada al MT · May 2026' } },
        { label:'Multas',                value:'5',            delta:{ dir:'neutral', text:'$15.441.748 · monto total' } },
        { label:'Demandas',              value:'1',            delta:{ dir:'neutral', text:'$1.126.740,80 · La Empanadería S.A.' } },
      ],
      charts: [
        { type:'donut', title:'Composición de infracciones', sub:'Cantidad · multas vs. demandas · May 2026', center:'6', data:[
          {label:'Multas',   value:5},
          {label:'Demandas', value:1},
        ]},
        { type:'hbar', title:'Monto de multas por razón social', sub:'Millones $ · May 2026', data:[
          {x:'Bollos y Rellenos',            y:8.19},
          {x:'Casut Frijon Matías E.',       y:3.00},
          {x:'Sayago Leandro M.A.',          y:2.41},
          {x:'Victorica Bárbara A.',         y:1.84},
        ]},
      ],
      details: [
        {
          key:'insp-locales-may', title:'Inspecciones — Locales · May 2026', iconEmoji:'🏪', accent:'green', type:'table',
          topChips:[{label:'Inspecciones',value:'20',tone:'green'},{label:'Pers. relevado',value:'43',tone:'blue'},{label:'No registrado',value:'27',tone:'red'}],
          columns:[
            {key:'razon',     label:'RAZÓN SOCIAL'},
            {key:'sucursal',  label:'SUCURSAL'},
            {key:'fecha',     label:'FECHA'},
            {key:'infraccion',label:'INFRACCIÓN', badge:true},
            {key:'expediente',label:'EXPEDIENTE'},
            {key:'relevado',  label:'PERS. RELEV.', align:'right'},
            {key:'noreg',     label:'NO REGIS.',    align:'right'},
            {key:'audiencia', label:'AUDIENCIA',    badge:true},
          ],
          rows:[
            {razon:'Adrián Francisco Soria',         sucursal:'Sabores Tortuguitas',  fecha:'22/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-51539193', relevado:'5', noreg:'2', audiencia:'Sí · 06/08'},
            {razon:'Bajos de Parla',                 sucursal:'Sabores Adrogué',      fecha:'06/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-4564239',  relevado:'2', noreg:'2', audiencia:'No'},
            {razon:'Bajos de Parla',                 sucursal:'Sabores Barracas',     fecha:'12/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-47564668', relevado:'4', noreg:'4', audiencia:'No'},
            {razon:'Bajos de Parla',                 sucursal:'Sabores Cruce Varela', fecha:'27/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-52668352', relevado:'2', noreg:'2', audiencia:'No'},
            {razon:'Castro Cintia Noemí',            sucursal:'Extremas San Miguel',  fecha:'18/05/2026', infraccion:'Relevamiento', expediente:'—',               relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'Castro Cintia Noemí',            sucursal:'Extremas Tortuguitas', fecha:'22/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-51530267', relevado:'6', noreg:'3', audiencia:'Sí · 24/08'},
            {razon:'Casut Frijon Matías Ezequiel',   sucursal:'Sabores Corrientes 3', fecha:'22/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-51539349', relevado:'3', noreg:'2', audiencia:'No'},
            {razon:'Chuspita Martín',                sucursal:'Sabores La Plata 2',   fecha:'05/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-44982487', relevado:'3', noreg:'2', audiencia:'Sí'},
            {razon:'Chuspita Martín',                sucursal:'Extremas Los Polvorines', fecha:'14/05/2026', infraccion:'Relevamiento', expediente:'—',           relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'González Miguel Ángel',          sucursal:'Extremas Caballito',   fecha:'27/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-52552318', relevado:'5', noreg:'2', audiencia:'No'},
            {razon:'González Miguel Ángel',          sucursal:'Extremas Caballito',   fecha:'27/05/2026', infraccion:'Obstrucción',  expediente:'—',               relevado:'—', noreg:'—', audiencia:'No'},
            {razon:'Pisaniello Ivo',                 sucursal:'Extremas Boulogne',    fecha:'14/05/2026', infraccion:'Relevamiento', expediente:'MT Provincia',    relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'Pisaniello Ivo',                 sucursal:'Sabores Olivos',       fecha:'14/05/2026', infraccion:'Relevamiento', expediente:'—',               relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'Pisaniello Ivo',                 sucursal:'Extremas Olivos',      fecha:'14/05/2026', infraccion:'Relevamiento', expediente:'—',               relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'Ríos Bruno',                     sucursal:'Sabores Rosario 3',    fecha:'12/05/2026', infraccion:'Relevamiento', expediente:'—',               relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'Ruano Rojas Greissi',            sucursal:'Extrema Avellaneda',   fecha:'15/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-48734983', relevado:'3', noreg:'1', audiencia:'No'},
            {razon:'Ruano Rojas Greissi',            sucursal:'Sabores Temperley 2',  fecha:'15/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-49053603', relevado:'4', noreg:'4', audiencia:'No'},
            {razon:'Ruano Rojas Greissi',            sucursal:'Extremas Virreyes',    fecha:'19/05/2026', infraccion:'Relevamiento', expediente:'—',               relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'Sayago Marcio Humberto Nicolás', sucursal:'Sabores Flores',       fecha:'05/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-45074757', relevado:'3', noreg:'1', audiencia:'No'},
            {razon:'Tabeira Delgado Gabriel',        sucursal:'Sabores El Jagüel',    fecha:'27/05/2026', infraccion:'Relevamiento', expediente:'EX-2026-52649670', relevado:'3', noreg:'2', audiencia:'No'},
          ],
          totalRow:{ label:'TOTAL LOCALES — 20 inspecciones · 43 relev. · 27 no reg.', value:'20' },
        },
        {
          key:'insp-fabricas-may', title:'Inspecciones — Fábricas · May 2026', iconEmoji:'🏭', accent:'amber', type:'table',
          columns:[{key:'info',label:'DETALLE'}],
          rows:[{info:'Sin inspecciones registradas en mayo 2026'}],
        },
        {
          key:'insp-staff-may', title:'Inspecciones — Staff · May 2026', iconEmoji:'🏢', accent:'purple', type:'table',
          columns:[{key:'info',label:'DETALLE'}],
          rows:[{info:'Sin inspecciones registradas en mayo 2026'}],
        },
        {
          key:'aud-locales-may', title:'Audiencias — Locales · May 2026', iconEmoji:'⚖️', accent:'blue', type:'table',
          topChips:[{label:'Audiencias',value:'18',tone:'blue'},{label:'Entregadas',value:'18 de 18',tone:'green'},{label:'Actas',value:'11',tone:'amber'}],
          columns:[
            {key:'razon',   label:'RAZÓN SOCIAL'},
            {key:'local',   label:'LOCAL'},
            {key:'fecha',   label:'FECHA'},
            {key:'motivo',  label:'MOTIVO', badge:true},
            {key:'horario', label:'HORARIO', align:'right'},
            {key:'estado',  label:'ESTADO', badge:true},
          ],
          rows:[
            {razon:'Castro Cintia',          local:'Extremas Flores 2',        fecha:'05/05/2026', motivo:'Acta de comprobación', horario:'11:00', estado:'Entregada'},
            {razon:'Castro Cintia',          local:'Extremas Caseros',         fecha:'18/05/2026', motivo:'Acta de comprobación', horario:'10:15', estado:'Entregada'},
            {razon:'Casut Matías',           local:'Extremas Pacheco',         fecha:'06/05/2026', motivo:'Acta de comprobación', horario:'09:45', estado:'Entregada'},
            {razon:'Casut Matías',           local:'Extremas Pacheco',         fecha:'11/05/2026', motivo:'Acta de comprobación', horario:'09:45', estado:'Entregada'},
            {razon:'Casut Matías',           local:'Extremas Laferrere',       fecha:'13/05/2026', motivo:'Acta de comprobación', horario:'09:00', estado:'Entregada'},
            {razon:'Chuspita Martín',        local:'Sabores MDQ 1',            fecha:'20/05/2026', motivo:'Acta de comprobación', horario:'09:15', estado:'Entregada'},
            {razon:'Chuspita Martín',        local:'Sabores MDQ 4',            fecha:'20/05/2026', motivo:'Acta de comprobación', horario:'09:00', estado:'Entregada'},
            {razon:'Comachi Valeria',        local:'Sabores Ballester 2',      fecha:'11/05/2026', motivo:'Acta de comprobación', horario:'09:15', estado:'Entregada'},
            {razon:'González Miguel',        local:'Extremas Callao',          fecha:'11/05/2026', motivo:'Acta de comprobación', horario:'09:15', estado:'Entregada'},
            {razon:'González Miguel',        local:'Extremas Munro',           fecha:'18/05/2026', motivo:'Relevamiento personal', horario:'11:15', estado:'Entregada'},
            {razon:'Greissi Ruano',          local:'Extremas JCP',             fecha:'04/05/2026', motivo:'Relevamiento personal', horario:'09:00', estado:'Entregada'},
            {razon:'Greissi Ruano',          local:'Extremas JCP',             fecha:'04/05/2026', motivo:'Relevamiento personal', horario:'09:15', estado:'Entregada'},
            {razon:'Pisaniello Ivo',         local:'Sabores El Palomar',       fecha:'12/05/2026', motivo:'Relevamiento personal', horario:'12:00', estado:'Entregada'},
            {razon:'Pisaniello Ivo',         local:'Sabores Liniers 2',        fecha:'19/05/2026', motivo:'Relevamiento personal', horario:'10:15', estado:'Entregada'},
            {razon:'Ruano Greissi',          local:'Extremas San Justo',       fecha:'26/05/2026', motivo:'Relevamiento personal', horario:'10:00', estado:'Entregada'},
            {razon:'Soria Adrián',           local:'Sabores Merlo',            fecha:'11/05/2026', motivo:'Acta de comprobación', horario:'14:00', estado:'Entregada'},
            {razon:'Victorica Ana Macarena', local:'Sabores Lomas de Zamora 3',fecha:'13/05/2026', motivo:'Relevamiento personal', horario:'09:45', estado:'Entregada'},
            {razon:'Villa Mariano',          local:'Sabores Polvorines',       fecha:'11/05/2026', motivo:'Acta de comprobación', horario:'09:30', estado:'Entregada'},
          ],
          totalRow:{ label:'TOTAL LOCALES — 18 audiencias · 11 actas · 7 relevamientos', value:'18 de 18' },
        },
        {
          key:'aud-fabricas-may', title:'Audiencias — Fábricas · May 2026', iconEmoji:'🏭', accent:'amber', type:'table',
          columns:[{key:'info',label:'DETALLE'}],
          rows:[{info:'Sin audiencias registradas en mayo 2026'}],
        },
        {
          key:'aud-staff-may', title:'Audiencias — Staff · May 2026', iconEmoji:'🏢', accent:'purple', type:'table',
          columns:[{key:'info',label:'DETALLE'}],
          rows:[{info:'Sin audiencias registradas en mayo 2026'}],
        },
        {
          key:'multas-razon-may', title:'Multas y demandas por razón social — May 2026', iconEmoji:'🔍', accent:'red', type:'table',
          topChips:[{label:'Multas',value:'$15.441.748',tone:'red'},{label:'Demandas',value:'$1.126.741',tone:'purple'},{label:'Audiencias',value:'18 de 18',tone:'green'}],
          columns:[
            {key:'razon',label:'RAZÓN SOCIAL'},
            {key:'cmultas',label:'CANT. MULTAS',align:'right'},
            {key:'mmultas',label:'MONTO MULTAS',align:'right',strong:true},
            {key:'cdem',label:'CANT. DEM.',align:'right'},
            {key:'mdem',label:'MONTO DEM.',align:'right'},
          ],
          rows:[
            {razon:'Bollos y Rellenos',             cmultas:'2', mmultas:'$8.192.070', cdem:'0', mdem:'$0'},
            {razon:'Casut Frijon Matías Ezequiel',  cmultas:'1', mmultas:'$3.000.000', cdem:'0', mdem:'$0'},
            {razon:'Sayago Leandro Miguel Agustín', cmultas:'1', mmultas:'$2.407.235', cdem:'0', mdem:'$0'},
            {razon:'Victorica Bárbara Alejandra',   cmultas:'1', mmultas:'$1.842.443', cdem:'0', mdem:'$0'},
            {razon:'La Empanadería S.A.',           cmultas:'0', mmultas:'$0',         cdem:'1', mdem:'$1.126.740,80'},
          ],
          totalRow:{ label:'TOTAL — 5 multas + 1 demanda', value:'$16.568.488,80' },
        },
        {
          key:'multas-sucursal-may', title:'Detalle por sucursal — May 2026', iconEmoji:'📍', accent:'amber', type:'table',
          columns:[
            {key:'sucursal',label:'SUCURSAL'},
            {key:'razon',label:'RAZÓN SOCIAL'},
            {key:'tipo',label:'TIPO',badge:true},
            {key:'monto',label:'MONTO',align:'right',strong:true},
          ],
          rows:[
            {sucursal:'Oficina 228 Paralelo Sur',   razon:'Bollos y Rellenos',             tipo:'Multa',   monto:'$6.164.035'},
            {sucursal:'SE - Munro',                 razon:'Casut Frijon Matías Ezequiel',  tipo:'Multa',   monto:'$3.000.000'},
            {sucursal:'SE - Cruce Castelar',        razon:'Sayago Leandro Miguel Agustín', tipo:'Multa',   monto:'$2.407.235'},
            {sucursal:'Fáb. Empanadas San Miguel',  razon:'Bollos y Rellenos',             tipo:'Multa',   monto:'$2.028.035'},
            {sucursal:'BR - Pinamar',               razon:'Victorica Bárbara Alejandra',   tipo:'Multa',   monto:'$1.842.443'},
            {sucursal:'S/ sucursal (Poder Judicial)', razon:'La Empanadería S.A.',         tipo:'Demanda', monto:'$1.126.740,80'},
          ],
          totalRow:{ label:'TOTAL GENERAL', value:'$16.568.488,80' },
        },
      ],
    },
    jun: {
      kpis: [
        { label:'Inspecciones totales',       value:'21',           delta:{ dir:'down',    text:'+1 vs. mes anterior' } },
        { label:'Documentación (audiencias)', value:'13 de 13',     delta:{ dir:'up',      text:'100% entregada al MT · Jun 2026' } },
        { label:'Multas',                     value:'6',            delta:{ dir:'neutral', text:'$17.277.673 · monto total' } },
        { label:'Demandas',                   value:'0',            delta:{ dir:'neutral', text:'Sin demandas con monto en Jun 2026' } },
      ],
      charts: [
        { type:'donut', title:'Composición de infracciones', sub:'Cantidad · multas vs. demandas · Jun 2026', center:'6', data:[
          {label:'Multas',   value:6},
          {label:'Demandas', value:0},
        ]},
        { type:'hbar', title:'Monto de multas por razón social', sub:'Millones $ · Jun 2026', data:[
          {x:'Sayago Marcio H.N.',      y:8.16},
          {x:'Chuspita Martín',         y:6.90},
          {x:'Adrián Francisco Soria',  y:2.21},
        ]},
      ],
      details: [
        {
          key:'insp-locales-jun', title:'Inspecciones — Locales · Jun 2026', iconEmoji:'🏪', accent:'green', type:'table',
          topChips:[{label:'Inspecciones',value:'19',tone:'green'},{label:'Pers. relevado',value:'64',tone:'blue'},{label:'No registrado',value:'26',tone:'red'}],
          columns:[
            {key:'razon',     label:'RAZÓN SOCIAL'},
            {key:'sucursal',  label:'SUCURSAL'},
            {key:'fecha',     label:'FECHA'},
            {key:'infraccion',label:'INFRACCIÓN', badge:true},
            {key:'expediente',label:'EXPEDIENTE'},
            {key:'relevado',  label:'PERS. RELEV.', align:'right'},
            {key:'noreg',     label:'NO REGIS.',    align:'right'},
            {key:'audiencia', label:'AUDIENCIA',    badge:true},
          ],
          rows:[
            {razon:'Comachi Valeria Sabrina', sucursal:'Sabores Tristán Suárez', fecha:'02/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-54734070', relevado:'3', noreg:'2', audiencia:'Sí · 14/09'},
            {razon:'Bajos de Parla', sucursal:'Sabores Don Torcuato', fecha:'03/06/2026', infraccion:'Relevamiento', expediente:'S/ infracción', relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'González Miguel Ángel', sucursal:'Sabores Varela', fecha:'03/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-19430333', relevado:'13', noreg:'—', audiencia:'Sí · 11/06'},
            {razon:'Castro Cintia Noemí', sucursal:'Extremas Grand Bourg', fecha:'05/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-19825558', relevado:'8', noreg:'—', audiencia:'No'},
            {razon:'Chuspita Martín', sucursal:'Sabores Mar del Plata 2', fecha:'08/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-56851181', relevado:'3', noreg:'1', audiencia:'No'},
            {razon:'Chuspita Martín', sucursal:'Sabores Mar del Plata 3', fecha:'09/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-57218038', relevado:'2', noreg:'1', audiencia:'No'},
            {razon:'Ríos Bruno', sucursal:'Sabores Rosario 1', fecha:'09/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-57415283', relevado:'4', noreg:'3', audiencia:'Sí · 03/07'},
            {razon:'Castro Cintia Noemí', sucursal:'Sabores Entre Ríos', fecha:'11/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-58474256', relevado:'5', noreg:'2', audiencia:'No'},
            {razon:'Sayago Marcio Humberto Nicolás', sucursal:'Sabores San Justo 2', fecha:'12/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-58885482', relevado:'4', noreg:'2', audiencia:'No'},
            {razon:'Sayago Leandro Miguel Agustín', sucursal:'Sabores San Martín 2', fecha:'16/06/2026', infraccion:'Relevamiento', expediente:'S/ infracción', relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'Moscarella Claudio Ariel', sucursal:'Sabores Lanús 2', fecha:'17/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-59994000', relevado:'3', noreg:'3', audiencia:'No'},
            {razon:'Pisaniello Ivo', sucursal:'Sabores Liniers 2', fecha:'17/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-60090371', relevado:'3', noreg:'3', audiencia:'No'},
            {razon:'Villa Mariano', sucursal:'Sabores San Miguel 3', fecha:'17/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-60050449', relevado:'3', noreg:'1', audiencia:'No'},
            {razon:'Moscarella Claudio Ariel', sucursal:'Sabores Berazategui 2', fecha:'18/06/2026', infraccion:'Relevamiento', expediente:'S/ infracción', relevado:'—', noreg:'—', audiencia:'—'},
            {razon:'Tabeira Delgado Gabriel', sucursal:'Sabores Ramos Mejía 3', fecha:'18/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-60248901', relevado:'3', noreg:'2', audiencia:'No'},
            {razon:'Victorica Ana Macarena', sucursal:'Sabores José C. Paz 1', fecha:'23/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-62030886', relevado:'3', noreg:'2', audiencia:'Sí · 21/10'},
            {razon:'Bajos de Parla', sucursal:'Sabores Ituzaingó', fecha:'26/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-63286948', relevado:'3', noreg:'1', audiencia:'No'},
            {razon:'Castro Cintia Noemí', sucursal:'Sabores Varela 2', fecha:'29/06/2026', infraccion:'Relevamiento', expediente:'EX-2026-63803338', relevado:'4', noreg:'3', audiencia:'No'},
            {razon:'Sayago Marcio Humberto Nicolás', sucursal:'Sabores Boedo', fecha:'30/06/2026', infraccion:'Relevamiento', expediente:'—', relevado:'—', noreg:'—', audiencia:'—'},
          ],
          totalRow:{ label:'TOTAL LOCALES — 19 inspecciones · 64 relev. · 26 no reg.', value:'19' },
        },
        {
          key:'insp-fabricas-jun', title:'Inspecciones — Fábricas · Jun 2026', iconEmoji:'🏭', accent:'amber', type:'table',
          columns:[
            {key:'razon',     label:'RAZÓN SOCIAL'},
            {key:'sucursal',  label:'FÁBRICA'},
            {key:'fecha',     label:'FECHA'},
            {key:'infraccion',label:'INFRACCIÓN', badge:true},
            {key:'expediente',label:'EXPEDIENTE'},
          ],
          rows:[
            {razon:'La Empanadería', sucursal:'Fábrica Jamón y Queso', fecha:'29/06/2026', infraccion:'Obstrucción', expediente:'MT Provincia'},
            {razon:'Dick and Mac', sucursal:'Distribuidora Dick and Mac', fecha:'24/06/2026', infraccion:'Obstrucción', expediente:'MT Provincia'},
          ],
          totalRow:{ label:'TOTAL FÁBRICAS — 2 inspecciones', value:'2' },
        },
        {
          key:'insp-staff-jun', title:'Inspecciones — Staff · Jun 2026', iconEmoji:'🏢', accent:'purple', type:'table',
          columns:[{key:'info',label:'DETALLE'}],
          rows:[{info:'Sin inspecciones registradas en junio 2026'}],
        },
        {
          key:'aud-locales-jun', title:'Audiencias — Locales · Jun 2026', iconEmoji:'⚖️', accent:'blue', type:'table',
          topChips:[{label:'Audiencias',value:'13',tone:'blue'},{label:'Entregadas',value:'13 de 13',tone:'green'},{label:'Actas',value:'7',tone:'amber'}],
          columns:[
            {key:'razon',   label:'RAZÓN SOCIAL'},
            {key:'local',   label:'LOCAL'},
            {key:'fecha',   label:'FECHA'},
            {key:'motivo',  label:'MOTIVO', badge:true},
            {key:'horario', label:'HORARIO', align:'right'},
            {key:'estado',  label:'ESTADO', badge:true},
          ],
          rows:[
            {razon:'Pisaniello Ivo', local:'Sabores Morón 1', fecha:'01/06/2026', motivo:'Acta de comprobación', horario:'10:30', estado:'Entregada'},
            {razon:'Casut Frijon Matías Ezequiel', local:'Extremas Morón', fecha:'01/06/2026', motivo:'Acta de comprobación', horario:'10:00', estado:'Entregada'},
            {razon:'Sayago Leandro Miguel Agustín', local:'Sabores San Isidro 2', fecha:'01/06/2026', motivo:'Relevamiento personal', horario:'10:45', estado:'Entregada'},
            {razon:'Comachi Valeria Sabrina', local:'Sabores Corrientes 4', fecha:'02/06/2026', motivo:'Acta de comprobación', horario:'10:30', estado:'Entregada'},
            {razon:'Bajos de Parla', local:'Sabores Santa Fe', fecha:'02/06/2026', motivo:'Acta de comprobación', horario:'09:30', estado:'Entregada'},
            {razon:'Ríos Bruno', local:'Sabores Rosario 3', fecha:'05/06/2026', motivo:'Relevamiento personal', horario:'09:30', estado:'Entregada'},
            {razon:'González Miguel Ángel', local:'Sabores Varela 1', fecha:'11/06/2026', motivo:'Relevamiento personal', horario:'09:00', estado:'Entregada'},
            {razon:'Sayago Marcio Humberto Nicolás', local:'Sabores San Isidro', fecha:'12/06/2026', motivo:'Acta de comprobación', horario:'11:00', estado:'Entregada'},
            {razon:'Ríos Bruno', local:'Sabores Rosario 3', fecha:'12/06/2026', motivo:'Acta de comprobación', horario:'09:00', estado:'Entregada'},
            {razon:'Casut Frijon Matías Ezequiel', local:'Extremas Hurlingham', fecha:'16/06/2026', motivo:'Relevamiento personal', horario:'11:00', estado:'Entregada'},
            {razon:'Bajos de Parla', local:'Sabores Ciudadela', fecha:'24/06/2026', motivo:'Acta de comprobación', horario:'10:30', estado:'Entregada'},
            {razon:'Casut Frijon Matías Ezequiel', local:'Extremas Luján', fecha:'25/06/2026', motivo:'Relevamiento personal', horario:'11:00', estado:'Entregada'},
            {razon:'Chuspita Martín', local:'Sabores La Plata 2', fecha:'29/06/2026', motivo:'Relevamiento personal', horario:'11:00', estado:'Entregada'},
          ],
          totalRow:{ label:'TOTAL LOCALES — 13 audiencias · 7 actas · 6 relevamientos', value:'13 de 13' },
        },
        {
          key:'multas-razon-jun', title:'Multas por razón social — Jun 2026', iconEmoji:'🔍', accent:'red', type:'table',
          topChips:[{label:'Multas',value:'$17.277.673',tone:'red'},{label:'Cantidad',value:'6',tone:'amber'},{label:'Demandas',value:'0',tone:'purple'}],
          columns:[
            {key:'razon',label:'RAZÓN SOCIAL'},
            {key:'cmultas',label:'CANT. MULTAS',align:'right'},
            {key:'mmultas',label:'MONTO MULTAS',align:'right',strong:true},
          ],
          rows:[
            {razon:'Sayago Marcio Humberto Nicolás', cmultas:'2', mmultas:'$8.164.307'},
            {razon:'Chuspita Martín',                cmultas:'3', mmultas:'$6.904.250'},
            {razon:'Adrián Francisco Soria',         cmultas:'1', mmultas:'$2.209.116'},
          ],
          totalRow:{ label:'TOTAL — 6 multas', value:'$17.277.673' },
        },
        {
          key:'multas-sucursal-jun', title:'Detalle de multas por sucursal — Jun 2026', iconEmoji:'📍', accent:'amber', type:'table',
          columns:[
            {key:'sucursal',label:'SUCURSAL'},
            {key:'razon',label:'RAZÓN SOCIAL'},
            {key:'fecha',label:'FECHA'},
            {key:'estado',label:'ESTADO PAGO',badge:true},
            {key:'monto',label:'MONTO',align:'right',strong:true},
          ],
          rows:[
            {sucursal:'SE - San Nicolás',      razon:'Sayago Marcio Humberto Nicolás', fecha:'03/06/2026', estado:'Abonado',              monto:'$3.935.472'},
            {sucursal:'SE - Mar del Plata 4',  razon:'Chuspita Martín',                fecha:'10/06/2026', estado:'Abonado',              monto:'$786.467'},
            {sucursal:'SE - Mar del Plata 3',  razon:'Chuspita Martín',                fecha:'24/06/2026', estado:'Abonado',              monto:'$1.123.828'},
            {sucursal:'SE - Santa Teresita 1', razon:'Adrián Francisco Soria',         fecha:'25/06/2026', estado:'Enviado a tesorería', monto:'$2.209.116'},
            {sucursal:'SE - San Justo 2',      razon:'Sayago Marcio Humberto Nicolás', fecha:'29/06/2026', estado:'Enviado a tesorería', monto:'$4.228.835'},
            {sucursal:'SE - Mar del Plata 4',  razon:'Chuspita Martín',                fecha:'29/06/2026', estado:'Enviado a tesorería', monto:'$4.993.955'},
          ],
          totalRow:{ label:'TOTAL GENERAL — 6 multas', value:'$17.277.673' },
        },
      ],
    },
  },

  // ════════════════════════════════════
  // HORAS EXTRAS
  // ════════════════════════════════════
  horasextras: {
    ene: {
      kpis: [
        { label:'Horas extras — mes activo', value:'6.325',  delta:{ dir:'up',      text:'Mayor volumen del período' } },
        { label:'Costo del mes',              value:'$67.3M', delta:{ dir:'up',      text:'Ene 2026' } },
      ],
      charts: [
        { type:'line', title:'Evolución de horas extras', sub:'Ene–Jun 2026 · total de horas', data: hsTendencia },
        { type:'donut',title:'Distribución por unidad',   sub:'% de horas extras · Ene 2026',
          data:[{label:'Logística',value:53.8},{label:'Extremas',value:12.6},{label:'San Martín',value:12.7},{label:'San Miguel',value:5.7},{label:'Otros',value:15.2}] },
      ],
      details: [{
        key:'he-ene', title:'Detalle horas extras por unidad — Ene 2026', iconEmoji:'⏱️', accent:'amber', type:'table',
        columns:[{key:'sector',label:'SECTOR'},{key:'horas',label:'HORAS',align:'right'},{key:'costo',label:'COSTO',align:'right',strong:true}],
        rows:[
          {sector:'LOGÍSTICA',  horas:'3.399', costo:'$37.992.978'},{sector:'SAN MARTÍN', horas:'805',   costo:'$7.559.194'},
          {sector:'EXTREMAS',   horas:'796',   costo:'$8.607.819'},{sector:'SAN MIGUEL', horas:'359',   costo:'$3.124.334'},
          {sector:'JYQ',        horas:'196',   costo:'$2.198.111'},{sector:'TAPAS 1',    horas:'193',   costo:'$2.165.960'},
          {sector:'PANIFICADO', horas:'144',   costo:'$1.222.372'},{sector:'CONGELADOS', horas:'134',   costo:'$1.407.939'},
          {sector:'TAPAS 2',    horas:'126',   costo:'$1.244.821'},{sector:'PIZZAS',     horas:'107',   costo:'$980.621'},
          {sector:'PAPELERA',   horas:'40',    costo:'$430.047'}, {sector:'MANTEN.',    horas:'21',    costo:'$285.248'},
          {sector:'MEDIALUNAS', horas:'5',     costo:'$42.568'},
        ],
        totalRow:{ label:'TOTAL ENE', value:'$67.262.020' },
      }],
    },
    feb: {
      kpis: [
        { label:'Horas extras — mes activo', value:'4.479',  delta:{ dir:'down',    text:'−29.2% vs. mes anterior' } },
        { label:'Costo del mes',              value:'$49.4M', delta:{ dir:'down',    text:'−26.6% vs. mes anterior' } },
      ],
      charts: [
        { type:'line', title:'Evolución de horas extras', sub:'Ene–Jun 2026 · total de horas', data: hsTendencia },
        { type:'donut',title:'Distribución por unidad',   sub:'% de horas extras · Feb 2026',
          data:[{label:'Logística',value:69.5},{label:'Extremas',value:13.6},{label:'JYQ',value:7.0},{label:'Otros',value:9.9}] },
      ],
      details: [{
        key:'he-feb', title:'Detalle horas extras por unidad — Feb 2026', iconEmoji:'⏱️', accent:'amber', type:'table',
        columns:[{key:'sector',label:'SECTOR'},{key:'horas',label:'HORAS',align:'right'},{key:'costo',label:'COSTO',align:'right',strong:true}],
        rows:[
          {sector:'LOGÍSTICA',   horas:'3.115', costo:'$34.652.682'},{sector:'EXTREMAS',   horas:'611',   costo:'$6.798.946'},
          {sector:'JYQ',         horas:'314',   costo:'$3.317.327'},{sector:'PROCESADORA', horas:'139',   costo:'$1.197.486'},
          {sector:'SAN MARTÍN',  horas:'117',   costo:'$1.221.959'},{sector:'TAPAS 1',     horas:'104',   costo:'$1.293.321'},
          {sector:'PIZZAS',      horas:'36',    costo:'$366.765'}, {sector:'PAPELERA',    horas:'30',    costo:'$326.017'},
          {sector:'TAPAS 2',     horas:'11',    costo:'$175.334'}, {sector:'MALVINAS',    horas:'2',     costo:'$17.523'},
        ],
        totalRow:{ label:'TOTAL FEB', value:'$49.367.364' },
      }],
    },
    mar: {
      kpis: [
        { label:'Horas extras — mes activo', value:'3.779',  delta:{ dir:'down',    text:'−15.6% vs. mes anterior' } },
        { label:'Costo del mes',              value:'$38.8M', delta:{ dir:'down',    text:'−21.4% vs. mes anterior' } },
      ],
      charts: [
        { type:'line', title:'Evolución de horas extras', sub:'Ene–Jun 2026 · total de horas', data: hsTendencia },
        { type:'donut',title:'Distribución por unidad',   sub:'% de horas extras · Mar 2026',
          data:[{label:'Logística',value:61.0},{label:'Extremas',value:10.0},{label:'Medialunas',value:6.8},{label:'JYQ',value:6.2},{label:'Otros',value:16.0}] },
      ],
      details: [{
        key:'he-mar', title:'Detalle horas extras por unidad — Mar 2026', iconEmoji:'⏱️', accent:'amber', type:'table',
        columns:[{key:'sector',label:'SECTOR'},{key:'horas',label:'HORAS',align:'right'},{key:'costo',label:'COSTO',align:'right',strong:true}],
        rows:[
          {sector:'LOGÍSTICA',   horas:'2.304', costo:'$24.373.594'},{sector:'EXTREMAS',   horas:'379',   costo:'$4.070.332'},
          {sector:'MEDIALUNAS',  horas:'257',   costo:'$2.462.198'},{sector:'JYQ',         horas:'235',   costo:'$2.241.989'},
          {sector:'PROCESADORA', horas:'222',   costo:'$1.857.668'},{sector:'SAN MIGUEL',  horas:'171',   costo:'$1.540.299'},
          {sector:'TAPAS 1',     horas:'114',   costo:'$1.254.002'},{sector:'TAPAS 2',     horas:'44',    costo:'$451.614'},
          {sector:'SAN MARTÍN',  horas:'36',    costo:'$318.048'}, {sector:'PAPELERA',    horas:'10',    costo:'$123.957'},
          {sector:'PANIFICADO',  horas:'7',     costo:'$61.331'},
        ],
        totalRow:{ label:'TOTAL MAR', value:'$38.755.037' },
      }],
    },
    abr: {
      kpis: [
        { label:'Horas extras — mes activo', value:'4.169',  delta:{ dir:'up',      text:'+10.3% vs. mes anterior' } },
        { label:'Costo del mes',              value:'$49.2M', delta:{ dir:'up',      text:'+26.9% vs. mes anterior' } },
      ],
      charts: [
        { type:'line', title:'Evolución de horas extras', sub:'Ene–Jun 2026 · total de horas', data: hsTendencia },
        { type:'donut',title:'Distribución por unidad',   sub:'% de horas extras · Abr 2026',
          data:[{label:'Logística',value:56.7},{label:'JYQ',value:13.3},{label:'Extremas',value:10.0},{label:'Medialunas',value:9.5},{label:'Otros',value:10.5}] },
      ],
      details: [{
        key:'he-abr', title:'Detalle horas extras por unidad — Abr 2026', iconEmoji:'⏱️', accent:'amber', type:'table',
        columns:[{key:'sector',label:'SECTOR'},{key:'horas',label:'HORAS',align:'right'},{key:'costo',label:'COSTO',align:'right',strong:true}],
        rows:[
          {sector:'LOGÍSTICA',   horas:'2.364', costo:'$28.732.277'},{sector:'JYQ',         horas:'555',   costo:'$6.230.273'},
          {sector:'EXTREMAS',    horas:'415',   costo:'$5.044.575'},{sector:'MEDIALUNAS',  horas:'395',   costo:'$4.696.939'},
          {sector:'SAN MIGUEL',  horas:'327',   costo:'$3.376.571'},{sector:'PROCESADORA', horas:'60',    costo:'$551.665'},
          {sector:'PANIFICADO',  horas:'53',    costo:'$546.715'},
        ],
        totalRow:{ label:'TOTAL ABR', value:'$49.179.019' },
      }],
    },
    may: {
      kpis: [
        { label:'Horas extras — mes activo', value:'3.922',  delta:{ dir:'down',    text:'−5.9% vs. mes anterior' } },
        { label:'Costo del mes',              value:'$43.9M', delta:{ dir:'down',    text:'−10.8% vs. mes anterior' } },
      ],
      charts: [
        { type:'line', title:'Evolución de horas extras', sub:'Ene–Jun 2026 · total de horas', data: hsTendencia },
        { type:'donut',title:'Distribución por unidad',   sub:'% de horas extras · May 2026 (período 20/4 al 19/5)',
          data:[{label:'Logística',value:49.5},{label:'Panificadora',value:30.4},{label:'JYQ',value:14.2},{label:'San Martín',value:3.3},{label:'Extremas',value:2.6}] },
      ],
      details: [{
        key:'he-may', title:'Detalle horas extras por unidad — May 2026 (pagadas 20/4 al 19/5)', iconEmoji:'⏱️', accent:'amber', type:'table',
        columns:[{key:'sector',label:'SECTOR'},{key:'horas',label:'HORAS',align:'right'},{key:'costo',label:'COSTO',align:'right',strong:true}],
        rows:[
          {sector:'LOGÍSTICA',    horas:'1.941', costo:'$22.898.240'},{sector:'PANIFICADORA', horas:'1.191', costo:'$12.013.509'},
          {sector:'JYQ',          horas:'556',   costo:'$6.391.073'}, {sector:'SAN MARTÍN',   horas:'131',   costo:'$1.349.200'},
          {sector:'EXTREMAS',     horas:'101',   costo:'$1.209.626'}, {sector:'PAPELERA',     horas:'2',     costo:'$27.023'},
        ],
        totalRow:{ label:'TOTAL MAY', value:'$43.888.671' },
      }],
    },
    jun: {
      kpis: [
        { label:'Horas extras — mes activo', value:'4.141',  delta:{ dir:'up',   text:'+5.6% vs. mes anterior' } },
        { label:'Costo del mes',              value:'$48.1M', delta:{ dir:'up',   text:'+9.5% vs. mes anterior' } },
      ],
      charts: [
        { type:'line', title:'Evolución de horas extras', sub:'Ene–Jun 2026 · total de horas', data: hsTendencia },
        { type:'donut',title:'Distribución por unidad',   sub:'% de horas extras · Jun 2026', data:[
          {label:'Logística',    value:46.6},
          {label:'Panificadora', value:20.9},
          {label:'San Martín',   value:14.5},
          {label:'Jamón y Queso',value: 9.1},
          {label:'Extremas',     value: 3.6},
          {label:'Congelados',   value: 2.7},
          {label:'Tapas 2',      value: 0.2},
        ]},
      ],
      details: [{
        key:'he-jun', title:'Detalle horas extras por unidad — Jun 2026', iconEmoji:'⏱️', accent:'amber', type:'table',
        columns:[{key:'sector',label:'SECTOR'},{key:'horas',label:'HORAS',align:'right'},{key:'costo',label:'COSTO',align:'right',strong:true}],
        rows:[
          {sector:'LOGÍSTICA',     horas:'1.921', costo:'$23.541.447,00'},
          {sector:'PANIFICADORA',  horas:'957',   costo:'$10.057.016,00'},
          {sector:'SAN MARTÍN',    horas:'610',   costo:'$6.982.682,50'},
          {sector:'JAMÓN Y QUESO', horas:'393',   costo:'$4.393.279,50'},
          {sector:'EXTREMAS',      horas:'137',   costo:'$1.716.904,50'},
          {sector:'CONGELADOS',    horas:'118',   costo:'$1.276.949,25'},
          {sector:'TAPAS 2',       horas:'5',     costo:'$91.350,00'},
        ],
        totalRow:{ label:'TOTAL JUN', value:'$48.059.628,75' },
      }],
    },
  },

  // ════════════════════════════════════
  // ACCIDENTABILIDAD
  // ════════════════════════════════════
  accidentabilidad: {
    ene: {
      kpis: [
        { label:'Siniestralidad locales / staff', value:'2,69',  delta:{ dir:'neutral', text:'Índice de siniestralidad' } },
        { label:'Siniestralidad fábricas',        value:'12,29', delta:{ dir:'neutral', text:'Índice de siniestralidad' } },
        { label:'Siniestros del mes', value:'34',   delta:{ dir:'neutral', text:'926 días caídos' } },
        { label:'Días caídos',        value:'926',  delta:{ dir:'neutral', text:'Ene 2026' } },
      ],
      charts: [
        { type:'bar',   title:'Siniestros por mes',            sub:'Cantidad · Ene–Jun 2026', data: sinTendencia },
        { type:'bar',   title:'Días caídos por mes',           sub:'Cantidad · Ene–Jun 2026', data: diasTendencia },
        { type:'donut', title:'Tipo de siniestro — histórico', sub:'% acumulado Ene–Jun 2026', center:'130', data:[
          {label:'Laboral',    value:81},
          {label:'In Itinere', value:19},
        ]},
      ],
    },
    feb: {
      kpis: [
        { label:'Siniestralidad locales / staff', value:'2,69',  delta:{ dir:'neutral', text:'Índice de siniestralidad' } },
        { label:'Siniestralidad fábricas',        value:'12,29', delta:{ dir:'neutral', text:'Índice de siniestralidad' } },
        { label:'Siniestros del mes', value:'24',   delta:{ dir:'down',    text:'−10 vs. mes ant.' } },
        { label:'Días caídos',        value:'396',  delta:{ dir:'up',      text:'−530 vs. mes ant.' } },
      ],
      charts: [
        { type:'bar',   title:'Siniestros por mes',            sub:'Cantidad · Ene–Jun 2026', data: sinTendencia },
        { type:'bar',   title:'Días caídos por mes',           sub:'Cantidad · Ene–Jun 2026', data: diasTendencia },
        { type:'donut', title:'Tipo de siniestro — histórico', sub:'% acumulado Ene–Jun 2026', center:'130', data:[
          {label:'Laboral',    value:81},
          {label:'In Itinere', value:19},
        ]},
      ],
    },
    mar: {
      kpis: [
        { label:'Siniestralidad locales / staff', value:'2,69',  delta:{ dir:'neutral', text:'Índice de siniestralidad' } },
        { label:'Siniestralidad fábricas',        value:'12,29', delta:{ dir:'neutral', text:'Índice de siniestralidad' } },
        { label:'Siniestros del mes', value:'24',   delta:{ dir:'neutral', text:'Igual que mes ant.' } },
        { label:'Días caídos',        value:'846',  delta:{ dir:'down',    text:'+450 vs. mes ant.' } },
      ],
      charts: [
        { type:'bar',   title:'Siniestros por mes',            sub:'Cantidad · Ene–Jun 2026', data: sinTendencia },
        { type:'bar',   title:'Días caídos por mes',           sub:'Cantidad · Ene–Jun 2026', data: diasTendencia },
        { type:'donut', title:'Tipo de siniestro — histórico', sub:'% acumulado Ene–Jun 2026', center:'130', data:[
          {label:'Laboral',    value:81},
          {label:'In Itinere', value:19},
        ]},
      ],
    },
    abr: {
      kpis: [
        { label:'Siniestralidad locales / staff', value:'2,69',  delta:{ dir:'neutral', text:'Índice de siniestralidad' } },
        { label:'Siniestralidad fábricas',        value:'12,29', delta:{ dir:'neutral', text:'Índice de siniestralidad' } },
        { label:'Siniestros del mes', value:'28',   delta:{ dir:'down',    text:'+4 vs. mes ant.' } },
        { label:'Días caídos',        value:'607',  delta:{ dir:'up',      text:'−239 vs. mes ant.' } },
      ],
      charts: [
        { type:'bar',   title:'Siniestros por mes',            sub:'Cantidad · Ene–Jun 2026', data: sinTendencia },
        { type:'bar',   title:'Días caídos por mes',           sub:'Cantidad · Ene–Jun 2026', data: diasTendencia },
        { type:'donut', title:'Tipo de siniestro — histórico', sub:'% acumulado Ene–Jun 2026', center:'130', data:[
          {label:'Laboral',    value:81},
          {label:'In Itinere', value:19},
        ]},
      ],
    },
    may: {
      kpis: [
        { label:'Siniestralidad locales / staff', value:'2,69',  delta:{ dir:'neutral', text:'May 2026 · locales + staff' } },
        { label:'Siniestralidad fábricas',        value:'12,29', delta:{ dir:'neutral', text:'May 2026 · plantas productivas' } },
        { label:'Siniestros del mes', value:'20',    delta:{ dir:'up',      text:'−8 vs. mes anterior' } },
        { label:'Días caídos',        value:'246',   delta:{ dir:'up',      text:'−361 vs. mes anterior' } },
      ],
      charts: [
        { type:'bar',   title:'Siniestros por mes',                sub:'Cantidad · Ene–Jun 2026',                     data: sinTendencia },
        { type:'bar',   title:'Días caídos por mes',               sub:'Cantidad · Ene–Jun 2026',                     data: diasTendencia },
        { type:'bar',   title:'Siniestros por unidad — May 2026',  sub:'Cantidad de siniestros por unidad operativa', data:[
          {x:'Fábrica',  y:11},
          {x:'Extremas', y:5},
          {x:'Staff',    y:2},
          {x:'Sabores',  y:2},
        ]},
        { type:'donut', title:'Siniestros por sector — May 2026',  sub:'% del total · 20 siniestros', center:'20',    data:[
          {label:'Fábrica',  value:55},
          {label:'Locales',  value:35},
          {label:'Staff',    value:10},
        ]},
        { type:'bar',   title:'Días caídos por sector — May 2026', sub:'Días · por unidad',                           data:[
          {x:'Fábrica', y:120},
          {x:'Locales', y:101},
          {x:'Staff',   y:25},
        ]},
        { type:'donut', title:'Tipo de siniestro — May 2026',      sub:'% del total · 20 siniestros', center:'20',    data:[
          {label:'Laboral',    value:75},
          {label:'In Itinere', value:25},
        ]},
        { type:'donut', title:'Tipo de lesión — May 2026',         sub:'% del total · 20 siniestros', center:'20',    data:[
          {label:'Traumatismo', value:70},
          {label:'Corte',       value:20},
          {label:'Herida',      value:5},
          {label:'Amputación',  value:5},
        ]},
      ],
      details: [{
        key:'detalle-sin-may', title:'Detalle de siniestros — Mayo 2026', iconEmoji:'🦺', accent:'red', type:'table',
        topChips:[
          {label:'Fábrica',    value:'11 sin. · 120 días', tone:'red'},
          {label:'Locales',    value:'7 sin. · 101 días',  tone:'purple'},
          {label:'Staff',      value:'2 sin. · 25 días',   tone:'blue'},
        ],
        columns:[
          {key:'nombre',  label:'APELLIDO Y NOMBRE'},
          {key:'fecha',   label:'FECHA'},
          {key:'estado',  label:'ESTADO',      badge:true},
          {key:'sector',  label:'SECTOR',      badge:true},
          {key:'lesion',  label:'LESIÓN'},
          {key:'tipo',    label:'TIPO'},
          {key:'dias',    label:'DÍAS CAÍDOS', align:'right', strong:true},
        ],
        rows:[
          {nombre:'VERNA ALBORNOZ GIANLUCA LAUTARO', fecha:'04/05/2026', estado:'Fin Trat.',  sector:'FÁBRICA', lesion:'Traumatismo', tipo:'Laboral',    dias:'14'},
          {nombre:'SANDOVAL MARCOS ALEJANDRO',       fecha:'04/05/2026', estado:'Fin Trat.',  sector:'LOCALES', lesion:'Traumatismo', tipo:'In Itinere', dias:'1'},
          {nombre:'JADE ARIANA RAMIREZ HUAMAN',      fecha:'05/05/2026', estado:'En Tratam.', sector:'LOCALES', lesion:'Traumatismo', tipo:'Laboral',    dias:'26'},
          {nombre:'LEDESMA DEMIAN NAHUEL YAIR',      fecha:'05/05/2026', estado:'Fin Trat.',  sector:'LOCALES', lesion:'Traumatismo', tipo:'Laboral',    dias:'26'},
          {nombre:'LUNA SERGIO',                     fecha:'05/05/2026', estado:'Fin Trat.',  sector:'FÁBRICA', lesion:'Herida',      tipo:'Laboral',    dias:'1'},
          {nombre:'SANTANDER MAXIMILIANO',           fecha:'05/05/2026', estado:'En Tratam.', sector:'FÁBRICA', lesion:'Traumatismo', tipo:'Laboral',    dias:'26'},
          {nombre:'LUZ MAITENA GOMEZ',               fecha:'08/05/2026', estado:'En Tratam.', sector:'LOCALES', lesion:'Traumatismo', tipo:'Laboral',    dias:'23'},
          {nombre:'TORRES GUSTAVO ARIEL',            fecha:'08/05/2026', estado:'En Tratam.', sector:'FÁBRICA', lesion:'Corte',       tipo:'Laboral',    dias:'23'},
          {nombre:'CHIVEL WALTER',                   fecha:'15/05/2026', estado:'En Tratam.', sector:'FÁBRICA', lesion:'Amputación',  tipo:'Laboral',    dias:'16'},
          {nombre:'JUAREZ JOAQUIN',                  fecha:'16/05/2026', estado:'Fin Trat.',  sector:'LOCALES', lesion:'Corte',       tipo:'Laboral',    dias:'15'},
          {nombre:'PAEZ VALDEZ GONZALO FERNANDO',    fecha:'17/05/2026', estado:'Fin Trat.',  sector:'FÁBRICA', lesion:'Corte',       tipo:'Laboral',    dias:'2'},
          {nombre:'CACERES DAIANA BELEN',            fecha:'19/05/2026', estado:'Fin Trat.',  sector:'FÁBRICA', lesion:'Traumatismo', tipo:'In Itinere', dias:'3'},
          {nombre:'GONZALEZ SANTIAGO',               fecha:'18/05/2026', estado:'En Tratam.', sector:'FÁBRICA', lesion:'Corte',       tipo:'Laboral',    dias:'13'},
          {nombre:'OJEDA GONZALO DAMIAN',            fecha:'19/05/2026', estado:'Fin Trat.',  sector:'STAFF',   lesion:'Traumatismo', tipo:'Laboral',    dias:'12'},
          {nombre:'MUÑOZ DAIANA JEANETTE',           fecha:'25/05/2026', estado:'Fin Trat.',  sector:'LOCALES', lesion:'Traumatismo', tipo:'In Itinere', dias:'2'},
          {nombre:'ALVARENGA JULIO',                 fecha:'22/05/2026', estado:'En Tratam.', sector:'FÁBRICA', lesion:'Traumatismo', tipo:'In Itinere', dias:'9'},
          {nombre:'LAZARTE NICOLAS',                 fecha:'25/05/2026', estado:'En Tratam.', sector:'FÁBRICA', lesion:'Traumatismo', tipo:'Laboral',    dias:'6'},
          {nombre:'FLORES MIÑO JOHANNA',             fecha:'23/05/2026', estado:'Fin Trat.',  sector:'LOCALES', lesion:'Traumatismo', tipo:'Laboral',    dias:'8'},
          {nombre:'VEGA THOMAS',                     fecha:'24/05/2026', estado:'Fin Trat.',  sector:'FÁBRICA', lesion:'Traumatismo', tipo:'Laboral',    dias:'7'},
          {nombre:'ROJAS NOELIA',                    fecha:'26/05/2026', estado:'Fin Trat.',  sector:'STAFF',   lesion:'Traumatismo', tipo:'In Itinere', dias:'13'},
        ],
        totalRow:{ label:'TOTAL — 20 siniestros', value:'246 días caídos' },
      }],
    },
    jun: {
      kpis: [
        { label:'Siniestralidad locales / staff', value:'2,24' },
        { label:'Siniestralidad fábricas',        value:'18,09' },
        { label:'Siniestros del mes', value:'24',  delta:{ dir:'up', text:'Sabores 2 · Extremas 8 · Fábrica 12 · Staff 2' } },
        { label:'Días caídos',        value:'649' },
      ],
      charts: [
        { type:'bar',   title:'Siniestros por mes',                sub:'Cantidad · Ene–Jun 2026',                     data: sinTendencia },
        { type:'bar',   title:'Días caídos por mes',               sub:'Cantidad · Ene–Jun 2026 · solo mes (sin arrastre)', data: diasTendencia },
        { type:'bar',   title:'Siniestros por unidad — Jun 2026',  sub:'Cantidad de siniestros por unidad operativa', data:[
          {x:'Fábrica',  y:12},
          {x:'Extremas', y:8},
          {x:'Sabores',  y:2},
          {x:'Staff',    y:2},
        ]},
        { type:'donut', title:'Siniestros por sector — Jun 2026',  sub:'% del total · 24 siniestros', center:'24',    data:[
          {label:'Fábrica',  value:12},
          {label:'Locales',  value:10},
          {label:'Staff',    value:2},
        ]},
        { type:'bar',   title:'Días caídos por sector — Jun 2026', sub:'Días · verificado en excel (columna Días Caídos Totales)', data:[
          {x:'Fábrica',  y:126},
          {x:'Extremas', y: 62},
          {x:'Sabores',  y: 12},
          {x:'Staff',    y:  9},
        ]},
        { type:'donut', title:'Tipo de siniestro — Jun 2026',      sub:'% del total · 24 siniestros', center:'24',    data:[
          {label:'Laboral',    value:18},
          {label:'In Itinere', value:4},
        ]},
        { type:'donut', title:'Tipo de lesión — Jun 2026',         sub:'% del total · 24 siniestros', center:'24',    data:[
          {label:'Traumatismo',  value:67},
          {label:'Corte',        value:23},
          {label:'Herida',       value: 5},
          {label:'Traum./Corte', value: 5},
        ]},
      ],
      details: [
        {
          key:'detalle-sin-jun', title:'Detalle de siniestros — Junio 2026', iconEmoji:'🦺', accent:'red', type:'table',
          topChips:[
            {label:'Fábrica',  value:'12 sin. · 126 días', tone:'red'},
            {label:'Extremas', value:'8 sin. · 62 días',  tone:'cyan'},
            {label:'Sabores',  value:'2 sin. · 12 días',  tone:'blue'},
            {label:'Staff',    value:'2 sin. · 9 días',   tone:'purple'},
          ],
          columns:[
            {key:'nombre',    label:'APELLIDO Y NOMBRE'},
            {key:'fecha',     label:'FECHA'},
            {key:'estado',    label:'ESTADO',      badge:true},
            {key:'sector',    label:'SECTOR',      badge:true},
            {key:'lesion',    label:'LESIÓN'},
            {key:'tipo',      label:'TIPO'},
            {key:'razon',     label:'RAZÓN SOCIAL'},
            {key:'gravedad',  label:'GRAVEDAD',    badge:true},
            {key:'dias',      label:'DÍAS AL CIERRE DE MES', align:'right', strong:true},
            {key:'fechaAlta', label:'FECHA DE ALTA'},
          ],
          rows:[
            {nombre:'SARASOLA ANTONELLA GISELLE',    fecha:'02/06/2026', estado:'Fin Trat.',  sector:'SABORES',  lesion:'Traumatismo',  tipo:'In Itinere', razon:'S/D',                        gravedad:'S/D',      dias:'10', fechaAlta:'S/D'},
            {nombre:'ROJAS ANGELES PILAR',           fecha:'05/06/2026', estado:'Fin Trat.',  sector:'EXTREMAS', lesion:'Traumatismo',  tipo:'Laboral',    razon:'S/D',                        gravedad:'S/D',      dias:'13', fechaAlta:'S/D'},
            {nombre:'SANCHEZ DAMIAN DAVID',          fecha:'06/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Traumatismo',  tipo:'Laboral',    razon:'S/D',                        gravedad:'S/D',      dias:'29', fechaAlta:'S/D'},
            {nombre:'GONZALEZ DIONISIO ROQUE MANUEL',fecha:'09/06/2026', estado:'Fin Trat.',  sector:'EXTREMAS', lesion:'Corte',        tipo:'Laboral',    razon:'S/D',                        gravedad:'S/D',      dias:'14', fechaAlta:'S/D'},
            {nombre:'CAMPOS DAIARA MORENA MARIELA',  fecha:'09/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Traum./Corte', tipo:'In Itinere', razon:'S/D',                        gravedad:'S/D',      dias:'26', fechaAlta:'S/D'},
            {nombre:'BENITEZ MARIANO',               fecha:'10/06/2026', estado:'Fin Trat.',  sector:'FÁBRICA',  lesion:'Traumatismo',  tipo:'Laboral',    razon:'S/D',                        gravedad:'S/D',      dias:'1',  fechaAlta:'S/D'},
            {nombre:'NAVARRO SANDRA BEATRIZ',        fecha:'10/06/2026', estado:'Fin Trat.',  sector:'EXTREMAS', lesion:'Traumatismo',  tipo:'Laboral',    razon:'S/D',                        gravedad:'S/D',      dias:'6',  fechaAlta:'S/D'},
            {nombre:'MAYORGA FEDERICO JOSE',         fecha:'16/06/2026', estado:'Fin Trat.',  sector:'FÁBRICA',  lesion:'Corte',        tipo:'Laboral',    razon:'S/D',                        gravedad:'S/D',      dias:'6',  fechaAlta:'S/D'},
            {nombre:'AGUILERA MILAGROS SHEILA',      fecha:'16/06/2026', estado:'Fin Trat.',  sector:'EXTREMAS', lesion:'Traumatismo',  tipo:'Laboral',    razon:'Casut Frijon Matías',        gravedad:'Leve',     dias:'10', fechaAlta:'26/06/2026'},
            {nombre:'PEREZ FERNANDO JOEL',           fecha:'17/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Traumatismo',  tipo:'Laboral',    razon:'Dick and Mack',              gravedad:'Leve',     dias:'13', fechaAlta:'06/07/2026'},
            {nombre:'FIGUEROA NAHUEL CRISTIAN',      fecha:'20/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Traumatismo',  tipo:'Laboral',    razon:'Certaldo',                   gravedad:'Leve',     dias:'10', fechaAlta:'06/07/2026'},
            {nombre:'PEDRAZA PEDRO ESTEBAN URIEL',   fecha:'20/06/2026', estado:'En Tratam.', sector:'EXTREMAS', lesion:'Traumatismo',  tipo:'Laboral',    razon:'González Miguel Ángel',      gravedad:'Leve',     dias:'10', fechaAlta:'06/07/2026'},
            {nombre:'BERON MILTON',                  fecha:'22/06/2026', estado:'En Tratam.', sector:'STAFF',    lesion:'Corte',        tipo:'Laboral',    razon:'Sancor Seguros',             gravedad:'Leve',     dias:'8',  fechaAlta:'06/07/2026'},
            {nombre:'RIVERO DAIANA DE LOS ANGELES',  fecha:'23/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Traumatismo',  tipo:'Laboral',    razon:'Sancor Seguros',             gravedad:'Leve',     dias:'7',  fechaAlta:'06/07/2026'},
            {nombre:'MONZON CARLOS MARIANO',         fecha:'26/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Traumatismo',  tipo:'In Itinere', razon:'Certaldo',                   gravedad:'S/D',      dias:'4',  fechaAlta:'06/07/2026'},
            {nombre:'CEJAS LAUTARO CHRISTOFER',      fecha:'27/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Traumatismo',  tipo:'Laboral',    razon:'Sancor Seguros',             gravedad:'Leve',     dias:'3',  fechaAlta:'06/07/2026'},
            {nombre:'LOVERA VIANA MARIA LIZ',        fecha:'28/06/2026', estado:'En Tratam.', sector:'SABORES',  lesion:'Traumatismo',  tipo:'Laboral',    razon:'Ruano Rojas Greissi',        gravedad:'Moderado', dias:'2',  fechaAlta:'06/07/2026'},
            {nombre:'LEGUIZA GERMAIN LEONEL',        fecha:'27/06/2026', estado:'En Tratam.', sector:'EXTREMAS', lesion:'Corte',        tipo:'Laboral',    razon:'Moscarella Claudio Ariel',   gravedad:'Leve',     dias:'3',  fechaAlta:'02/07/2026'},
            {nombre:'BAREIRO CANDELA ABIGAIL',       fecha:'28/06/2026', estado:'Fin Trat.',  sector:'EXTREMAS', lesion:'Traumatismo',  tipo:'Laboral',    razon:'Victorica Bárbara Alejandra',gravedad:'S/D',      dias:'2',  fechaAlta:'29/06/2026'},
            {nombre:'ESTEBAN LORA',                  fecha:'29/06/2026', estado:'Fin Trat.',  sector:'STAFF',    lesion:'Traumatismo',  tipo:'In Itinere', razon:'La Empanadería',             gravedad:'S/D',      dias:'1',  fechaAlta:'29/06/2026'},
            {nombre:'JUAREZ LUCAS EZEQUIEL',         fecha:'30/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Herida',       tipo:'Laboral',    razon:'Certaldo',                   gravedad:'Leve',     dias:'0',  fechaAlta:'06/07/2026'},
            {nombre:'RODA MAXIMILIANO',              fecha:'30/06/2026', estado:'En Tratam.', sector:'FÁBRICA',  lesion:'Corte',        tipo:'Laboral',    razon:'Sancor Seguros',             gravedad:'Leve',     dias:'0',  fechaAlta:'S/D'},
          ],
          totalRow:{ label:'TOTAL — 24 siniestros (22 cargados en detalle nominal, 2 pendientes de carga)', value:'209 días al cierre de mes' },
        },
        {
          key:'arrastre-jun', title:'Arrastre — Siniestros abiertos de meses anteriores (Jun 2026)', iconEmoji:'📦', accent:'purple', type:'table',
          topChips:[
            {label:'Casos abiertos',        value:'9',   tone:'purple'},
            {label:'Días acum. (histórico)',value:'808', tone:'amber'},
            {label:'Días arrastre a Jun',   value:'270', tone:'red'},
          ],
          columns:[
            {key:'mes',        label:'MES'},
            {key:'nombre',     label:'APELLIDO Y NOMBRE'},
            {key:'fecha',      label:'FECHA SINIESTRO'},
            {key:'estado',     label:'ESTADO',              badge:true},
            {key:'sector',     label:'SECTOR',              badge:true},
            {key:'modulo',     label:'MÓDULO / LOCAL'},
            {key:'detalle',    label:'DETALLE'},
            {key:'lesion',     label:'TIPO DE LESIÓN'},
            {key:'diasAcum',   label:'DÍAS CAÍDOS ACUM.',   align:'right'},
            {key:'diasCierre', label:'DÍAS AL CIERRE DE MES', align:'right'},
            {key:'tipo',       label:'TIPO DE SINIESTRO'},
            {key:'gravedad',   label:'GRAVEDAD',            badge:true},
          ],
          rows:[
            {mes:"Nov '25", nombre:'CORDOBA AXEL',              fecha:'24/11/2025', estado:'En Tratamiento', sector:'FÁBRICA', modulo:'Fábrica Panificados',           detalle:'Operaciones', lesion:'Corte',       diasAcum:'224', diasCierre:'30', tipo:'Laboral', gravedad:'Moderado'},
            {mes:'Febrero',  nombre:'FLORES VICTOR HUGO',        fecha:'08/02/2026', estado:'En Tratamiento', sector:'FÁBRICA', modulo:'Fábrica San Martín',            detalle:'Operaciones', lesion:'Corte',       diasAcum:'148', diasCierre:'30', tipo:'Laboral', gravedad:'Leve'},
            {mes:'Abril',    nombre:'RODRIGUEZ ARIEL MARTIN',    fecha:'21/04/2026', estado:'En tratamiento', sector:'FÁBRICA', modulo:'Fábrica San Martín Logística', detalle:'Logística',   lesion:'Traumatismo', diasAcum:'76',  diasCierre:'30', tipo:'Laboral', gravedad:'Leve'},
            {mes:'Abril',    nombre:'VERA ESCOBAR JOSE LAUTARO', fecha:'21/04/2026', estado:'En tratamiento', sector:'FÁBRICA', modulo:'Fábrica Jamón y Queso',        detalle:'Operaciones', lesion:'Amputación',  diasAcum:'76',  diasCierre:'30', tipo:'Laboral', gravedad:'Grave'},
            {mes:'Abril',    nombre:'GUZMAN BRIAN EZEQUIEL',     fecha:'25/04/2026', estado:'En Tratamiento', sector:'FÁBRICA', modulo:'Fábrica Panificado Logística', detalle:'Logística',   lesion:'Traumatismo', diasAcum:'72',  diasCierre:'30', tipo:'Laboral', gravedad:'Leve'},
            {mes:'Mayo',     nombre:'LUZ MAITENA GOMEZ',         fecha:'08/05/2026', estado:'En Tratamiento', sector:'LOCALES', modulo:'Local Sabores Laferrere 1',    detalle:'Operaciones', lesion:'Traumatismos',diasAcum:'59',  diasCierre:'30', tipo:'Laboral', gravedad:'Moderado'},
            {mes:'Mayo',     nombre:'TORRES GUSTAVO ARIEL',      fecha:'08/05/2026', estado:'En Tratamiento', sector:'FÁBRICA', modulo:'Fábrica Panificados',          detalle:'Operaciones', lesion:'Corte',       diasAcum:'59',  diasCierre:'30', tipo:'Laboral', gravedad:'Leve'},
            {mes:'Mayo',     nombre:'CHIVEL WALTER',             fecha:'15/05/2026', estado:'En Tratamiento', sector:'FÁBRICA', modulo:'Fábrica Panificados',          detalle:'Operaciones', lesion:'Amputación',  diasAcum:'52',  diasCierre:'30', tipo:'Laboral', gravedad:'Grave'},
            {mes:'Mayo',     nombre:'LAZARTE NICOLAS',           fecha:'25/05/2026', estado:'En Tratamiento', sector:'FÁBRICA', modulo:'Fábrica San Martín',            detalle:'Operaciones', lesion:'Traumatismos',diasAcum:'42',  diasCierre:'30', tipo:'Laboral', gravedad:'Leve'},
          ],
          totalRow:{ label:'TOTAL ARRASTRE — 9 casos abiertos (30 días c/u al cierre)', value:'270 días' },
        },
        arrastreCerradosJunDetail,
      ],
    },
  },

};
