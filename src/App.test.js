import { render, screen, fireEvent } from '@testing-library/react';
import Projects from './pages/Projects';

jest.mock('react-router-dom', () => ({ Link: 'a' }), { virtual: true });

test('filters recent projects by category', () => {
  render(<Projects />);
  expect(screen.getAllByRole('article')).toHaveLength(12);
  for (const [name, title, count] of [
    ['Web', 'Agro Pedia', 7],
    ['AI & machine learning', 'Indexwise', 5]
  ]) {
    fireEvent.click(screen.getByRole('button', { name }));
    expect(screen.getAllByRole('article')).toHaveLength(count);
    expect(screen.getByRole('heading', { name: title, level: 3 })).toBeInTheDocument();
  }
});

test('features the three selected projects', () => {
  render(<Projects featured />);
  expect(screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent))
    .toEqual(['Indexwise', 'Briefly', 'Genesis']);
});

test('combines technology search with category filters', () => {
  render(<Projects />);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'TF-IDF' } });
  expect(screen.getAllByRole('article')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Web' }));
  expect(screen.getByRole('status')).toHaveTextContent('No matches');
});

test('carousel navigates and resets to the filtered results', () => {
  render(<Projects />);
  fireEvent.click(screen.getByRole('button', { name: 'Next project' }));
  expect(screen.getByRole('heading', {level: 2})).toHaveTextContent('Reelpick');
  expect(screen.getByRole('link', {name: 'Live demo for Reelpick'}))
    .toHaveAttribute('href', 'https://movie-recommendation-system-snowy.vercel.app/');
  fireEvent.change(screen.getByRole('searchbox'), {target: {value: 'SkyBloom'}});
  expect(screen.getByRole('heading', {level: 2})).toHaveTextContent('SkyBloom');
  expect(screen.queryByRole('button', {name: 'Next project'})).toBeNull();
});
