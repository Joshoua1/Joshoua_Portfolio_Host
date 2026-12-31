import { useState } from 'react';
import { ChartColumn, CodeXml, Database } from 'lucide-react';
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
    <section className="education" aria-labelledby="education-title">
      <h2 id="education-title">Education &amp; training</h2>
      <ol className="timeline">
        <li>
          <small>2020 – July 2024</small>
          <div>
            <h3>B.Tech in Information Technology</h3>
            <p>MIT ADT University, School of Computing · Pune</p>
          </div>
        </li>
        <li>
          <small>May – Nov 2023</small>
          <div>
            <h3>AI and machine learning internship</h3>
            <p>AICTE · Virtual internship</p>
            <p>I prepared datasets, trained supervised learning models and evaluated their predictions.</p>
          </div>
        </li>
        <li>
          <small>Feb – May 2023</small>
          <div>
            <h3>Machine learning internship</h3>
            <p>YBI Foundation · Python and data analysis</p>
            <p>I built a movie recommender that uses TF-IDF and cosine similarity to find related titles.</p>
          </div>
        </li>
        <li>
          <small>March 2018</small>
          <div>
            <h3>Vidhya Bhumi Public School</h3>
            <p>Chhindwara</p>
          </div>
        </li>
      </ol>
    </section>
    <Skills />
  </section>;
}

const skills = [
  { title: 'Data analysis', icon: ChartColumn, tools: 'Python, SQL, pandas, NumPy, scikit-learn and Power BI',
    example: 'For Indexwise, I compared how often the model makes a prediction with how often those predictions are correct.' },
  { title: 'Web development', icon: CodeXml, tools: 'React, TypeScript, Node.js, Django, Flask and MySQL',
    example: 'I built SkyBloom in React so visitors can search a city and explore hourly forecasts and daylight hours.' },
  { title: 'Cloud and data platforms', icon: Database, tools: 'Azure Data Factory, Azure Synapse Analytics, Microsoft Fabric, Delta Lake and PySpark',
    example: 'At Liquid, I built a Spark SQL view that removes duplicate work orders and calculates service-level metrics.' }
];

function Skills() {
  const [selected, setSelected] = useState(0);
  const skill = skills[selected];
  return <div className="skill-panel">
    <div>
      <h2>Technical skills</h2>
      <div className="filters" role="group" aria-label="Skill area">
        {skills.map((item, i) => <button key={item.title} aria-pressed={selected === i}
          onClick={() => setSelected(i)}>{item.title}</button>)}
      </div>
      <div aria-live="polite" className="skill-copy">
        <strong>{skill.tools}</strong>
        <p>{skill.example}</p>
      </div>
    </div>
    <div className="skill-stage" aria-hidden="true">
      <div className="skill-wheel" style={{ transform: 'rotateY(' + (-120 * selected) + 'deg)' }}>
        {skills.map((item, i) => <div className="skill-face" key={item.title}
          style={{ transform: 'rotateY(' + (120 * i) + 'deg) translateZ(44px)' }}>
          <item.icon size={64} strokeWidth={1.4}/>
        </div>)}
      </div>
    </div>
  </div>;
}
