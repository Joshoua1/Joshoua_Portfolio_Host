import { email } from '../components/Footer';
import resume from '../Assets/pdf/Joshoua_Simon_Resume.pdf';

export default function Contact() {
  return <section>
    <small>Contact</small>
    <h1>Get in touch</h1>
    <p>For data engineering or analytics roles, email me with the role and a little about your team.</p>
    <div className="links">
      <a className="btn" href={'mailto:' + email}>{email}</a>
      <a href="tel:+917389597240">+91 73895 97240</a>
      <a href={resume}>View résumé ↗</a>
    </div>
  </section>;
}
