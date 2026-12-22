import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import portrait from '../Assets/Images/joshoua-portrait.jpg';
import Projects from './Projects';

export default function Home() {
  return <>
    <section className="hero">
      <div>
        <small>Data Engineer &amp; Analyst</small>
        <h1>Joshoua Simon<span>.</span></h1>
        <p>I build data pipelines and reporting tools with Azure, Microsoft Fabric and PySpark. At Liquid Intelligent Technologies, I expanded incident reporting history from 7 to 47 months.</p>
        <div className="links">
          <Link className="btn" to="/projects">View projects <ArrowRight size={17}/></Link>
          <Link to="/contact">Get in touch ↗</Link>
        </div>
      </div>
      <img className="portrait" src={portrait} alt="Joshoua Simon"/>
    </section>
    <section>
      <h2>Data engineering at Liquid</h2>
      <div className="grid">
        <article className="body"><small>Microsoft Fabric</small><h3>Incident reporting</h3><p>I moved the IncidentIQ dashboard to a live SQL endpoint, fixed synchronization issues and automated alerts for mean time to resolution.</p></article>
        <article className="body"><small>Spark SQL</small><h3>Work order analytics</h3><p>I built a lakehouse view that removes duplicate work orders and calculates service-level metrics for reporting.</p></article>
        <article className="body"><small>SQL optimization</small><h3>Pipeline performance</h3><p>I optimized SQL queries in a production pipeline that took over seven hours to run, bringing it back within its agreed processing window.</p></article>
      </div>
    </section>
    <Projects featured />
  </>;
}
