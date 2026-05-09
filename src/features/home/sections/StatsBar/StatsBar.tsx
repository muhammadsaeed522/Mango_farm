export default function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="stats-inner">
        <div className="stat-item reveal">
          <div className="stat-num" data-target="28">
            0
          </div>
          <div className="stat-label">Years of Experience</div>
        </div>
        <div className="stat-item reveal">
          <div className="stat-num" data-target="15000">
            0
          </div>
          <div className="stat-label">Happy Customers</div>
        </div>
        <div className="stat-item reveal">
          <div className="stat-num" data-target="5">
            0
          </div>
          <div className="stat-label">Mango Varieties</div>
        </div>
        <div className="stat-item reveal">
          <div className="stat-num" data-target="50">
            0
          </div>
          <div className="stat-label">Cities – Delivery</div>
        </div>
      </div>
    </div>
  );
}

