const KPISection = () => {
  return (
    <div className="dashboard-kpis">
      <div className="kpi-card card">
        <label>Connection</label>
        <div className="kpi-card-value success">● Online</div>
        <p className="kpi-description">Connected to FastAPI</p>
      </div>

      <div className="kpi-card card">
        <label>Virtual Datacenters</label>
        <div className="kpi-card-value">12</div>
        <p className="kpi-description">Available</p>
      </div>

      <div className="kpi-card card">
        <label>Всего деплоев</label>
        <div className="kpi-card-value">3</div>
        <p className="kpi-description">2 Удачных • 1 Неудачных</p>
      </div>

      {/* <div className="kpi-card card">
        <label>Storage Usage</label>
        <div className="kpi-card-value">2.3 TB</div>
        <p className="kpi-description">76% Used</p>
      </div> */}
    </div>
  );
};

export default KPISection;
