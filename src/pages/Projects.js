import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import sneakerHubImage from '../Assets/Images/Sneaker.hub.png';
import todoImage from '../Assets/Images/To-do.png';
import agropediaImage from '../Assets/Images/Agropedia.png';
import scholarshipImage from '../Assets/Images/Scholarship.png';
import { CloudSun } from 'lucide-react';
import briefly from '../Assets/Images/Briefly.png';
import indexwise from '../Assets/Images/Indexwise.png';
import genesis from '../Assets/Images/Genesis.png';
import daymark from '../Assets/Images/Daymark.png';
import movieImage from '../Assets/Images/movie.png';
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
    id: 6,
    title: 'Movie Recommendation System',
    description: 'I cleaned movie titles, converted them to TF-IDF vectors and used cosine similarity to suggest films in an interactive Jupyter notebook.',
    image: movieImage,
    link: 'https://github.com/Joshoua1/Movie_Recommendation_system',
    category: 'ml'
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

export default function Projects({ featured = false }) {
  const [filter, setFilter] = useState('All');
  const items = projects.filter(item => featured ? item.featured : filter === 'All' || item.category === filter);
  const Title = featured ? 'h2' : 'h1';
  return <section>
    <div className="row">
      <Title>{featured ? 'Selected projects' : 'Projects'}</Title>
      {featured && <Link to="/projects">All projects →</Link>}
    </div>
    {!featured && <>
      <p>Explore my work in machine learning, simulations and web development.</p>
      <div className="filters" role="group" aria-label="Filter projects">
        {Object.entries({ All: 'All', ...categories }).map(([key, label]) =>
          <button key={key} aria-pressed={key === filter} onClick={() => setFilter(key)}>{label}</button>
        )}
      </div>
    </>}
    <div className="grid">{items.map(item =>
      <article key={item.id}>
        {item.image ? <img loading="lazy" src={item.image} alt="" /> :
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
