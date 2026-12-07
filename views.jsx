// Panel Ejecutivo — landing page. NO data, only sector buttons.
const { useState, useEffect, useRef } = React;

// ── Tarjeta de bienvenida con clima real (Manuel Alberti, Pilar, Bs. As.) ──
const WEATHER_LAT = -34.456;
const WEATHER_LON = -58.775;

function weatherBucket(code) {
  if (code === 0) return 'clear';
  if ([1, 2, 3].includes(code)) return 'cloudy';
  if ([45, 48].includes(code)) return 'fog';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
  if ([95, 96, 99].includes(code)) return 'storm';
  return 'cloudy';
}
const WEATHER_LABELS = { clear: 'Despejado', cloudy: 'Nublado', fog: 'Niebla', rain: 'Lluvia', snow: 'Nieve', storm: 'Tormenta' };
function weatherIconName(bucket, isDay) {
  if (bucket === 'clear') return isDay ? 'sun' : 'moon';
  if (bucket === 'rain') return 'cloud-rain';
  if (bucket === 'snow') return 'cloud-snow';
  if (bucket === 'storm') return 'cloud-lightning';
  return 'cloud';
}
function greetingFor(hour) {
  if (hour < 6) return 'Buenas noches';
  if (hour < 12) return 'Buenos días';
  if (hour < 20) return 'Buenas tardes';
  return 'Buenas noches';
}

// Posiciones fijas (no random en cada render, si no "saltan" cada vez que
// se actualiza el reloj cada 30s) para las animaciones de fondo del clima.
const WX_STARS  = [{l:8,t:15,d:0},{l:20,t:45,d:0.6},{l:35,t:12,d:1.2},{l:55,t:60,d:0.3},{l:72,t:28,d:1.6},{l:88,t:50,d:0.9}];
const WX_CLOUDS = [{t:12,w:70,h:16,dur:20,delay:0,op:0.4},{t:45,w:50,h:12,dur:26,delay:-8,op:0.28},{t:65,w:85,h:18,dur:32,delay:-18,op:0.32}];
const WX_DROPS  = [{l:8,delay:0},{l:22,delay:0.3},{l:38,delay:0.1},{l:52,delay:0.5},{l:66,delay:0.2},{l:80,delay:0.45},{l:92,delay:0.35}];
const WX_FLAKES = [{l:6,delay:0,dur:5.5},{l:18,delay:1.1,dur:4.5},{l:32,delay:0.4,dur:6},{l:46,delay:2,dur:5},{l:60,delay:0.8,dur:4.8},{l:74,delay:1.6,dur:5.8},{l:88,delay:0.2,dur:5.2}];

