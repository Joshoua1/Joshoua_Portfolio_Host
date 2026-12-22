import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import sneakerHubImage from '../Assets/Images/Sneaker.hub.png';
import todoImage from '../Assets/Images/To-do.png';
import agropediaImage from '../Assets/Images/Agropedia.png';
import scholarshipImage from '../Assets/Images/Scholarship.png';
import weatherImage from '../Assets/Images/simple weather.png';
import movieImage from '../Assets/Images/movie.png';
import House from '../Assets/Images/House_price.png';
import diabetes from '../Assets/Images/diabetes.png';

const projects = [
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
    link: 'https://to-do-list-eight-pearl.vercel.app/',
    category: 'web'
  },
  {
    id: 3,
    title: 'Agro Pedia',
    description: 'An agricultural information platform providing resources and knowledge for farmers.',
    image: agropediaImage,
    link: '', // Removed the redirect link
    category: 'web',
    noRedirect: true // Added a flag to identify this project as non-redirecting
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
    id: 5,
    title: 'Simple Weather Application',
    description: 'A basic weather application built with JavaScript and Weather Stack API.',
    image: weatherImage,
    link: '',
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
  const items = featured ? [projects[5], projects[3], projects[6]] : projects.filter(
    item => filter === 'All' || (filter === 'Web') === (item.category === 'web')
  );
  const Title = featured ? 'h2' : 'h1';
  return <section>
    <div className="row">
      <Title>{featured ? 'Selected projects' : 'Projects'}</Title>
      {featured ? <Link to="/projects">All projects →</Link> :
        <div className="filters">{['All', 'Web', 'Machine learning'].map(label =>
          <button key={label} aria-pressed={label === filter} onClick={() => setFilter(label)}>{label}</button>
        )}</div>}
    </div>
    <div className="grid">{items.map(item =>
      <article key={item.id}>
        <img loading="lazy" src={item.image} alt="" />
        <div className="body">
          <small>{item.category === 'web' ? 'Web development' : 'Machine learning'}</small>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.link && <a href={item.link} aria-label={'Open ' + item.title}>
            {item.link.includes('github.com') ? 'View code' : 'Live demo'} <ArrowUpRight size={17}/>
          </a>}
        </div>
      </article>
    )}</div>
  </section>;
}
