// Main App — handles navigation between Panel Ejecutivo and sector views
const { useState, useEffect } = React;

function App() {
  const [view, setView] = useState('__panel'); // '__panel' or sector.id
  // Índice compartido por las marcas (window.MONTHS) y Fábricas (window.MONTHS_FABRICAS, que puede
  // tener meses de más al final). Default: el mes más reciente; las marcas lo topean a su último mes.
  const [monthIdx, setMonthIdx] = useState(() => window.MONTHS_FABRICAS.length - 1);
  const marcasIdx = Math.min(monthIdx, window.MONTHS.length - 1);

  // Persist navigation across reload
  // (clave versionada: el rango de meses cambió, un índice viejo guardado ya no aplica)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('rrhh:view:v3') || 'null');
      if (saved && (saved.view === '__panel' || window.SECTORS.find(s => s.id === saved.view))) {
        setView(saved.view);
        if (typeof saved.monthIdx === 'number' && saved.monthIdx >= 0 && saved.monthIdx < window.MONTHS_FABRICAS.length) {
          setMonthIdx(saved.monthIdx);
        }
      }
    } catch (_) {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem('rrhh:view:v3', JSON.stringify({ view, monthIdx })); } catch (_) {}
  }, [view, monthIdx]);

  const sector = view !== '__panel' ? window.SECTORS.find(s => s.id === view) : null;
  // Fábricas solo tiene algunos meses cargados: la barra superior muestra el que se ve.
  const activeMonth = sector && sector.id === 'fabricas' ? window.fabricasMes(monthIdx) : window.MONTHS[marcasIdx];

  return (
    <div className="app no-sidebar">
      <main className="main" data-screen-label={sector ? sector.name : 'Panel ejecutivo'}>
        <div className="topbar">
          <div className="topbar-left">
            {sector && (
              <button
                className="back-btn"
                onClick={() => setView('__panel')}
                title="Volver al Panel ejecutivo"
                aria-label="Volver al Panel ejecutivo"
              >
                <window.Icon name="arrow-left" size={18} />
                <span>Panel ejecutivo</span>
              </button>
            )}
            <div className="crumbs">
              <button className="crumb-link" onClick={() => setView('__panel')}>Equipo de Selección</button>
              <span className="crumb-sep">›</span>
              {sector ? (
                <>
                  <button className="crumb-link" onClick={() => setView('__panel')}>Panel ejecutivo</button>
                  <span className="crumb-sep">›</span>
                  <span className="crumb-here">{sector.name}</span>
                </>
              ) : (
                <span className="crumb-here">Panel ejecutivo</span>
              )}
            </div>
          </div>
          <div className="topbar-actions">
            <window.ExportButton monthIdx={marcasIdx} fabIdx={monthIdx} />
            <button className="btn btn-ghost">{activeMonth.short.charAt(0) + activeMonth.short.slice(1).toLowerCase()} {activeMonth.year}</button>
          </div>
        </div>

        {view === '__panel' ? (
          <window.PanelEjecutivo onOpen={(id) => setView(id)} />
        ) : sector.id === 'fabricas' ? (
          <window.FabricaView key={view} sector={sector} monthIdx={monthIdx} onMonthChange={setMonthIdx} />
        ) : (
          <window.SectorView key={view} sector={sector} monthIdx={marcasIdx} onMonthChange={setMonthIdx} />
        )}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
