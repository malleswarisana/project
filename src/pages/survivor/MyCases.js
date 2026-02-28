import "../inner.css";

function MyCases() {
  return (
    <div className="inner-page">
      <h2>My Cases</h2>

      <div className="list-card">
        <h4>Case #1045</h4>
        <p>Status: <span className="status open">Under Review</span></p>
      </div>

      <div className="list-card">
        <h4>Case #1021</h4>
        <p>Status: <span className="status closed">Resolved</span></p>
      </div>
    </div>
  );
}

export default MyCases;