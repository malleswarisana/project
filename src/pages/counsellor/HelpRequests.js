import "../inner.css";

function HelpRequests() {
  return (
    <div className="inner-page">
      <h2>Help Requests</h2>

      <div className="list-card">
        <h4>Survivor A</h4>
        <p>Needs emotional counselling</p>
        <button>Accept</button>
      </div>

      <div className="list-card">
        <h4>Survivor B</h4>
        <p>Follow-up support required</p>
        <button>Accept</button>
      </div>
    </div>
  );
}

export default HelpRequests;