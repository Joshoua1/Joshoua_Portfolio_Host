import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Search, X } from 'lucide-react';
import sneakerHubImage from '../Assets/Images/Sneaker.hub.png';
import todoImage from '../Assets/Images/To-do.png';
import agropediaImage from '../Assets/Images/Agropedia.png';
import scholarshipImage from '../Assets/Images/Scholarship.png';
import { CloudSun } from 'lucide-react';
import briefly from '../Assets/Images/Briefly.png';
import indexwise from '../Assets/Images/Indexwise.png';
import genesis from '../Assets/Images/Genesis.png';
import daymark from '../Assets/Images/Daymark.png';
import movieImage from '../Assets/Images/Reelpick.png';
import House from '../Assets/Images/House_price.png';
import diabetes from '../Assets/Images/diabetes.png';

const categories = {
  ml: 'AI & machine learning', web: 'Web'
};

const projects = [
  {
    id: 'indexwise', title: 'Indexwise', category: 'ml', featured: true,
    image: indexwise, stack: 'Python · pandas · scikit-learn',
    description: 'I built a dashboard to evaluate NIFTY 50 forecasts. It shows how often the model makes a prediction, how often it is right and how many historical examples support each result.',
    link: 'https://github.com/Joshoua1/Stocks-Pridiction'
  },
  {
    id: 6, title: 'Reelpick', category: 'ml', image: movieImage,
    stack: 'Python · Flask · MovieLens · Supabase',
    description: 'A movie recommendation system for films and TV series. Start with a favorite title, find similar picks and check where to watch. I used MovieLens ratings for film matching and TF-IDF to interpret mood searches.',
    link: 'https://github.com/Joshoua1/Movie_Recommendation_system',
    demo: 'https://movie-recommendation-system-snowy.vercel.app/'
  },
  {
    id: 'briefly', title: 'Briefly', category: 'ml', featured: true,
    image: briefly, stack: 'React · JavaScript · AI agents',
    description: 'Four agents turn conversation notes into a checklist and an editable reply. Users can inspect how each agent identified, checked and prioritized commitments.',
    link: 'https://github.com/Joshoua1/Briefly'
  },
  {
    id: 'genesis', title: 'Genesis', category: 'web', image: genesis, featured: true,
    stack: 'JavaScript · Simulation',
    description: 'Run two villages from identical starting conditions, change the weather in one and compare how their food supplies recover after a drought.',
    link: 'https://github.com/Joshoua1/Genesis'
  },
  {
    id: 'daymark', title: 'Daymark', category: 'web', image: daymark,
    stack: 'JavaScript · HTML · CSS',
    description: 'A daily planner that fits tasks around fixed appointments, explains scheduling decisions and flags work that needs another time slot.',
    link: 'https://github.com/Joshoua1/Daymark'
  },
  {
    id: 'sky', title: 'SkyBloom', category: 'web', icon: CloudSun,
    stack: 'React · JavaScript',
    description: 'Search for a city or use your location to explore hourly and weekly forecasts, daylight hours and lunar events.',
    link: 'https://github.com/Joshoua1/Simple-Weather',
    demo: 'https://simple-weather-seven-kappa.vercel.app/'
  },
  {
    id: 1,
    title: 'Sneaker Hub',
    description: 'A platform for sneaker enthusiasts to explore and discover the latest trends and releases.',
    image: sneakerHubImage,
    link: 'https://github.com/Joshoua1/Sneaker.hub',
    category: 'web'
  },
  {
    id: 2,
    title: 'Interactive To-Do List',
    description: 'An interactive to-do list application that helps you stay organized and productive.',
    image: todoImage,
    link: 'https://github.com/Joshoua1/To-Do_List',
    category: 'web'
  },
  {
    id: 3,
    title: 'Agro Pedia',
    description: 'An agricultural information platform providing resources and knowledge for farmers.',
    image: agropediaImage,
    category: 'web'
  },
  {
    id: 4,
    title: 'Scholarship Portal',
    description: 'A portal connecting students with available scholarship opportunities for their education.',
    image: scholarshipImage,
    link: 'https://github.com/Joshoua1/Scholarship-Portal',
    category: 'web'
  },
  {
    id: 7,
    title: 'House Price Prediction',
    description: 'A Python web app that uses property features to estimate house prices. Built with Django and Flask.',
    image: House,
    link: 'https://github.com/Joshoua1/House-Price-Prediction-',
    category: 'ml'
  },
  {
    id: 8,
    title: 'Diabetes Prediction',
    description: 'A decision tree classification exercise using a diabetes dataset.',
    image: diabetes,
    link: 'https://github.com/Joshoua1/ML_LAB_2023/tree/main/Decision%20Tree',
    category: 'ml'
  }
];

