import React from "react";

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>You Are Not Alone</h1>
        <p>
          A gender-responsive digital platform providing safety, legal
          awareness, counselling, and health-related support for people
          affected by domestic violence.
        </p>
      </section>

      <section className="cards">
        <div className="card">
          <h3>Legal Rights</h3>
          <p>
            Learn about protection laws, restraining orders, and legal
            procedures available to survivors.
          </p>
        </div>

        <div className="card">
          <h3>Counselling Support</h3>
          <p>
            Access emotional guidance, trauma recovery support, and
            professional counselling.
          </p>
        </div>

        <div className="card">
          <h3>Emergency Help</h3>
          <p>
            Immediate access to helpline numbers and emergency services.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;