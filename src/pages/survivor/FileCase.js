import "../inner.css";

function FileCase() {
  return (
    <div className="inner-page">

      <h2>File a Support Case</h2>

      <p className="subtitle">
        This form helps you safely report abuse and request support.
      </p>

      <form className="form-card">

        <label>Type of Abuse</label>
        <select>
          <option value="">Select abuse type</option>
          <option>Physical Abuse</option>
          <option>Emotional Abuse</option>
          <option>Financial Abuse</option>
          <option>Sexual Abuse</option>
        </select>

        <label>Description of the Incident</label>
        <textarea
          rows="4"
          placeholder="Briefly describe what happened"
        ></textarea>

        <label>Are you in immediate danger?</label>
        <select>
          <option>No</option>
          <option>Yes</option>
        </select>

        <label>Support Required</label>
        <select>
          <option>Counselling Support</option>
          <option>Legal Support</option>
          <option>Both Counselling & Legal</option>
        </select>

        <button type="submit">
          Submit Case
        </button>

      </form>
    </div>
  );
}

export default FileCase;