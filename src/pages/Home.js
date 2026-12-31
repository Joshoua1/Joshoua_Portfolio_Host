import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import portrait from '../Assets/Images/joshoua-portrait.jpg';
import Pipeline from '../components/Pipeline';
import Projects from './Projects';

export default function Home() {
  return <>
    <section className="hero">
      <svg className="waves" viewBox="0 0 1100 480" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 23 }, (_, i) =>
          <path key={i} d={`M0 ${480+i*6} C430 ${500-i*9} 500 ${140+i*20} 770 ${200+i*8} S1020 ${50+i*14} 1150 ${60+i*8}`}/>
        )}
      </svg>
      <div>
        <div className="identity">
          <img className="portrait" src={portrait} alt="Joshoua Simon"/>
          <div><small>Data Engineer &amp; Analyst</small><br/>Azure · PySpark · SQL</div>
        </div>
        <h1>Joshoua Simon<span>.</span></h1>
        <p>I build data pipelines and reporting tools with Azure, Microsoft Fabric and PySpark. At Liquid Intelligent Technologies, I expanded incident reporting history from 7 to 47 months.</p>
        <div className="links">
          <Link className="btn" to="/projects">View projects <ArrowRight size={17}/></Link>
          <Link to="/contact">Get in touch ↗</Link>
        </div>
      </div>
      <Pipeline />
    </section>
    <Projects featured />
    <section className="experience">
      <h2>Data engineering at Liquid</h2>
      <div className="grid">
        <article className="body"><small>Microsoft Fabric</small><h3>Incident reporting</h3><p>I moved the IncidentIQ dashboard to a live SQL endpoint, fixed synchronization issues and automated alerts for mean time to resolution.</p></article>
        <article className="body"><small>Spark SQL</small><h3>Work order analytics</h3><p>I built a lakehouse view that removes duplicate work orders and calculates service-level metrics for reporting.</p></article>
        <article className="body"><small>SQL optimization</small><h3>Pipeline performance</h3><p>I optimized SQL queries in a production pipeline that took over seven hours to run, bringing it back within its agreed processing window.</p></article>
      </div>
    </section>

  </>;
}
