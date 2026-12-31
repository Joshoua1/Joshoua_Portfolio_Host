import { NavLink, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Download, Moon, Sun } from 'lucide-react';
import resume from '../Assets/pdf/Joshoua_Simon_Resume.pdf';

export default function Header() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; }
    catch { return false; }
  });
  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* Storage is optional. */ }
  }, [dark]);
  return <header><div className="wrap bar">
    <Link className="brand" to="/" aria-label="Joshoua Simon home">JS<span>.</span></Link>
    <nav>{['Home','Projects','About','Contact'].map(label =>
      <NavLink key={label} to={label === 'Home' ? '/' : '/' + label.toLowerCase()}>{label}</NavLink>
    )}</nav>
    <div className="actions">
      <button className="theme" aria-label="Dark mode" aria-pressed={dark} onClick={() => setDark(!dark)}>
        {dark ? <Sun size={19}/> : <Moon size={19}/>}
      </button>
      <a className="btn" href={resume} download="Joshoua Simon Resume.pdf">Résumé <Download size={16}/></a>
    </div>
  </div></header>;
}
