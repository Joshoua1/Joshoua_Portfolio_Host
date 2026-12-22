import { Link } from 'react-router-dom';

export default function About() {
  return <section>
    <div className="about-intro">
      <div>
        <small>About me</small>
        <h1>Joshoua Simon</h1>
        <h3>Data Engineer / Analyst · Liquid Intelligent Technologies</h3>
        <p>Pune, India · July 2024 – July 2026</p>
        <p>I’ve used Microsoft Fabric and Azure Synapse to prepare and transform data for machine learning projects. My interest in interface design also shapes how I present results. For my movie recommender, I built a search interface with Jupyter widgets so users could try different titles without editing Python code.</p>
        <h3>Education and training</h3>
        <p>B.Tech in Information Technology, MIT ADT University, School of Computing · July 2024<br/>
        AICTE virtual AI internship · YBI Foundation training in Python and machine learning</p>
        <Link to="/projects">Explore my projects →</Link>
      </div>
      <figure className="impact">
        <figcaption>
          <small>IncidentIQ · Microsoft Fabric</small>
          <h2>40 more months of incident history</h2>
          <p>I moved the dashboard to a live SQL endpoint and fixed synchronization issues so teams could review nearly four years of incidents.</p>
        </figcaption>
        {['Before', 'After'].map((label, index) => {
          const months = index === 0 ? 7 : 47;
          return <div className="comparison" key={label}>
            <div>{label}<strong>{months} months</strong></div>
            <div className="track" aria-hidden="true">
              <div style={{ width: (months / 47) * 100 + '%' }} />
            </div>
          </div>;
        })}
      </figure>
    </div>
    <div className="grid">
      <article className="body"><h3>Data analysis</h3><p>Python, SQL, pandas, NumPy, scikit-learn and Power BI</p></article>
      <article className="body"><h3>Web development</h3><p>React, TypeScript, Node.js, Django, Flask and MySQL</p></article>
      <article className="body"><h3>Cloud and data platforms</h3><p>Azure Data Factory, Azure Synapse Analytics, Microsoft Fabric, Delta Lake and PySpark</p></article>
    </div>
  </section>;
}
