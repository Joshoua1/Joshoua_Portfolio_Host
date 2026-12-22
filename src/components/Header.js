import { NavLink, Link } from 'react-router-dom';
import { Download } from 'lucide-react';
import resume from '../Assets/pdf/Joshoua_Simon_Resume.pdf';

export default function Header() {
  return <header><div className="wrap bar">
    <Link className="brand" to="/" aria-label="Joshoua Simon home">JS<span>.</span></Link>
    <nav>{['Home','Projects','About','Contact'].map(label =>
      <NavLink key={label} to={label === 'Home' ? '/' : '/' + label.toLowerCase()}>{label}</NavLink>
    )}</nav>
    <a className="btn" href={resume} download="Joshoua Simon Resume.pdf">Résumé <Download size={16}/></a>
  </div></header>;
}