function Screenshot({ item }) {
  const modal = useRef(null);
  return <>
    <button className="preview" aria-label={'Enlarge ' + item.title} onClick={() => modal.current.showModal()}>
      <img loading="lazy" src={item.image} alt="" />
      <Expand size={18} />
    </button>
    <dialog ref={modal} aria-label={item.title} onClick={event => {
      if (event.target === modal.current) modal.current.close();
    }}>
      <div className="row">
        <strong>{item.title}</strong>
        <button aria-label="Close preview" onClick={() => modal.current.close()}><X size={20}/></button>
      </div>
      <img loading="lazy" src={item.image} alt={item.title + ' screenshot'} />
    </dialog>
  </>;
}

function Gallery({ items }) {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const count = items.length;
  if (!count) return null;
  const current = items[index];
  const move = delta => setIndex(i => (i + delta + count) % count);
  const offsets = count === 1 ? [0] : count === 2 ? [0, 1] : [-1, 0, 1];
  return <div className="showcase" role="region" aria-label="Project carousel">
    <div className="show-copy">
      <small>{categories[current.category]} · {index + 1} / {count}</small>
      <h2 aria-live="polite">{current.title}</h2>
      <div className="show-buttons">
        {count > 1 && <>
          <button aria-label="Previous project" onClick={() => move(-1)}><ChevronLeft/></button>
          <button aria-label="Next project" onClick={() => move(1)}><ChevronRight/></button>
        </>}
        <a href={'#project-' + current.id}>View details ↓</a>
      </div>
    </div>
    <div className="deck" aria-hidden="true"
      onTouchStart={e => { start.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - start.current;
        if (start.current !== null && Math.abs(dx) > 42) move(dx < 0 ? 1 : -1);
        start.current = null;
      }}>
      {offsets.map(offset => {
        const item = items[(index + offset + count) % count];
        return <div key={item.id} className="slide" data-offset={offset}>
          {item.image ? <img src={item.image} alt="" draggable={false}/> :
            <div className="project-art sky"><item.icon size={46}/>{item.title}</div>}
        </div>;
      })}
    </div>
  </div>;
}

export default function Projects({ featured = false }) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const items = projects.filter(item => {
    if (featured) return item.featured;
    const text = [item.title, item.stack, item.description].join(' ').toLowerCase();
    return (filter === 'All' || item.category === filter) && text.includes(query.trim().toLowerCase());
  });
  const Title = featured ? 'h2' : 'h1';
  return <section>
    <div className="row">
      <Title>{featured ? 'Selected projects' : 'Projects'}</Title>
      {featured && <Link to="/projects">All projects →</Link>}
    </div>
    {!featured && <>
      <Gallery key={items.map(item => item.id).join()} items={items}/>
      <div className="row tools">
      <label className="search">
        <Search size={18}/>
        <input type="search" aria-label="Search projects" placeholder="Search projects or tools" value={query}
          onChange={event => setQuery(event.target.value)} />
      </label>
      <div className="filters" role="group" aria-label="Filter projects">
        {Object.entries({ All: 'All', ...categories }).map(([key, label]) =>
          <button key={key} aria-pressed={key === filter} onClick={() => setFilter(key)}>{label}</button>
        )}
      </div>
      </div>
      <div role="status" className="result">{items.length ? items.length + (items.length === 1 ? ' project' : ' projects') : 'No matches. Try a different search or category.'}</div>
    </>}
    <div className="grid">{items.map(item =>
      <article key={item.id} id={'project-' + item.id} tabIndex={-1}>
        {item.image ? <Screenshot item={item}/> :
          <div className={'project-art ' + item.id} aria-hidden="true">
            <item.icon size={62} strokeWidth={1.4}/>{item.title}
          </div>}
        <div className="body">
          <small>{categories[item.category]}</small>
          <h3>{item.title}</h3>
          {item.stack && <div className="stack">{item.stack}</div>}
          <p>{item.description}</p>
          <div className="links project-links">
            {[item.link, item.demo].filter(Boolean).map(url => {
              const label = url.includes('github.com') ? 'View code' : 'Live demo';
              return <a key={url} href={url} aria-label={label + ' for ' + item.title}>
                {label} <ArrowUpRight size={17}/>
              </a>;
            })}
          </div>
        </div>
      </article>
    )}</div>
  </section>;
}
