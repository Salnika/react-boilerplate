import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import App from './App';

describe('App', () => {
  it('renders and updates the counter', async () => {
    const user = userEvent.setup();
    render(<App />);

    const count = screen.getByRole('status', { name: /current count/i });
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    const decrementButton = screen.getByRole('button', { name: /decrement/i });
    const resetButton = screen.getByRole('button', { name: /reset/i });

    expect(count).toHaveTextContent('0');

    await user.click(incrementButton);
    expect(count).toHaveTextContent('1');

    await user.click(incrementButton);
    expect(count).toHaveTextContent('2');

    await user.click(decrementButton);
    expect(count).toHaveTextContent('1');

    await user.click(resetButton);
    expect(count).toHaveTextContent('0');
  });
});