function WeatherFx({ bucket, isDay }) {
  if (bucket === 'clear' && isDay) {
    return <div className="wx-fx"><span className="wx-sun-glow" /></div>;
  }
  if (bucket === 'clear' && !isDay) {
    return (
      <div className="wx-fx">
        {WX_STARS.map((s, i) => (
          <span key={i} className="wx-star" style={{ left: `${s.l}%`, top: `${s.t}%`, animationDelay: `${s.d}s` }} />
        ))}
      </div>
    );
  }
  if (bucket === 'cloudy' || bucket === 'fog') {
    return (
      <div className="wx-fx">
        {WX_CLOUDS.map((c, i) => (
          <span
            key={i}
            className={'wx-cloud' + (bucket === 'fog' ? ' wx-cloud-fog' : '')}
            style={{ top: `${c.t}%`, width: c.w, height: c.h, opacity: c.op, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
          />
        ))}
      </div>
    );
  }
  if (bucket === 'rain' || bucket === 'storm') {
    return (
      <div className="wx-fx">
        <span className="wx-cloud" style={{ top: '2%', left: '48%', width: 90, height: 20, opacity: 0.4 }} />
        {WX_DROPS.map((r, i) => (
          <span key={i} className="wx-drop" style={{ left: `${r.l}%`, animationDelay: `${r.delay}s` }} />
        ))}
        {bucket === 'storm' && <span className="wx-flash" />}
      </div>
    );
  }
  if (bucket === 'snow') {
    return (
      <div className="wx-fx">
        {WX_FLAKES.map((s, i) => (
          <span key={i} className="wx-flake" style={{ left: `${s.l}%`, animationDelay: `${s.delay}s, ${s.delay}s`, animationDuration: `${s.dur}s, 2.4s` }} />
        ))}
      </div>
    );
  }
  return null;
}

function WelcomeWeatherCard() {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState(null); // { bucket, tempC, isDay } | null si falla/está cargando

  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${WEATHER_LAT}&longitude=${WEATHER_LON}&current_weather=true&timezone=auto`)
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (cancelled || !data || !data.current_weather) return;
        const cw = data.current_weather;
        setWeather({
          bucket: weatherBucket(cw.weathercode),
          tempC: Math.round(cw.temperature),
          isDay: cw.is_day === 1,
        });
      })
      .catch(() => { /* sin clima disponible: se muestra el saludo igual, sin cortar la carga del panel */ });
    return () => { cancelled = true; };
  }, []);

  const hour = now.getHours();
  const isDayFallback = hour >= 6 && hour < 19;
  const isDay = weather ? weather.isDay : isDayFallback;
  const bucket = weather ? weather.bucket : 'clear';
  const timeText = now.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`panel-welcome-card wx-${bucket} ${isDay ? 'is-day' : 'is-night'}`}>
      <WeatherFx bucket={bucket} isDay={isDay} />
      <div className="panel-welcome-icon"><window.Icon name={weatherIconName(bucket, isDay)} size={24} /></div>
      <div className="panel-welcome-body">
        <div className="panel-welcome-label">Hora local</div>
        <div className="panel-welcome-greeting">{greetingFor(hour)}</div>
        <div className="panel-welcome-name">Alejandra Baltar</div>
        <div className="panel-welcome-time">
          {timeText}{weather ? ` · ${WEATHER_LABELS[weather.bucket]} · ${weather.tempC}°` : ''}
        </div>
      </div>
    </div>
  );
}

function PanelEjecutivo({ onOpen }) {
  const unidades = window.SECTORS.filter(s => s.group === 'UNIDADES');
  const gestion  = window.SECTORS.filter(s => s.group === 'GESTIÓN');
  // Fábricas va con las marcas en la grilla, pero no suma en el resumen de "ambas marcas".
  const fabricas = window.SECTORS.filter(s => s.group === 'FÁBRICAS');
  // Último mes con altas cargadas: los meses más nuevos pueden tener solo rotación.
  const altasIdx = ultimoIdxCon(m => unidades.some(s => window.SECTOR_DATA[s.id]?.[m.key]));
  const latestMonth = window.MONTHS[altasIdx];
  const prevMonth = window.MONTHS[altasIdx - 1] || null;
  const ultimoMes = window.MONTHS[window.MONTHS.length - 1];

  // Resumen combinado (ambas marcas): mismas tarjetas que cada marca.
  // "Altas" = ingresos netos de los no presentes (la gente que efectivamente entró).
  let totalAcumNetas = 0, totalNetas = 0, totalNetasPrev = 0;
  let hasResumen = false;
  unidades.forEach(s => {
    const sectorData = window.SECTOR_DATA[s.id];
    const monthData = sectorData && sectorData[latestMonth.key];
    if (!monthData) return;
    hasResumen = true;
    totalAcumNetas += altasAcumuladasNetas(sectorData, null);
    totalNetas += altasNetasMes(sectorData, latestMonth.key, null) || 0;
    if (prevMonth) totalNetasPrev += altasNetasMes(sectorData, prevMonth.key, null) || 0;
  });
  const totalNetasDelta = deltaInfo(totalNetas, prevMonth ? totalNetasPrev : null, true);

  // Altas por aperturas (ambas marcas) del mes activo y qué parte de las altas son.
  const apers = unidades.map(s => aperturasMes(s.id, latestMonth.key)).filter(Boolean);
  const totalAper = apers.length === 0 ? null : {
    n: apers.reduce((a, x) => a + x.n, 0),
    locales: apers.flatMap(x => x.locales),
    fuente: apers.some(x => x.locales.length > 0) ? 'locales' : apers.some(x => x.fuente === 'informe') ? 'informe' : 'locales',
  };
  const totalAltasBrutas = unidades.reduce((a, s) => {
    const md = window.SECTOR_DATA[s.id]?.[latestMonth.key];
    return a + (md ? sumOrPick(chartByKind(md.charts, 'gerencia-mes'), null, 'y') || 0 : 0);
  }, 0);

  // Bajas (empresa total, ambas marcas) del mes activo.
  const totalBajasMes = window.BAJAS_MENSUAL[latestMonth.key] ?? null;
  const totalBajasMesPrev = prevMonth ? (window.BAJAS_MENSUAL[prevMonth.key] ?? null) : null;
  const bajasDelta = deltaInfo(totalBajasMes, prevMonth ? totalBajasMesPrev : null, true);

  // Rotación (ambas marcas) del último mes con datos, y su variación vs. el mes anterior.
  const rotIdx = ultimoIdxCon(m => unidades.some(s => window.ROTACION?.[s.id]?.[m.key]));
  const rotMonth = window.MONTHS[rotIdx] || null;
  const rotPrevMonth = window.MONTHS[rotIdx - 1] || null;
  const rotRowsAmbas = m => m ? unidades.flatMap(s => window.ROTACION?.[s.id]?.[m.key] || []) : [];
  const rotTotal = rotacionStats(rotRowsAmbas(rotMonth), null);
  const rotTotalPrev = rotacionStats(rotRowsAmbas(rotPrevMonth), null);

  return (
    <div>
      <div className="panel-hero">
        <div className="panel-hero-brand">
          <img className="panel-hero-logo" src="assets/logo-equipo-seleccion.png" alt="Equipo de Selección" />
          <div className="panel-hero-text">
            <h1>Equipo de <span className="he-accent">Selección</span></h1>
            <p className="panel-hero-sub">Sabores Express · Extremas — datos actualizados a {mesLabelFor(ultimoMes)}</p>
          </div>
        </div>
        <WelcomeWeatherCard />
      </div>

      {hasResumen && (
        <>
          <div className="section-label" style={{ marginTop: 18 }}>Resumen general — ambas marcas</div>
          <div className="kpi-grid">
            <KpiCard kpi={{ label: 'Altas acumuladas', value: fmtInt(totalAcumNetas), delta: { dir: 'neutral', text: periodoAcumuladoTexto(latestMonth) } }} />
            <KpiCard kpi={{ label: `Altas — ${mesLabelFor(latestMonth)}`, value: fmtInt(totalNetas), delta: totalNetasDelta }} />
            <KpiCard kpi={{ label: `Bajas — ${mesLabelFor(latestMonth)}`, value: fmtInt(totalBajasMes) ?? 'S/D', delta: bajasDelta }} />
            <KpiCard kpi={{ label: `Altas por aperturas — ${mesLabelFor(latestMonth)}`, value: totalAper ? fmtInt(totalAper.n) : 'S/D', delta: aperturaDelta(totalAper, totalAltasBrutas) }} />
            {rotTotal && <KpiCard kpi={{ label: `Rotación — ${mesLabelFor(rotMonth)}`, value: fmtPct(rotTotal.rot), delta: rotDelta(rotTotal.rot, rotTotalPrev?.rot, rotPrevMonth && mesLabelFor(rotPrevMonth)) || { dir: 'neutral', text: `Dotación ${fmtInt(rotTotal.dotIni)} → ${fmtInt(rotTotal.dotFin)}` } }} />}
          </div>
        </>
      )}

      <hr className="hero-divider" />

      <div className="section-label">Unidades</div>
      <div className="sector-grid">
        {[...unidades, ...fabricas].map(s => <SectorButton key={s.id} sector={s} onOpen={onOpen} />)}
      </div>

      {gestion.length > 0 && (
        <>
          <div className="section-label">Gestión</div>
          <div className="sector-grid">
            {gestion.map(s => <SectorButton key={s.id} sector={s} onOpen={onOpen} />)}
          </div>
        </>
      )}
    </div>
  );
}
window.PanelEjecutivo = PanelEjecutivo;

function SectorButton({ sector, onOpen }) {
  const accent = window.ACCENTS[sector.accent] || window.ACCENTS.blue;
  return (
    <button
      className="sector-btn"
      style={accent}
      onClick={() => onOpen(sector.id)}
    >
      {/* Al hover/focus, este fondo con el color de la marca cubre toda la
          tarjeta, con el logo como marca de agua grande detrás del contenido. */}
      <div className="sector-btn-fill">
        {sector.logo && <img className="sector-btn-fill-logo" src={encodeURI(sector.logo)} alt="" />}
      </div>
      <div className="sector-btn-content">
        <div className="sector-btn-head">
          <div className="sector-btn-ico">
            {sector.logo
              ? <img className="sector-btn-logo" src={encodeURI(sector.logo)} alt={sector.name} />
              : <window.Icon name={sector.iconKey} size={20} />}
          </div>
        </div>
        <div>
          <div className="sector-btn-title">{sector.name}</div>
        </div>
        {sector.tags && sector.tags.length > 0 && (
          <div className="sector-btn-tags">
            {sector.tags.map((t, i) => <span key={i} className="sector-btn-tag-chip">{t}</span>)}
          </div>
        )}
        <div className="sector-btn-cta">
          <span>Ver indicadores</span>
          <window.Icon name="arrow-right" size={16} />
        </div>
      </div>
    </button>
  );
}
window.SectorButton = SectorButton;

function fmtInt(n) {
  return n == null ? null : n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Rotación = ((altas + bajas) / 2) / ((dotación inicial + final) / 2), en %.
// matchLabel null = todas las filas sumadas (total de la marca); si no, una regional.
function rotacionStats(rows, matchLabel) {
  const sel = matchLabel == null ? (rows || []) : (rows || []).filter(r => r.x === matchLabel);
  if (sel.length === 0) return null;
  const sum = k => sel.reduce((a, r) => a + r[k], 0);
  const s = { dotIni: sum('dotIni'), dotFin: sum('dotFin'), altas: sum('altas'), bajas: sum('bajas') };
  const dotProm = (s.dotIni + s.dotFin) / 2;
  s.rot = dotProm > 0 ? ((s.altas + s.bajas) / 2) / dotProm * 100 : null;
  return s;
}
// Colores fijos por gerencia (paleta validada en claro y oscuro: daltonismo, contraste
// y separación). El color sigue a la gerencia según su orden en window.GERENCIAS; "Otros" en gris.
const SERIE_COLORES = ['#3B66A8', '#B97C33', '#00918E', '#7A5BB0', '#6B8E2F'];
const COLOR_OTROS = '#8B94A3';
function colorGerencia(sectorId, label) {
  const list = window.GERENCIAS[sectorId] || [];
  const g = list.find(x => x.matchLabel === label);
  if (!g) return COLOR_OTROS;
  // Quien reemplaza a otra persona en la misma regional hereda su color.
  const idx = list.filter(x => !x.reemplaza).indexOf(raizRegional(list, g));
  return SERIE_COLORES[Math.max(idx, 0) % SERIE_COLORES.length];
}

// Una regional puede cambiar de persona: "desde" / "hasta" (clave de mes) marcan el período.
function gerenciaActivaEn(g, monthIdx) {
  const idx = k => window.MONTHS.findIndex(m => m.key === k);
  return (!g.desde || monthIdx >= idx(g.desde)) && (!g.hasta || monthIdx <= idx(g.hasta));
}
// Si la persona elegida no estaba a cargo en ese mes, se pasa a quien tenía la misma
// regional (sucesor o antecesor vía "reemplaza"); si no hay, vuelve al total.
function resolverGerencia(list, key, monthIdx) {
  if (key === 'total') return 'total';
  const g = list.find(x => x.key === key);
  if (!g) return 'total';
  if (gerenciaActivaEn(g, monthIdx)) return key;
  const vistos = new Set([key]);
  const cola = [g];
  while (cola.length) {
    const cur = cola.shift();
    const vecinos = list.filter(x => x.reemplaza === cur.key || x.key === cur.reemplaza);
    for (const v of vecinos) {
      if (vistos.has(v.key)) continue;
      if (gerenciaActivaEn(v, monthIdx)) return v.key;
      vistos.add(v.key); cola.push(v);
    }
  }
  return 'total';
}
// Primera persona de una regional (siguiendo "reemplaza" hacia atrás). Identifica a la
// regional en sí, más allá de quién esté a cargo: color, lugar en el selector, etc.
function raizRegional(list, g) {
  let cur = g;
  for (let i = 0; i < list.length && cur.reemplaza; i++) cur = list.find(x => x.key === cur.reemplaza) || cur;
  return cur;
}
// Regionales que cambiaron de persona: [{ saliente, entrante }] (entrante = quien tiene "reemplaza").
function relevosDe(sectorId) {
  const list = window.GERENCIAS[sectorId] || [];
  return list
    .filter(g => g.reemplaza && g.desde)
    .map(g => ({ saliente: list.find(x => x.key === g.reemplaza), entrante: g }))
    .filter(r => r.saliente);
}
const idxMes = key => window.MONTHS.findIndex(m => m.key === key);
const nombreCorto = label => (label === 'Otros' ? 'Otros' : label.split(' ')[0]);
const MES_LARGO = { ENE:'Enero', FEB:'Febrero', MAR:'Marzo', ABR:'Abril', MAY:'Mayo', JUN:'Junio', JUL:'Julio', AGO:'Agosto', SEP:'Septiembre', OCT:'Octubre', NOV:'Noviembre', DIC:'Diciembre' };

function fmtPct(n) {
  return n == null ? 'S/D' : `${n.toFixed(2).replace('.', ',')}%`;
}
// Variación de rotación en puntos porcentuales (sobre los valores ya redondeados
// que se muestran). Subir la rotación es mala noticia → "down"/rojo.
// dir = color (buena / mala noticia); trend = hacia dónde se movió el número (la flecha).
function rotDelta(cur, prev, refLabel) {
  if (cur == null || prev == null) return null;
  const r2 = n => Math.round(n * 100) / 100;
  const diff = r2(r2(cur) - r2(prev));
  if (diff === 0) return { dir: 'neutral', text: `Sin cambios vs. ${refLabel} (${fmtPct(prev)})` };
  return { dir: diff > 0 ? 'down' : 'up', trend: diff > 0 ? 'up' : 'down', text: `${diff > 0 ? '+' : '−'}${Math.abs(diff).toFixed(2).replace('.', ',')} pp vs. ${refLabel} (${fmtPct(prev)})` };
}
// Índice del último mes de window.MONTHS que cumple la condición (-1 si ninguno).
function ultimoIdxCon(pred) {
  for (let i = window.MONTHS.length - 1; i >= 0; i--) if (pred(window.MONTHS[i])) return i;
  return -1;
}

function chartByKind(charts, matchKind) {
  return (charts || []).find(c => c.matchKind === matchKind);
}

// Suma todos los valores de un chart (matchLabel null = "Total") o busca el
// valor de una gerencia puntual (matchLabel = su matchLabel exacto).
function sumOrPick(chart, matchLabel, valueKey) {
  if (!chart) return null;
  if (matchLabel == null) return chart.data.reduce((a, d) => a + d[valueKey], 0);
  const keyField = valueKey === 'value' ? 'label' : 'x';
  const hit = chart.data.find(d => d[keyField] === matchLabel);
  return hit ? hit[valueKey] : null;
}

// Altas netas de no presentes de un mes (null si el mes no tiene altas cargadas).
function altasNetasMes(sectorData, monthKey, matchLabel) {
  const md = sectorData[monthKey];
  if (!md) return null;
  const altas = sumOrPick(chartByKind(md.charts, 'gerencia-mes'), matchLabel, 'y');
  if (altas == null) return null;
  return altas - (sumOrPick(chartByKind(md.charts, 'no-presentes-gerencia'), matchLabel, 'y') || 0);
}
// Altas netas de no presentes de un mes, por gerencia: { 'Facundo Aramburo': 36, ... }.
function altasNetasPorGerencia(md) {
  const np = chartByKind(md.charts, 'no-presentes-gerencia');
  const out = {};
  chartByKind(md.charts, 'gerencia-mes').data.forEach(d => {
    out[d.x] = d.y - ((np && np.data.find(x => x.x === d.x)?.y) || 0);
  });
  return out;
}
// Las "Altas acumuladas" cuentan desde este mes hasta el último cargado.
const INICIO_ACUMULADO = 'ene26';
// Altas acumuladas netas de no presentes, desde INICIO_ACUMULADO hasta el último mes cargado.
function altasAcumuladasNetas(sectorData, matchLabel) {
  const desde = window.MONTHS.findIndex(m => m.key === INICIO_ACUMULADO);
  return window.MONTHS.slice(desde).reduce((a, m) => a + (altasNetasMes(sectorData, m.key, matchLabel) || 0), 0);
}

// Construye el set de estadísticas (para el Total del sector si matchLabel es
// null, o para una gerencia puntual) a partir de los charts del mes activo y
// del mes anterior — todo calculado en vivo, nada queda "pisado" al cambiar de mes.
function buildStat(sectorData, monthKey, prevMonthKey, matchLabel) {
  const data = sectorData[monthKey];
  const prevData = prevMonthKey ? sectorData[prevMonthKey] : null;
  const altasMes = sumOrPick(chartByKind(data.charts, 'gerencia-mes'), matchLabel, 'y');
  const altasMesPrev = prevData ? sumOrPick(chartByKind(prevData.charts, 'gerencia-mes'), matchLabel, 'y') : null;
  const noPresentes = sumOrPick(chartByKind(data.charts, 'no-presentes-gerencia'), matchLabel, 'y');
  const noPresentesPrev = prevData ? sumOrPick(chartByKind(prevData.charts, 'no-presentes-gerencia'), matchLabel, 'y') : null;
  return { altasMes, altasMesPrev, noPresentes, noPresentesPrev };
}

// Texto + dirección de la variación vs. una referencia con nombre propio
// (por defecto "mes ant."; en la comparación de meses se pasa el mes puntual,
// porque ahí la referencia no siempre es el mes calendario anterior).
// invert:true = un aumento es una mala noticia (ej. no presentes) → se pinta como "down"/rojo.
function deltaInfo(cur, prev, invert, refLabel) {
  const ref = refLabel || 'mes ant.';
  if (cur == null) return null;
  if (prev == null) return { dir: 'neutral', text: `Sin dato de ${ref}` };
  const diff = cur - prev;
  if (diff === 0) return { dir: 'neutral', text: `Sin cambios vs. ${ref} (${fmtInt(prev)})` };
  const isMore = diff > 0;
  const dir = invert ? (isMore ? 'down' : 'up') : (isMore ? 'up' : 'down');
  return { dir, trend: isMore ? 'up' : 'down', text: `${isMore ? '+' : '−'}${fmtInt(Math.abs(diff))} vs. ${ref} (${fmtInt(prev)})` };
}

function GerenciaPicker({ items, gerencias, selectedKey, onSelect }) {
  return (
    <div className="gerencia-picker">
      {items.map(g => (
        <GerenciaPickerBtn
          key={g.isTotal ? g.key : raizRegional(gerencias, g).key}
          g={g}
          active={selectedKey === g.key}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

// La key del botón es la regional, no la persona: al pasar a un mes en que la regional
// cambió de manos, el mismo botón gira la foto de quien se va a quien asume.
function GerenciaPickerBtn({ g, active, onSelect }) {
  const prevRef = useRef(g);
  const [saliente, setSaliente] = useState(null);
  // useLayoutEffect: la foto vieja tiene que estar antes del primer pintado, si no parpadea.
  React.useLayoutEffect(() => {
    const prev = prevRef.current;
    prevRef.current = g;
    if (prev.key === g.key) return;
    setSaliente(prev);
    const t = setTimeout(() => setSaliente(null), 1200);
    return () => clearTimeout(t);
  }, [g.key]);
  const periodo = g.desde ? `Desde ${mesLabelFor(window.MONTHS[idxMes(g.desde)])}`
    : g.hasta ? `Hasta ${mesLabelFor(window.MONTHS[idxMes(g.hasta)])}` : null;
  return (
    <button
      className={'gerencia-btn' + (active ? ' active' : '') + (g.isTotal ? ' is-total' : '') + (saliente ? ' is-relevo' : '')}
      onClick={() => onSelect(g.key)}
    >
      <span className={'gerencia-btn-photo' + (g.isTotal ? ' is-logo' : '')}>
        {saliente && <img key={saliente.key} className="relevo-out" src={encodeURI(saliente.photo)} alt="" />}
        <img key={g.key} className={saliente ? 'relevo-in' : ''} src={encodeURI(g.photo)} alt={g.name} />
      </span>
      <span key={g.key} className={'gerencia-btn-name' + (saliente ? ' relevo-text' : '')}>{g.name}</span>
      {periodo && <span key={'p' + g.key} className={'gerencia-btn-chip' + (g.desde ? ' is-desde' : '') + (saliente ? ' relevo-text' : '')}>{periodo}</span>}
    </button>
  );
}

// ============ Relevo de regional ============
// Cuando una regional cambia de persona (ej. Ivo Pisaniello → Sebastián Calderón desde
// Ago 2026) muestra el pase: quién la tenía, quién asume, desde cuándo y con qué números.
// La "posta" viaja hacia quien está a cargo en el mes elegido; tocar a cada uno lleva a
// su mes (el último de quien se va, el primero de quien asume).
function RelevoBanner({ sector, sectorData, relevo, monthIdx, onVer }) {
  const { saliente: a, entrante: b } = relevo;
  const iDesde = idxMes(b.desde);
  const iHasta = a.hasta ? idxMes(a.hasta) : iDesde - 1;
  const mHasta = window.MONTHS[iHasta], mDesde = window.MONTHS[iDesde];
  const destino = monthIdx >= iDesde ? 1 : 0;
  // Arranca en quien se va y se desliza después de montarse, así se ve el pase.
  const [pos, setPos] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setPos(destino), 180);
    return () => clearTimeout(t);
  }, [destino]);

  const rot = (m, g) => rotacionStats(window.ROTACION?.[sector.id]?.[m.key], g.matchLabel);
  const rotA = rot(mHasta, a), rotB = rot(mDesde, b);
  const nodo = (g, m, r, lado, on) => (
    <button className={'relevo-node relevo-node--' + lado + (on ? ' is-on' : '')}
      onClick={() => onVer(g.key, lado === 'a' ? iHasta : iDesde)}
      title={`Ver ${g.name} en ${mesLabelFor(m)}`}>
      <img className="relevo-photo" src={encodeURI(g.photo)} alt="" />
      <span className="relevo-info">
        <span className="relevo-tag">{lado === 'a' ? 'Hasta' : 'Desde'} {mesLabelFor(m)}</span>
        <span className="relevo-name">{g.name}</span>
        <span className="relevo-stats">
          Altas acum. <strong>{fmtInt(altasAcumuladasNetas(sectorData, g.matchLabel))}</strong>
          {r && <> · Rot. {MES_SHORT_CAP[m.short]} <strong>{fmtPct(r.rot)}</strong></>}
        </span>
      </span>
    </button>
  );

  return (
    <div className="relevo" role="group" aria-label={`Cambio de regional: ${b.name} reemplaza a ${a.name} desde ${mesLabelFor(mDesde)}`}>
      {nodo(a, mHasta, rotA, 'a', pos === 0)}
      <div className="relevo-mid">
        <div className="relevo-title">Cambio de regional</div>
        <div className="relevo-track" aria-hidden="true">
          <span className="relevo-line" />
          <span className="relevo-baton" style={{ left: `${pos * 100}%` }} />
        </div>
        <div className="relevo-when">
          {mesLabelFor(mDesde)}{rotB ? <> · recibe <strong>{fmtInt(rotB.dotIni)}</strong> personas</> : null}
        </div>
      </div>
      {nodo(b, mDesde, rotB, 'b', pos === 1)}
    </div>
  );
}

// ============ Visor de gráficos ============
// Un gráfico (o par de gráficos) por vez, con pestañas, flechas a los costados,
// teclado (← →) y deslizamiento en el celular. Cada uno entra deslizándose desde el
// lado hacia el que se avanza, y sus gráficos se animan al aparecer.
// slides: [{ key, label, render }]. Recuerda la pestaña elegida al cambiar de mes/gerencia.
function ChartDeck({ slides }) {
  const [selKey, setSelKey] = useState(slides[0]?.key);
  const [dir, setDir] = useState(1);
  const touchX = useRef(null);
  const n = slides.length;
  const found = slides.findIndex(s => s.key === selKey);
  const cur = found >= 0 ? found : 0;
  function go(to) {
    if (to < 0 || to >= n || to === cur) return;
    setDir(to > cur ? 1 : -1);
    setSelKey(slides[to].key);
  }
  useEffect(() => {
    function onKey(e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') go(cur + 1);
      else if (e.key === 'ArrowLeft') go(cur - 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cur, n]);
  if (n === 0) return null;
  const slide = slides[cur];
  return (
    <div className="deck">
      <div className="deck-tabs" role="tablist" aria-label="Gráficos">
        {slides.map((s, i) => (
          <button key={s.key} role="tab" aria-selected={i === cur} className={'deck-tab' + (i === cur ? ' active' : '')} onClick={() => go(i)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="deck-stage"
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 60) go(cur + (dx < 0 ? 1 : -1));
        }}
      >
        <button className="deck-arrow prev" onClick={() => go(cur - 1)} disabled={cur === 0} aria-label="Gráfico anterior">
          <window.Icon name="arrow-left" size={20} />
        </button>
        <div className="deck-viewport">
          <div key={slide.key} className={'deck-slide ' + (dir > 0 ? 'from-right' : 'from-left')} role="tabpanel" aria-label={slide.label}>
            {slide.render()}
          </div>
        </div>
        <button className="deck-arrow next" onClick={() => go(cur + 1)} disabled={cur === n - 1} aria-label="Gráfico siguiente">
          <window.Icon name="arrow-right" size={20} />
        </button>
      </div>
      <div className="deck-foot">
        {slides.map((s, i) => (
          <button key={s.key} className={'deck-dot' + (i === cur ? ' active' : '')} onClick={() => go(i)} aria-label={s.label} />
        ))}
        <span className="deck-count">{cur + 1} / {n}</span>
      </div>
    </div>
  );
}

// Colores para distinguir hasta 4 meses en modo comparación (barras agrupadas,
// línea de Altas por mes, insignias de la tira de meses).
const COMPARE_COLORS = ['#1D3860', '#1F7A85', '#8B96A6', '#55606E'];
const MAX_COMPARE_MONTHS = 4;

// Tira de meses con scroll horizontal (el rango real son 15 meses) —
// centra automáticamente el mes activo al montar o cambiar de mes.
// En modo comparación permite tildar hasta MAX_COMPARE_MONTHS meses a la vez
// (ej. Mayo 2025 vs Mayo 2026) en vez de un solo mes.
function MonthStrip({ monthIdx, onMonthChange, compareMode, onToggleCompareMode, compareMonthIdxs, onToggleCompareMonth }) {
  const activeRef = useRef(null);
  useEffect(() => {
    if (!compareMode) activeRef.current?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [monthIdx, compareMode]);

  return (
    <div>
      <div className="month-strip-toolbar">
        <button
          className={'compare-toggle' + (compareMode ? ' active' : '')}
          onClick={onToggleCompareMode}
        >
          <window.Icon name="grid" size={13} />
          {compareMode ? 'Comparando meses' : 'Comparar meses'}
        </button>
        {compareMode && (
          <span className="compare-hint">
            {compareMonthIdxs.length === 0
              ? `Elegí hasta ${MAX_COMPARE_MONTHS} meses (ej. Mayo 2025 vs Mayo 2026)`
              : `${compareMonthIdxs.length}/${MAX_COMPARE_MONTHS} elegidos`}
          </span>
        )}
      </div>
      <div className="month-strip">
        {window.MONTHS.map((m, i) => {
          const compareOrder = compareMode ? compareMonthIdxs.indexOf(i) : -1;
          const isCompareActive = compareOrder !== -1;
          const isActive = compareMode ? isCompareActive : i === monthIdx;
          return (
            <button
              key={m.key}
              ref={!compareMode && i === monthIdx ? activeRef : null}
              className={'month-tab' + (isActive ? ' active' : '')}
              style={isCompareActive ? { background: COMPARE_COLORS[compareOrder], color: 'white' } : undefined}
              onClick={() => compareMode ? onToggleCompareMonth(i) : onMonthChange(i)}
            >
              {isCompareActive && <span className="month-tab-badge">{compareOrder + 1}</span>}
              <div className="month-tab-name">{m.short}</div>
              <div className="month-tab-year" style={isCompareActive ? { color: 'rgba(255,255,255,0.85)' } : undefined}>{m.year}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Top 5 (zonales o locales) sumando uno o varios meses: para comparar se suma el
// desglose COMPLETO de cada mes elegido antes de recortar a 5 — sumar listas ya
// truncadas a 5 subestimaría a quienes quedaron justo afuera.
// source: window.ZONALES_FULL o window.LOCALES_FULL.
function computeTop5(source, sectorId, monthKeys, bucketKey) {
  const totals = {};
  monthKeys.forEach(mk => {
    const arr = source?.[sectorId]?.[mk]?.[bucketKey] || [];
    arr.forEach(({ x, y }) => { totals[x] = (totals[x] || 0) + y; });
  });
  return Object.entries(totals)
    .map(([x, y]) => ({ x, y }))
    .sort((a, b) => b.y - a.y)
    .slice(0, 5);
}

// ============ Altas por aperturas ============
// Se cuentan las altas de los locales cargados con el prefijo "Aper" (ej. "Aper Parana").
// Si un mes no tiene locales "Aper" pero sí el total del informe YTD (window.APERTURAS),
// se usa ese total — solo para la marca completa, sin detalle por local.
// bucket: 'total' o el matchLabel de una gerencia. null = mes sin locales cargados.
const ES_APERTURA = /^aper/i;
function aperturasMes(sectorId, monthKey, bucket = 'total') {
  const porLocal = window.LOCALES_FULL?.[sectorId]?.[monthKey];
  if (!porLocal) return null;
  const locales = (porLocal[bucket] || []).filter(d => ES_APERTURA.test(d.x)).sort((a, b) => b.y - a.y);
  if (locales.length > 0) return { n: locales.reduce((a, d) => a + d.y, 0), locales, fuente: 'locales' };
  const informe = bucket === 'total' ? window.APERTURAS?.[sectorId]?.[monthKey] : null;
  if (informe != null) return { n: informe, locales: [], fuente: 'informe' };
  return { n: 0, locales: [], fuente: 'locales' };
}
// Suma de varios meses (comparación): total y detalle por local.
function aperturasSuma(sectorId, monthKeys, bucket = 'total') {
  const porLocal = {};
  let n = 0, hay = false, informe = false;
  monthKeys.forEach(k => {
    const a = aperturasMes(sectorId, k, bucket);
    if (!a) return;
    hay = true; n += a.n;
    if (a.fuente === 'informe') informe = true;
    a.locales.forEach(d => { porLocal[d.x] = (porLocal[d.x] || 0) + d.y; });
  });
  if (!hay) return null;
  const locales = Object.entries(porLocal).map(([x, y]) => ({ x, y })).sort((a, b) => b.y - a.y);
  return { n, locales, fuente: informe && locales.length === 0 ? 'informe' : 'locales' };
}
// Texto de la tarjeta: cuántas aperturas y qué parte de las altas (brutas) del mes son.
function aperturaDelta(a, altasMes) {
  if (!a) return { dir: 'neutral', text: 'Sin datos de altas cargados' };
  if (a.n === 0) return { dir: 'neutral', text: 'Sin aperturas en el mes' };
  const pct = altasMes ? ` · ${Math.round(a.n / altasMes * 100)}% de las altas` : '';
  if (a.fuente === 'informe') return { dir: 'neutral', text: `Total del informe YTD${pct}` };
  return { dir: 'neutral', text: `${a.locales.length} ${a.locales.length === 1 ? 'apertura' : 'aperturas'}${pct}` };
}

const MES_SHORT_CAP = { ENE:'Ene', FEB:'Feb', MAR:'Mar', ABR:'Abr', MAY:'May', JUN:'Jun', JUL:'Jul', AGO:'Ago', SEP:'Sep', OCT:'Oct', NOV:'Nov', DIC:'Dic' };
function mesShortXY(m) {
  return `${MES_SHORT_CAP[m.short]} ${String(m.year).slice(2)}`;
}
// Serie mensual de "Altas por mes" (solo los que se presentaron: ingresos − no presentes)
// de la marca (matchLabel null) o de UNA gerencia puntual.
function monthlySeriesFor(sectorData, matchLabel) {
  return window.MONTHS.filter(m => sectorData[m.key]).map(m => ({ x: mesShortXY(m), y: altasNetasMes(sectorData, m.key, matchLabel) ?? 0 }));
}

function mesLabelFor(m) {
  return `${m.short.charAt(0)}${m.short.slice(1).toLowerCase()} ${m.year}`;
}
// Texto de contexto para "Altas acumuladas": cuántos meses se están sumando y qué rango
// (desde INICIO_ACUMULADO hasta "last", el último mes con datos cargados).
function periodoAcumuladoTexto(last) {
  const desde = window.MONTHS.findIndex(m => m.key === INICIO_ACUMULADO);
  return `${mesLabelFor(window.MONTHS[desde])} – ${mesLabelFor(last)} · ${window.MONTHS.indexOf(last) - desde + 1} meses`;
}

// Gráficos que ya no se muestran. Sus datos se mantienen porque alimentan las
// tarjetas (altas / no presentes del mes, altas acumuladas), el resumen general,
// la comparación de meses, "Altas por mes" por gerencia y el panel YTD.
const CHARTS_OCULTOS = ['gerencia-mes', 'no-presentes-gerencia', 'gerencia-total'];

// ============ Panel "MARCA · YTD" (réplica de la referencia) ============
// Torta de altas del año en curso por gerencia + altas presentes vs. bajas del mes.
function YtdPanel({ sector, sectorData, monthIdx, matchLabel, selectedName, onSelect }) {
  const active = window.MONTHS[monthIdx];
  const ytd = window.MONTHS.filter((m, i) => i <= monthIdx && m.year === active.year && sectorData[m.key]);
  if (ytd.length === 0) return null;
  const totals = {};
  ytd.forEach(m => Object.entries(altasNetasPorGerencia(sectorData[m.key])).forEach(([l, v]) => { totals[l] = (totals[l] || 0) + v; }));
  const order = [...(window.GERENCIAS[sector.id] || []).map(g => g.matchLabel), 'Otros'];
  const pie = order.filter(l => totals[l] > 0).map(l => ({ label: l, short: nombreCorto(l), value: totals[l], color: colorGerencia(sector.id, l) }));
  const totalYtd = pie.reduce((a, d) => a + d.value, 0);
  const rango = `${mesLabelFor(ytd[0])} – ${mesLabelFor(ytd[ytd.length - 1])}`;

  // Mes activo: altas presentes (ingresos − no presentes) vs. bajas (tabla de rotación).
  const md = sectorData[active.key];
  const altasMes = md ? sumOrPick(chartByKind(md.charts, 'gerencia-mes'), matchLabel, 'y') : null;
  const npMes = md ? sumOrPick(chartByKind(md.charts, 'no-presentes-gerencia'), matchLabel, 'y') : null;
  const presentes = altasMes != null ? altasMes - (npMes || 0) : null;
  const rot = rotacionStats(window.ROTACION?.[sector.id]?.[active.key], matchLabel);
  const bajas = rot ? rot.bajas : null;
  const hayPill = presentes != null && bajas != null && presentes + bajas > 0;
  const prev = window.MONTHS[monthIdx - 1];
  const aperturas = [active, prev].filter(Boolean)
    .map(m => ({ m, n: aperturasMes(sector.id, m.key, matchLabel ?? 'total')?.n })).filter(a => a.n > 0);

  return (
    <div className="chart-card viz-panel">
      <div className="viz-title">{sector.name.split(' ')[0]} · YTD</div>
      <div className="viz-panel-sub">
        Altas presentes {rango} · {fmtInt(totalYtd)}{matchLabel ? ` · ${selectedName}: ${fmtInt(totals[matchLabel] || 0)}` : ''}
      </div>
      <div className="ytd-body">
        <window.PieChart data={pie} activeLabel={matchLabel ?? undefined} onSelect={onSelect} />
        <div className="ytd-side">
          {hayPill && <window.PeopleRow total={6} filled={Math.round(presentes / (presentes + bajas) * 6)} color="var(--viz-pill-a)" empty="var(--viz-pill-b-icon)" />}
          {aperturas.length > 0 && (
            <div className="ytd-aper">
              {aperturas.map(a => <div key={a.m.key}>Ingresos por aperturas {mesLabelFor(a.m)} — <strong>{a.n}</strong></div>)}
            </div>
          )}
          {hayPill ? (
            <div className="viz-pill" title={`${mesLabelFor(active)}: ${presentes} altas presentes · ${bajas} bajas`}>
              <div className="viz-pill-a" style={{ flexGrow: presentes }}>Altas {fmtInt(presentes)}</div>
              <div className="viz-pill-b" style={{ flexGrow: bajas }}>Bajas {fmtInt(bajas)}</div>
            </div>
          ) : presentes != null ? (
            <div className="ytd-aper">Altas presentes {mesLabelFor(active)} — <strong>{fmtInt(presentes)}</strong></div>
          ) : null}
          <div className="ytd-foot">
            {mesLabelFor(active)}{hayPill ? ' · Altas = ingresos que se presentaron · Bajas = egresos del mes' : ' · sin bajas por gerencia cargadas para este mes'}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ Panel "ROTACIÓN · MES" (réplica de la referencia) ============
function RotacionPanel({ sector, monthIdx, matchLabel, selectedName, onSelect }) {
  const m = window.MONTHS[monthIdx];
  const rows = window.ROTACION?.[sector.id]?.[m.key];
  if (!rows) return null;
  const prevM = window.MONTHS[monthIdx - 1] || null;
  const prevRows = prevM ? window.ROTACION?.[sector.id]?.[prevM.key] : null;
  const scope = rows.some(r => r.x === matchLabel) ? matchLabel : null;
  const cur = rotacionStats(rows, scope);
  const prev = prevRows ? rotacionStats(prevRows, scope) : null;
  const r2 = n => Math.round(n * 100) / 100;
  const diff = prev ? r2(r2(cur.rot) - r2(prev.rot)) : null;
  const bars = rows.map(r => {
    const p = prevRows?.find(q => q.x === r.x);
    return { label: r.x, short: nombreCorto(r.x), rot: rotacionStats([r], null).rot, prevRot: p ? rotacionStats([p], null).rot : null, dotIni: r.dotIni, dotFin: r.dotFin, altas: r.altas, bajas: r.bajas };
  }).sort((a, b) => b.rot - a.rot);

  return (
    <div className="chart-card chart-card--wide viz-panel">
      <div className="viz-title">Rotación · {MES_LARGO[m.short]}</div>
      <div className="viz-panel-sub">{mesLabelFor(m)} · {scope ? selectedName : `Total ${sector.name}`}</div>
      <div className="rot-body">
        <div className="rot-side">
          <div className="rot-month"><window.Icon name="users" size={20} /><span>{MES_LARGO[m.short]}</span><strong>{fmtPct(cur.rot)}</strong></div>
          {prev && (
            <div className="rot-month is-prev"><window.Icon name="users" size={18} /><span>{MES_LARGO[prevM.short]}</span><strong>{fmtPct(prev.rot)}</strong></div>
          )}
          {diff != null && (
            <div className={'rot-delta ' + (diff > 0 ? 'bad' : diff < 0 ? 'good' : '')}>
              {diff !== 0 && <window.TrendArrow dir={diff > 0 ? 'up' : 'down'} />}
              {diff === 0 ? 'Sin cambios' : `${diff > 0 ? '+' : '−'}${Math.abs(diff).toFixed(2).replace('.', ',')} pp`} vs. {MES_LARGO[prevM.short].toLowerCase()}
            </div>
          )}
          <window.PeopleRow total={6} filled={6} color="var(--viz-people)" />
          <div className="rot-dot">Dotación total — <strong>{fmtInt(cur.dotFin)}</strong></div>
        </div>
        <window.RotacionBars rows={bars} activeLabel={scope ?? undefined} onSelect={onSelect}
          mesLabel={mesLabelFor(m)} prevLabel={prevM ? mesLabelFor(prevM) : ''} fmtPct={fmtPct} />
      </div>
      <div className="viz-legend-note">
        Barra y número arriba: {mesLabelFor(m)}{prevRows ? ` · número dentro de la barra: ${mesLabelFor(prevM)}` : ''} · abajo: dotación final de la región · tocá una barra para ver esa gerencia
      </div>
    </div>
  );
}

// ============ Panel "ROTACIÓN ANUAL": rotación mes a mes de cada gerencia + total ============
// Una línea por regional (si cambió de persona, sigue la misma línea y color); el total punteado.
function RotacionAnualPanel({ sector, monthIdx, matchLabel, onSelect, onSelectAll }) {
  const list = window.GERENCIAS[sector.id] || [];
  const meses = window.MONTHS.filter((m, i) => i <= monthIdx && window.ROTACION?.[sector.id]?.[m.key]);
  // "Sin aperturas": las altas en locales nuevos ("Aper") son expansión, no reemplazo de bajas;
  // se restan de las altas antes de calcular la rotación (la dotación queda igual).
  const [sinAper, setSinAper] = useState(false);
  if (meses.length < 2) return null;
  // Altas por aperturas de una regional (label) o de la marca (null) en el mes; null = sin dato.
  // Si el mes solo tiene el total del informe YTD, no hay detalle por regional.
  const aperDe = (m, label) => {
    const tot = aperturasMes(sector.id, m.key);
    if (!tot) return null;
    if (label == null) return tot.n;
    if (tot.fuente === 'informe' && tot.n > 0) return null;
    return aperturasMes(sector.id, m.key, label)?.n ?? 0;
  };
  const rotDe = (m, rows, label) => {
    const st = rotacionStats(rows, null);
    if (!st || !sinAper) return st?.rot ?? null;
    const a = aperDe(m, label);
    if (a == null) return null;
    const dotProm = (st.dotIni + st.dotFin) / 2;
    return dotProm > 0 ? ((Math.max(0, st.altas - a) + st.bajas) / 2) / dotProm * 100 : null;
  };
  const faltaDetalle = sinAper && meses.some(m => { const t = aperturasMes(sector.id, m.key); return !t || (t.fuente === 'informe' && t.n > 0); });
  const regionalDe = label => { const g = list.find(x => x.matchLabel === label); return g ? raizRegional(list, g).key : label; };
  const byId = new Map();
  meses.forEach((m, i) => (window.ROTACION[sector.id][m.key] || []).forEach(r => {
    const id = regionalDe(r.x);
    if (!byId.has(id)) byId.set(id, { id, labels: new Set(), values: Array(meses.length).fill(null) });
    const ser = byId.get(id);
    ser.labels.add(r.x); ser.last = r.x;
    const v = rotDe(m, [r], r.x);
    ser.values[i] = v == null ? null : { v, who: r.x };
  }));
  const regs = [...byId.values()].map(x => ({ ...x, label: x.last, short: nombreCorto(x.last), color: colorGerencia(sector.id, x.last) }));
  const total = { id: 'total', isTotal: true, label: `Total ${sector.name}`, short: 'Total marca', color: null,
    values: meses.map(m => { const v = rotDe(m, window.ROTACION[sector.id][m.key], null); return v == null ? null : { v, who: `Total ${sector.name}` }; }) };
  const active = regs.find(x => x.labels.has(matchLabel));
  const xLabels = meses.map(mesShortXY);
  const tv = total.values.map((p, i) => p && { ...p, i }).filter(Boolean);
  const ult = tv.length ? tv[tv.length - 1].v : null;
  const prom = tv.length ? tv.reduce((a, p) => a + p.v, 0) / tv.length : null;
  const pico = tv.length ? tv.reduce((b, p) => (p.v > b.v ? p : b)).i : 0;
  const aperMes = meses.map(m => aperDe(m, null));
  // Tabla: rotación de cada regional por mes + promedio del período.
  const promDe = ser => { const v = ser.values.filter(Boolean).map(p => p.v); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const filas = [...regs].sort((a, b) => (promDe(b) ?? 0) - (promDe(a) ?? 0));

  return (
    <div className="chart-card chart-card--wide viz-panel">
      <div className="viz-title">Rotación · {meses.length} meses</div>
      <div className="viz-panel-sub">{mesLabelFor(meses[0])} – {mesLabelFor(meses[meses.length - 1])} · {sector.name} por gerencia</div>
      <div className="rotan-toggle" role="group" aria-label="Altas por aperturas">
        <button type="button" className={'rotan-chip' + (!sinAper ? ' is-active' : '')} aria-pressed={!sinAper} onClick={() => setSinAper(false)}>Con aperturas</button>
        <button type="button" className={'rotan-chip' + (sinAper ? ' is-active' : '')} aria-pressed={sinAper} onClick={() => setSinAper(true)}>Sin aperturas (solo reemplazo)</button>
      </div>
      <div className="rotan-kpis">
        <div><span>Último mes</span><strong>{fmtPct(ult)}</strong></div>
        <div><span>Promedio del período</span><strong>{fmtPct(prom)}</strong></div>
        <div><span>Pico</span><strong>{fmtPct(total.values[pico]?.v)}</strong><em>{xLabels[pico]}</em></div>
      </div>
      <window.RotacionLines series={[...regs, total]} xLabels={xLabels} activeId={active?.id} fmtPct={fmtPct}
        onSelect={ser => onSelect(ser.last)} />
      <div className="rotan-legend">
        <button type="button" className={'rotan-chip' + (!active ? ' is-active' : '')} onClick={onSelectAll}>Todos los regionales</button>
        {regs.map(r => (
          <button key={r.id} type="button" className={'rotan-chip' + (active?.id === r.id ? ' is-active' : '')}
            onClick={() => onSelect(r.last)}>
            <span className="rotan-dot" style={{ background: r.color }} />{r.labels.size > 1 ? [...r.labels].map(nombreCorto).join(' → ') : r.short}
          </button>
        ))}
        <span className="rotan-chip is-total"><span className="rotan-dash" />Total {sector.name} (todas las regionales)</span>
      </div>
      <div className="rotan-table-wrap">
        <table className="rotan-table">
          <thead><tr><th>Gerencia</th>{xLabels.map(l => <th key={l}>{l}</th>)}<th>Prom.</th></tr></thead>
          <tbody>
            {filas.map(r => (
              <tr key={r.id} className={active?.id === r.id ? 'is-active' : ''} onClick={() => onSelect(r.last)}>
                <td><span className="rotan-dot" style={{ background: r.color }} />{r.short}</td>
                {r.values.map((p, i) => {
                  const prev = i > 0 ? r.values[i - 1] : null;
                  const cls = p && prev ? (Math.round(p.v * 100) > Math.round(prev.v * 100) ? 'up' : Math.round(p.v * 100) < Math.round(prev.v * 100) ? 'down' : '') : '';
                  return <td key={i} className={cls} title={p ? p.who : ''}>{p ? fmtPct(p.v).replace('%', '') : '—'}</td>;
                })}
                <td><strong>{fmtPct(promDe(r)).replace('%', '')}</strong></td>
              </tr>
            ))}
            <tr className="is-total">
              <td>Total {sector.name}</td>{total.values.map((p, i) => <td key={i}>{p ? fmtPct(p.v).replace('%', '') : '—'}</td>)}<td><strong>{fmtPct(prom).replace('%', '')}</strong></td>
            </tr>
            <tr className="is-aper">
              <td>Altas por aperturas</td>{aperMes.map((n, i) => <td key={i}>{n == null ? '—' : fmtInt(n)}</td>)}<td>Σ {fmtInt(aperMes.reduce((a, n) => a + (n || 0), 0))}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="viz-legend-note">Rotación mensual en % · línea punteada: total de la marca, suma de todas las regionales · rojo: subió vs. mes anterior · verde: bajó · tocá una gerencia para resaltarla
        {sinAper && <><br />Sin aperturas: a las altas del mes se les restan las de locales nuevos ("Aper"), que no reemplazan bajas; la dotación no cambia.{faltaDetalle ? ' "—": mes sin detalle de aperturas por regional.' : ''}</>}
      </div>
    </div>
  );
}

// ============ Sector detail view ============
function SectorView({ sector, monthIdx, onMonthChange }) {
  const accent = window.ACCENTS[sector.accent] || window.ACCENTS.blue;
  const sectorData = window.SECTOR_DATA[sector.id];
  const gerencias = window.GERENCIAS[sector.id] || [];
  const totalEntry = { key: 'total', isTotal: true, name: `Total ${sector.name}`, role: 'Todas las gerencias', photo: sector.logo };
  const [selectedGerenciaKey, setSelectedGerenciaKey] = useState('total');
  // Hacia dónde se movió la selección en el selector (1 = a la derecha): la tarjeta de la
  // gerencia entra deslizándose desde ese lado.
  const [selDir, setSelDir] = useState(1);

  // ── Comparación de varios meses (ej. Mayo 2025 vs Mayo 2026) ──
  const [compareMode, setCompareMode] = useState(false);
  const [compareMonthIdxs, setCompareMonthIdxs] = useState([]);
  function toggleCompareMode() {
    setCompareMode(m => {
      const next = !m;
      setCompareMonthIdxs(next ? [monthIdx] : []);
      return next;
    });
  }
  function toggleCompareMonth(i) {
    setCompareMonthIdxs(prev => {
      if (prev.includes(i)) return prev.filter(x => x !== i);
      if (prev.length >= MAX_COMPARE_MONTHS) return prev;
      return [...prev, i];
    });
  }
  const sortedCompareIdxs = [...compareMonthIdxs].sort((a, b) => a - b);
  const isComparing = compareMode && sortedCompareIdxs.length >= 2;
  // Mientras se está eligiendo (compareMode con 0-1 meses), se sigue mostrando
  // el último mes tildado como referencia para no dejar la pantalla vacía.
  const effectiveMonthIdx = compareMode && sortedCompareIdxs.length > 0
    ? sortedCompareIdxs[sortedCompareIdxs.length - 1]
    : monthIdx;
  const activeMonth = window.MONTHS[effectiveMonthIdx];

  // Gerencias a cargo en el mes activo (ej. Ivo Pisaniello hasta Jul 2026, Sebastián Calderón desde Ago 2026).
  const gerenciasMes = gerencias.filter(g => gerenciaActivaEn(g, effectiveMonthIdx));
  const pickerItems = gerenciasMes.length > 0 ? [totalEntry, ...gerenciasMes] : [];
  const resolvedKey = resolverGerencia(gerencias, selectedGerenciaKey, effectiveMonthIdx);
  const selectedGerencia = pickerItems.find(g => g.key === resolvedKey) || totalEntry;
  function elegirGerencia(key) {
    const desde = pickerItems.findIndex(g => g.key === resolvedKey);
    const hacia = pickerItems.findIndex(g => g.key === key);
    if (desde >= 0 && hacia >= 0 && hacia !== desde) setSelDir(hacia > desde ? 1 : -1);
    setSelectedGerenciaKey(key);
  }
  // Click en una porción / barra: elige esa gerencia (o vuelve al total si ya estaba elegida).
  function selectByLabel(label) {
    const g = gerencias.find(x => x.matchLabel === label);
    if (g) elegirGerencia(g.key === resolvedKey ? 'total' : g.key);
  }
  const isTotalSelected = selectedGerencia.isTotal;
  const matchLabel = isTotalSelected ? null : selectedGerencia.matchLabel;

  // Cambio de regional: la tarjeta se ve solo con quien asumió la regional elegido
  // (ej. Sebastián Calderón); al elegirlo, la posta viaja desde quien la tenía.
  const relevos = isComparing ? [] : relevosDe(sector.id).filter(r => resolvedKey === r.entrante.key);
  function verRelevo(key, idx) {
    if (compareMode) { setCompareMode(false); setCompareMonthIdxs([]); }
    elegirGerencia(key);
    onMonthChange(idx);
  }

  // Busca datos del mes activo; si no existe, toma el último mes disponible
  const monthKeys = Object.keys(sectorData);
  const data = sectorData[activeMonth.key] || sectorData[monthKeys[monthKeys.length - 1]];
  const prevMonth = effectiveMonthIdx > 0 ? window.MONTHS[effectiveMonthIdx - 1] : null;
  // Meses con solo rotación cargada (sin altas): las tarjetas de altas quedan en S/D.
  const hasAltasMes = !!sectorData[activeMonth.key];
  const lastAltasMonth = window.MONTHS[ultimoIdxCon(m => sectorData[m.key])];
  const stat = hasAltasMes
    ? buildStat(sectorData, activeMonth.key, prevMonth && sectorData[prevMonth.key] ? prevMonth.key : null, matchLabel)
    : { altasMes: null, altasMesPrev: null, noPresentes: null, noPresentesPrev: null };
  const mesLabel = mesLabelFor(activeMonth);

  // "Altas" = ingresos del mes netos de los no presentes (la gente que efectivamente entró).
  const altasNetas = (stat.altasMes != null && stat.noPresentes != null) ? stat.altasMes - stat.noPresentes : null;
  const altasNetasPrev = (stat.altasMesPrev != null && stat.noPresentesPrev != null) ? stat.altasMesPrev - stat.noPresentesPrev : null;
  const altasNetasDelta = deltaInfo(altasNetas, altasNetasPrev, true);

  // Bajas y rotación del mes (tablas de rotación; solo meses cargados en window.ROTACION).
  const rotMes = rotacionStats(window.ROTACION?.[sector.id]?.[activeMonth.key], matchLabel);
  const rotPrevMes = prevMonth ? rotacionStats(window.ROTACION?.[sector.id]?.[prevMonth.key], matchLabel) : null;
  const sinRotacion = { dir: 'neutral', text: 'Sin datos de rotación para este mes' };

  // Altas por aperturas (locales "Aper") del mes y su serie mensual, de la marca o de la gerencia elegida.
  const bucketAper = isTotalSelected ? 'total' : selectedGerencia.matchLabel;
  const aperMes = aperturasMes(sector.id, activeMonth.key, bucketAper);
  const mesesLocales = window.MONTHS.filter(m => window.LOCALES_FULL?.[sector.id]?.[m.key]);
  const serieAper = mesesLocales.map(m => ({ x: mesShortXY(m), y: aperturasMes(sector.id, m.key, bucketAper).n }));
  const marcaTieneAper = mesesLocales.some(m => aperturasMes(sector.id, m.key).n > 0);

  const visibleCharts = data.charts.filter(c => !CHARTS_OCULTOS.includes(c.matchKind));

  // Datos por columna cuando se está comparando
  const compareStats = isComparing ? sortedCompareIdxs.map(idx => {
    const m = window.MONTHS[idx];
    const mData = sectorData[m.key];
    const s = mData ? buildStat(sectorData, m.key, null, matchLabel) : { altasMes: null, noPresentes: null };
    const netas = s.altasMes != null && s.noPresentes != null ? s.altasMes - s.noPresentes : null;
    const rot = rotacionStats(window.ROTACION?.[sector.id]?.[m.key], matchLabel);
    const aper = aperturasMes(sector.id, m.key, matchLabel ?? 'total');
    return { idx, month: m, hasData: !!mData, ...s, netas, rot, aper };
  }) : [];

  // ── Tarjetas de gráficos ──
  // Top 5 (zonales o locales) del mes activo, o sumando los meses elegidos al comparar.
  function renderTop5(source, title) {
    const filtering = !isTotalSelected;
    const bucketKey = filtering ? selectedGerencia.matchLabel : 'total';
    const keys = isComparing ? sortedCompareIdxs.map(idx => window.MONTHS[idx].key) : [activeMonth.key];
    const top = computeTop5(source, sector.id, keys, bucketKey);
    const sub = isComparing ? `Acumulado de ${sortedCompareIdxs.length} meses elegidos` : mesLabel;
    return (
      <div className="chart-card">
        <div className="chart-head">
          <div className="chart-title">{title}{filtering ? ` — ${selectedGerencia.name}` : ''}</div>
          <div className="chart-sub">{sub}</div>
        </div>
        <div className="chart-body">
          {top.length > 0
            ? <window.HBarChart data={top} />
            : <div className="chart-empty">{!isComparing && !hasAltasMes ? 'Sin datos de altas cargados para' : 'Sin altas registradas para'} {sub.toLowerCase()}{filtering ? ` en ${selectedGerencia.name}` : ''}.</div>}
        </div>
      </div>
    );
  }

  // Aperturas: altas por mes en locales "Aper" + detalle por local del mes (o de los meses elegidos).
  function renderAperturas() {
    const quien = isTotalSelected ? '' : ` — ${selectedGerencia.name}`;
    const keys = isComparing ? sortedCompareIdxs.map(idx => window.MONTHS[idx].key) : [activeMonth.key];
    const a = aperturasSuma(sector.id, keys, bucketAper);
    const cuando = isComparing ? `Acumulado de ${sortedCompareIdxs.length} meses elegidos` : mesLabel;
    const altasRef = isComparing
      ? keys.reduce((t, k) => t + (sectorData[k] ? sumOrPick(chartByKind(sectorData[k].charts, 'gerencia-mes'), matchLabel, 'y') || 0 : 0), 0)
      : stat.altasMes;
    const hayAlgo = serieAper.some(p => p.y > 0);
    const mesesInforme = mesesLocales.filter(m => { const x = aperturasMes(sector.id, m.key, bucketAper); return x.fuente === 'informe' && x.n > 0; });
    return (
      <div className="chart-grid">
        <div className="chart-card">
          <div className="chart-head">
            <div className="chart-title">Altas por aperturas por mes{quien}</div>
            <div className="chart-sub">
              Locales cargados como "Aper" · {mesLabelFor(mesesLocales[0])} – {mesLabelFor(mesesLocales[mesesLocales.length - 1])}
              {mesesInforme.length > 0 ? ` · ${mesesInforme.map(mesLabelFor).join(', ')}: total del informe YTD` : ''}
            </div>
          </div>
          <div className="chart-body">
            {hayAlgo
              ? <window.BarChart data={serieAper} activeLabel={isComparing ? undefined : mesShortXY(activeMonth)} hideZero />
              : <div className="chart-empty">Sin altas por aperturas{quien ? ` en ${selectedGerencia.name}` : ''} en el período.</div>}
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-head">
            <div className="chart-title">Aperturas{quien}</div>
            <div className="chart-sub">{cuando}{a && a.n > 0 ? ` · ${fmtInt(a.n)} altas${altasRef ? ` (${Math.round(a.n / altasRef * 100)}% del total)` : ''}` : ''}</div>
          </div>
          <div className="chart-body">
            {a && a.locales.length > 0
              ? <window.HBarChart data={a.locales} />
              : <div className="chart-empty">
                  {!a ? `Sin datos de altas cargados para ${cuando.toLowerCase()}.`
                    : a.n > 0 ? `${fmtInt(a.n)} altas por aperturas según el informe YTD (sin detalle por local).`
                    : `Sin aperturas en ${cuando.toLowerCase()}${quien ? ` para ${selectedGerencia.name}` : ''}.`}
                </div>}
          </div>
        </div>
      </div>
    );
  }

  function renderChartCard(c, i) {
    const filtering = !!c.matchKind && !isTotalSelected;
    const barActiveLabel = filtering && (c.matchKind === 'gerencia-mes' || c.matchKind === 'no-presentes-gerencia')
      ? c.data.find(d => d.x === selectedGerencia.matchLabel)?.x
      : undefined;
    const donutActiveLabel = filtering && c.matchKind === 'gerencia-total' ? selectedGerencia.matchLabel : undefined;
    const isComparableBar = isComparing && (c.matchKind === 'gerencia-mes' || c.matchKind === 'no-presentes-gerencia');
    const compareSeries = isComparableBar ? sortedCompareIdxs.map((idx, si) => {
      const m = window.MONTHS[idx];
      const mData = sectorData[m.key];
      const chart = mData ? chartByKind(mData.charts, c.matchKind) : null;
      return { label: mesLabelFor(m), color: COMPARE_COLORS[si], data: chart ? chart.data : [] };
    }) : null;
    // "Altas por mes" (línea): solo los que se presentaron (ingresos − no presentes),
    // de la marca o de la gerencia elegida, armada mes a mes.
    const isLineFiltering = c.type === 'line' && !isTotalSelected;
    const lineData = c.type === 'line' ? monthlySeriesFor(sectorData, isLineFiltering ? selectedGerencia.matchLabel : null) : c.data;
    const titleSuffix = (filtering || isLineFiltering) ? ` — ${selectedGerencia.name}` : '';
    const lineSub = `${mesLabelFor(window.MONTHS[0])} – ${mesLabelFor(lastAltasMonth)} · altas presentes${isLineFiltering ? ` de ${selectedGerencia.name}` : ''} (sin no presentes)`;
    return (
      <div key={i} className={'chart-card' + (c.full ? ' chart-card--wide' : '')}>
        <div className="chart-head">
          <div className="chart-title">{c.title}{titleSuffix}</div>
          <div className="chart-sub">{c.type === 'line' ? lineSub : (isComparableBar ? 'Comparando meses elegidos' : c.sub)}</div>
        </div>
        <div className="chart-body">
          {c.type === 'line'  && <window.LineChart  data={lineData} activeIndex={effectiveMonthIdx < lineData.length ? effectiveMonthIdx : undefined} activeIndices={isComparing ? sortedCompareIdxs.filter(idx => idx < lineData.length) : undefined} wide={c.wide} seriesLabel="altas" />}
          {c.type === 'bar' && (isComparableBar
            ? <window.GroupedBarChart series={compareSeries} activeLabel={barActiveLabel} dimOthers={filtering} />
            : <window.BarChart data={c.data} activeLabel={barActiveLabel} dimOthers={filtering} />)}
          {c.type === 'hbar'  && <window.HBarChart  data={c.data} />}
          {c.type === 'donut' && <window.DonutChart data={c.data} center={c.center} activeLabel={donutActiveLabel} />}
        </div>
      </div>
    );
  }

  // ── Diapositivas del visor (solo las que tienen datos para el mes / modo actual) ──
  const lineCharts = visibleCharts.filter(c => c.type === 'line');
  const otrosCharts = visibleCharts.filter(c => c.type !== 'line' && c.matchKind !== 'top5-zonales');
  const hasTop5 = visibleCharts.some(c => c.matchKind === 'top5-zonales');
  const hasYtd = window.MONTHS.some((m, i) => i <= effectiveMonthIdx && m.year === activeMonth.year && sectorData[m.key]);
  const hasRot = !!window.ROTACION?.[sector.id]?.[activeMonth.key];
  const hasRotAnual = window.MONTHS.filter((m, i) => i <= effectiveMonthIdx && window.ROTACION?.[sector.id]?.[m.key]).length >= 2;
  const slides = [
    lineCharts.length > 0 && { key: 'altas', label: 'Altas por mes', render: () => <div className="chart-grid one">{lineCharts.map(renderChartCard)}</div> },
    !isComparing && hasYtd && { key: 'ytd', label: `${sector.name.split(' ')[0]} · YTD`, render: () => (
      <div className="chart-grid one">
        <YtdPanel sector={sector} sectorData={sectorData} monthIdx={effectiveMonthIdx} matchLabel={matchLabel} selectedName={selectedGerencia.name} onSelect={selectByLabel} />
      </div>
    ) },
    hasTop5 && { key: 'top5', label: 'Top 5 zonales y locales', render: () => (
      <div className="chart-grid">
        {renderTop5(window.ZONALES_FULL, 'Top 5 zonales con más altas')}
        {renderTop5(window.LOCALES_FULL, 'Top 5 locales con más altas')}
      </div>
    ) },
    marcaTieneAper && { key: 'aper', label: 'Aperturas', render: renderAperturas },
    !isComparing && hasRot && { key: 'rot', label: 'Rotación', render: () => (
      <div className="chart-grid one">
        <RotacionPanel sector={sector} monthIdx={effectiveMonthIdx} matchLabel={matchLabel} selectedName={selectedGerencia.name} onSelect={selectByLabel} />
      </div>
    ) },
    !isComparing && hasRotAnual && { key: 'rotan', label: 'Rotación anual', render: () => (
      <div className="chart-grid one">
        <RotacionAnualPanel sector={sector} monthIdx={effectiveMonthIdx} matchLabel={matchLabel} onSelect={selectByLabel} onSelectAll={() => elegirGerencia('total')} />
      </div>
    ) },
    otrosCharts.length > 0 && { key: 'otros', label: 'Otros gráficos', render: () => <div className="chart-grid">{otrosCharts.map(renderChartCard)}</div> },
  ].filter(Boolean);

  return (
    <div style={accent}>
      <div className="sector-hero">
        <div className={'sector-hero-ico' + (sector.logo ? ' has-logo' : '')}>
          {sector.logo
            ? <img className="sector-hero-logo" src={encodeURI(sector.logo)} alt={sector.name} />
            : <window.Icon name={sector.iconKey} size={26} stroke={1.6} />}
        </div>
        <h2>{sector.name}</h2>
      </div>

      <div className="section-label" style={{ marginTop: 0 }}>Informe mensual — Elegí un mes</div>
      <MonthStrip
        monthIdx={monthIdx}
        onMonthChange={onMonthChange}
        compareMode={compareMode}
        onToggleCompareMode={toggleCompareMode}
        compareMonthIdxs={compareMonthIdxs}
        onToggleCompareMonth={toggleCompareMonth}
      />

      {pickerItems.length > 0 && (
        <>
          <div className="section-label">Gerencias — elegí una para ver sus gráficos</div>
          <GerenciaPicker items={pickerItems} gerencias={gerencias} selectedKey={resolvedKey} onSelect={elegirGerencia} />
        </>
      )}

      {relevos.map(r => (
        <RelevoBanner key={r.entrante.key} sector={sector} sectorData={sectorData} relevo={r} monthIdx={effectiveMonthIdx} onVer={verRelevo} />
      ))}

      {pickerItems.length > 0 && (
        <div className={'gerencia-card' + (isTotalSelected ? ' is-total' : '')}>
          {/* Al cambiar de gerencia: brillo que cruza la tarjeta, la foto aparece con un giro
              y el nombre entra desde el lado hacia el que se movió la selección. */}
          <span key={'s' + resolvedKey} className={'gc-shine ' + (selDir > 0 ? 'from-left' : 'from-right')} aria-hidden="true" />
          <img key={'f' + resolvedKey} className={'gerencia-card-photo gc-photo-in' + (isTotalSelected ? ' is-logo' : '')} src={encodeURI(selectedGerencia.photo)} alt={selectedGerencia.name} />
          <div key={'b' + resolvedKey} className={'gerencia-card-body gc-body-in ' + (selDir > 0 ? 'from-right' : 'from-left')}>
            <div className="gerencia-card-name">{selectedGerencia.name}</div>
            <div className="gerencia-card-role">{selectedGerencia.role}</div>
          </div>
          {!isTotalSelected && (
            <button className="gerencia-card-close" onClick={() => elegirGerencia('total')} aria-label="Volver al total">×</button>
          )}
        </div>
      )}

      {isComparing ? (
        <div className="compare-grid">
          {compareStats.map((cs, i) => {
            const prev = i > 0 ? compareStats[i - 1] : null;
            const prevLabel = prev ? mesLabelFor(prev.month) : null;
            const aDelta = prev ? deltaInfo(cs.netas, prev.netas, true, prevLabel) : null;
            const bDelta = prev && cs.rot && prev.rot ? deltaInfo(cs.rot.bajas, prev.rot.bajas, true, prevLabel) : null;
            const rDelta = prev && cs.rot && prev.rot ? rotDelta(cs.rot.rot, prev.rot.rot, prevLabel) : null;
            return (
              <div key={cs.idx} className="compare-col" style={{ borderTopColor: COMPARE_COLORS[i] }}>
                <div className="compare-col-head">
                  <span className="compare-col-dot" style={{ background: COMPARE_COLORS[i] }}></span>
                  {mesLabelFor(cs.month)}
                </div>
                <div className="compare-col-metric">
                  <div className="compare-col-metric-label">Altas</div>
                  <div className="compare-col-metric-value">{cs.hasData ? (fmtInt(cs.netas) ?? '0') : 'S/D'}</div>
                  {aDelta && <div className={'compare-col-delta ' + aDelta.dir}>{aDelta.text}</div>}
                </div>
                <div className="compare-col-metric">
                  <div className="compare-col-metric-label">Bajas</div>
                  <div className="compare-col-metric-value">{cs.rot ? fmtInt(cs.rot.bajas) : 'S/D'}</div>
                  {bDelta && <div className={'compare-col-delta ' + bDelta.dir}>{bDelta.text}</div>}
                </div>
                <div className="compare-col-metric">
                  <div className="compare-col-metric-label">Altas por aperturas</div>
                  <div className="compare-col-metric-value">{cs.aper ? fmtInt(cs.aper.n) : 'S/D'}</div>
                </div>
                <div className="compare-col-metric">
                  <div className="compare-col-metric-label">Rotación</div>
                  <div className="compare-col-metric-value">{cs.rot ? fmtPct(cs.rot.rot) : 'S/D'}</div>
                  {rDelta && <div className={'compare-col-delta ' + rDelta.dir}>{rDelta.text}</div>}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Cuando hay una gerencia seleccionada, las tarjetas muestran SUS datos
           (acumulado del período + mes activo, con variación vs. el mes anterior)
           en vez de los del sector completo. */
        <div className="kpi-grid">
          {[
            { label: `Altas acumuladas${isTotalSelected ? '' : ' — ' + selectedGerencia.name}`, value: fmtInt(altasAcumuladasNetas(sectorData, matchLabel)), delta: { dir: 'neutral', text: periodoAcumuladoTexto(lastAltasMonth) } },
            { label: `Altas — ${mesLabel}`, value: hasAltasMes ? (fmtInt(altasNetas) ?? '0') : 'S/D', delta: hasAltasMes ? altasNetasDelta : { dir: 'neutral', text: 'Sin datos de altas cargados' } },
            { label: `Bajas — ${mesLabel}`, value: rotMes ? fmtInt(rotMes.bajas) : 'S/D', delta: !rotMes ? sinRotacion : rotPrevMes ? deltaInfo(rotMes.bajas, rotPrevMes.bajas, true) : { dir: 'neutral', text: 'Sin dato de mes ant.' } },
            { label: `Altas por aperturas — ${mesLabel}`, value: aperMes ? fmtInt(aperMes.n) : 'S/D', delta: aperturaDelta(aperMes, stat.altasMes) },
            { label: `Rotación — ${mesLabel}`, value: rotMes ? fmtPct(rotMes.rot) : 'S/D', delta: !rotMes ? sinRotacion : rotDelta(rotMes.rot, rotPrevMes?.rot, 'mes ant.') || { dir: 'neutral', text: `Dotación ${fmtInt(rotMes.dotIni)} → ${fmtInt(rotMes.dotFin)}` } },
          ].map((k, i) => <KpiCard key={i} kpi={k} flashKey={resolvedKey} index={i} />)}
        </div>
      )}

      <ChartDeck slides={slides} />

      {data.details && data.details.length > 0 && (
        <div className="details-stack">
          {data.details.map((d, i) => (
            <DetailAccordion key={d.key} detail={d} activeMonth={activeMonth} defaultOpen={false} />
          ))}
        </div>
      )}
    </div>
  );
}
window.SectorView = SectorView;
window.ChartDeck = ChartDeck;

// Anima el primer número del valor (formato es-AR: "4.151", "9,79%", "5 (2.2%)").
// Con "reducir movimiento" activado muestra el valor final directo.
function useCountUp(text) {
  const m = typeof text === 'string' ? text.match(/^(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?/) : null;
  const target = m ? Number(m[1].replace(/\./g, '') + (m[2] ? '.' + m[2] : '')) : null;
  const decimals = m && m[2] ? m[2].length : 0;
  const [val, setVal] = useState(0);
  const fromRef = useRef(0);
  useEffect(() => {
    if (target == null) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const from = fromRef.current;
    fromRef.current = target;
    if (reduce || from === target) { setVal(target); return; }
    let raf;
    const t0 = performance.now(), dur = 750;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      setVal(from + (target - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  if (target == null) return text;
  const [ent, dec] = val.toFixed(decimals).split('.');
  return fmtInt(Number(ent)) + (dec ? ',' + dec : '') + text.slice(m[0].length);
}

// flashKey: al cambiar (ej. otra gerencia) un brillo cruza la tarjeta y la variación
// reaparece; index escalona el efecto entre tarjetas.
function KpiCard({ kpi, flashKey, index = 0 }) {
  const dir = kpi.delta?.dir;
  const trend = kpi.delta?.trend || dir;
  const shown = useCountUp(kpi.value);
  return (
    <div className="kpi">
      {flashKey != null && <span key={'s' + flashKey} className="kpi-shine" style={{ animationDelay: `${index * 80}ms` }} aria-hidden="true" />}
      <div className="kpi-head">
        <div className="kpi-label">{kpi.label}</div>
        <div className="kpi-ico"><window.Icon name="chart" size={14} /></div>
      </div>
      <div className={'kpi-value ' + (kpi.valueClass || '')} aria-label={kpi.value}>{shown}</div>
      {kpi.delta && (
        <div key={'d' + flashKey} className={'kpi-delta ' + (dir === 'up' ? 'up' : dir === 'down' ? 'down' : '') + (flashKey != null ? ' kpi-delta-in' : '')}
          style={flashKey != null ? { animationDelay: `${200 + index * 80}ms` } : undefined}>
          {/* El color dice si es buena o mala noticia; la flecha, si el número subió o bajó
              (ej. rotación que baja: verde con ▼). */}
          <span className="kpi-delta-arrow">{trend === 'up' ? '▲' : trend === 'down' ? '▼' : '•'}</span>
          <span>{kpi.delta.text}</span>
        </div>
      )}
    </div>
  );
}
window.KpiCard = KpiCard;

// ============ Detail Accordion ============
function DetailAccordion({ detail, activeMonth, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const accent = window.ACCENTS[detail.accent] || window.ACCENTS.blue;
  const monthLabel = activeMonth ? `${activeMonth.short.charAt(0)}${activeMonth.short.slice(1).toLowerCase()} ${activeMonth.year}` : '';

  return (
    <div className={'detail-acc' + (open ? ' open' : '')} style={accent}>
      <button className="detail-acc-head" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="detail-acc-emoji">{detail.iconEmoji || '📄'}</span>
        <span className="detail-acc-title">
          {detail.title}
          {activeMonth ? <span className="detail-acc-month"> — {monthLabel}</span> : null}
        </span>
        <span className="detail-acc-chev"><window.Icon name="chevron-r" size={16} /></span>
      </button>
      {open && (
        <div className="detail-acc-body">
          {detail.type === 'siniestros-report' && <SiniestrosReport groups={detail.groups} />}
          {detail.type === 'table'              && <DetailTable detail={detail} />}
          {detail.type === 'comparativo'        && <DetailComparativo detail={detail} activeMonth={activeMonth} />}
        </div>
      )}
    </div>
  );
}

function SiniestrosReport({ groups }) {
  return (
    <div className="sin-report">
      {groups.map((g, i) => (
        <div key={i} className="sin-group">
          <div className="sin-group-head">
            <span className="sin-group-emoji">🛎️</span>
            <span className="sin-group-text">
              <strong>{g.person}</strong>
              <span className="sin-group-meta"> — {g.local} · {g.tag}</span>
            </span>
          </div>
          <div className="sin-table">
            <div className="sin-row sin-row-head">
              <div>MEDIDA</div>
              <div>RESPONSABLE</div>
              <div style={{ textAlign: 'right' }}>FECHA</div>
            </div>
            {g.rows.map((r, j) => (
              <div key={j} className="sin-row">
                <div className="sin-cell-medida"><span className="sin-tri">▸</span> {r.medida}</div>
                <div className="sin-cell-resp">{r.responsable}</div>
                <div className="sin-cell-fecha">{r.fecha}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DetailTable({ detail }) {
  const gridCols = detail.columns.map(c => c.align === 'right' ? '1fr' : '1.4fr').join(' ');
  return (
    <div className="dt-wrap">
      {detail.topChips && (
        <div className="dt-chips">
          {detail.topChips.map((c, i) => (
            <span key={i} className={'dt-chip dt-chip-' + (c.tone || 'blue')}>
              {c.label}: <strong>{c.value}</strong>
            </span>
          ))}
        </div>
      )}
      <div className="dt-table">
        <div className="dt-row dt-row-head" style={{ gridTemplateColumns: gridCols }}>
          {detail.columns.map((c, i) => (
            <div key={i} style={{ textAlign: c.align || 'left' }}>{c.label}</div>
          ))}
        </div>
        {detail.rows.map((r, i) => (
          <div key={i} className="dt-row" style={{ gridTemplateColumns: gridCols }}>
            {detail.columns.map((c, j) => {
              const v = r[c.key];
              const style = { textAlign: c.align || 'left' };
              if (c.strong) style.fontWeight = 700;
              if (c.color === 'green') style.color = '#2C7E51';
              if (c.badge && c.key === 'tipo') {
                return <div key={j} style={style}><span className={'tipo-badge tipo-' + String(v).toLowerCase()}>{v}</span></div>;
              }
              if (c.key === 'resultado') {
                return <div key={j} style={style}><span className="result-pill result-good">{v}</span></div>;
              }
              return <div key={j} style={style}>{v}</div>;
            })}
          </div>
        ))}
        {detail.totalRow && (
          <div className="dt-row dt-row-total" style={{ gridTemplateColumns: gridCols }}>
            <div style={{ fontWeight: 700, letterSpacing: 0.4 }}>{detail.totalRow.label}</div>
            {detail.columns.slice(1, -1).map((c, i) => (
              <div key={i} style={{ textAlign: 'right' }}>
                {detail.totalRow.extra && i === detail.columns.length - 3 ? detail.totalRow.extra : ''}
              </div>
            ))}
            {!detail.totalRow.chips && (
              <div style={{ textAlign: 'right', fontWeight: 700, color: detail.totalRow.color === 'green' ? '#2C7E51' : 'inherit' }}>
                {detail.totalRow.value}
              </div>
            )}
          </div>
        )}
        {detail.totalRow?.chips && (
          <div className="dt-chips dt-chips-total">
            {detail.totalRow.chips.map((c, i) => (
              <span key={i} className={'dt-chip dt-chip-' + (c.tone || 'blue')}>
                {c.label}: <strong>{c.value}</strong>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DetailComparativo({ detail, activeMonth }) {
  const monthIdx = window.MONTHS.findIndex(m => m === activeMonth);
  const prevMonth = monthIdx > 0 ? window.MONTHS[monthIdx - 1] : window.MONTHS[0];
  const leftLbl  = prevMonth.short;
  const rightLbl = activeMonth ? activeMonth.short : '';
  return (
    <div className="cmp-wrap">
      <div className="cmp-table">
        <div className="cmp-row cmp-row-head">
          <div className="cmp-razon">RAZÓN SOCIAL</div>
          <div className="cmp-side cmp-side-left">
            <div className="cmp-side-label">{leftLbl}</div>
            <div className="cmp-cells">{detail.columns.map((c, i) => <div key={i}>{c}</div>)}</div>
          </div>
          <div className="cmp-side cmp-side-right">
            <div className="cmp-side-label">{rightLbl}</div>
            <div className="cmp-cells">{detail.columns.map((c, i) => <div key={i}>{c}</div>)}</div>
          </div>
        </div>
        {detail.rows.map((r, i) => (
          <div key={i} className="cmp-row">
            <div className="cmp-razon">{r.razon}</div>
            <div className="cmp-side cmp-side-left">
              <div className="cmp-cells">{r.left.map((v, j) => <div key={j}>{v}</div>)}</div>
            </div>
            <div className="cmp-side cmp-side-right">
              <div className="cmp-cells">{r.right.map((v, j) => <div key={j}>{v}</div>)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

window.DetailAccordion = DetailAccordion;

// Cálculos que reusa la exportación a PowerPoint (exportar.jsx): así el archivo muestra
// exactamente los mismos números que la pantalla.
window.RRHH_CALC = {
  rotacionStats, colorGerencia, relevosDe, idxMes, gerenciaActivaEn, aperturasMes, aperturaDelta, nombreCorto, chartByKind, sumOrPick,
  altasNetasMes, altasNetasPorGerencia, computeTop5, mesLabelFor, mesShortXY, fmtInt, fmtPct, deltaInfo, rotDelta,
  MES_LARGO, MES_SHORT_CAP, COMPARE_COLORS, MAX_COMPARE_MONTHS,
};
