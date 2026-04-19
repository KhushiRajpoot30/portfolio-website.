import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Certifications
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. CSE (Hons.) — AI & ML</h4>
                <h5>Chandigarh University</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Final-year CS Engineering graduate with specialization in Artificial Intelligence and Machine Learning. Current CGPA: 7.7.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intermediate (CBSE)</h4>
                <h5>British Fort Foundation School, M.P</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Completed higher secondary education.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Professional Certifications</h4>
                <h5>Various Platforms</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Oracle Cloud Infrastructure 2024 — GenAI Professional • Machine Learning for All (Coursera) • Python Data Structures (Coursera) • Big Data with Spark & Hadoop (IBM)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
