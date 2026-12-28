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
    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
  }
});

test('features the three selected projects', () => {
  render(<Projects featured />);
  expect(screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent))
    .toEqual(['Indexwise', 'Briefly', 'Genesis']);
});
