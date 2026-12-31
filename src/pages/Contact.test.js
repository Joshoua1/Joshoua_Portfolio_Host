import { render, screen, fireEvent } from '@testing-library/react';
import Contact from './Contact';

test('keeps the draft until the server confirms submission', async () => {
  const original = global.fetch;
  global.fetch = jest.fn()
    .mockResolvedValueOnce({ status: 503, ok: false })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
  try {
    render(<Contact />);
    const message = screen.getByLabelText('Message');
    fireEvent.change(screen.getByLabelText('Your name'), {target:{value:'Visitor'}});
    fireEvent.change(screen.getByLabelText('Email address'), {target:{value:'visitor@example.org'}});
    fireEvent.change(message, {target:{value:'Hello & welcome'}});
    const send = screen.getByRole('button', {name:'Send message'});
    fireEvent.click(send);
    const draft = await screen.findByText(/Open email draft/);
    expect(draft.href).toContain('Hello%20%26%20welcome');
    expect(message).toHaveValue('Hello & welcome');
    fireEvent.click(send);
    await screen.findByText(/Message sent/);
    expect(message).toHaveValue('');
  } finally {
    global.fetch = original;
  }
});
