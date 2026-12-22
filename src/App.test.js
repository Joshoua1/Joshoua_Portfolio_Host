import { render, screen, fireEvent } from '@testing-library/react';
import Projects from './pages/Projects';

jest.mock('react-router-dom', () => ({ Link: 'a' }), { virtual: true });

test('filters projects and avoids misdirecting weather visitors', () => {
  render(<Projects />);
  expect(screen.getAllByRole('article')).toHaveLength(8);
  fireEvent.click(screen.getByText('Web'));
  expect(screen.getAllByRole('article')).toHaveLength(5);
  expect(screen.getByText('Simple Weather Application').closest('article').querySelector('a')).toBeNull();
  fireEvent.click(screen.getByText('Machine learning', { selector: 'button' }));
  expect(screen.getAllByRole('article')).toHaveLength(3);
});
