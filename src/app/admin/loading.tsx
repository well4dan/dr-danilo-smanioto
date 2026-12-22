export default function AdminLoading() {
  return (
    <main id="main" className="admin-main" aria-busy="true" aria-label="Carregando painel editorial">
      <div className="admin-header">
        <div>
          <div className="skeleton" style={{ height: '2.2rem', width: '14rem', marginBottom: '0.6rem' }} />
          <div className="skeleton" style={{ height: '1.1rem', width: '24rem', maxWidth: '90vw' }} />
        </div>
        <div className="skeleton" style={{ height: '2.75rem', width: '9rem', borderRadius: '999px' }} />
      </div>

      <div className="admin-stats">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="stat-card">
            <div className="skeleton" style={{ height: '0.9rem', width: '6rem' }} />
            <div className="skeleton" style={{ height: '2rem', width: '3rem' }} />
          </div>
        ))}
      </div>

      <div className="admin-card" style={{ display: 'grid', gap: '0.9rem' }}>
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="skeleton" style={{ height: '2.6rem', width: '100%' }} />
        ))}
      </div>
    </main>
  );
}
