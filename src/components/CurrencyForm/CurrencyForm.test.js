import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CurrencyForm from './CurrencyForm';

describe('Component CurrencyForm', () => {
  it('should render without crashing', () => {
    render(<CurrencyForm action={() => {}} />);
  });

  it('should call action callback once on button click', async () => {
    const action = jest.fn(); // mock funkcji
    render(<CurrencyForm action={action} />);
    
    const button = screen.getByText('Convert');
    await userEvent.click(button);

    expect(action).toHaveBeenCalledTimes(1);
  });

  it('should call action callback with proper data on form submit', async () => {
    const action = jest.fn();
    render(<CurrencyForm action={action} />);

    await userEvent.type(screen.getByTestId('amount'), '100');
    await userEvent.selectOptions(screen.getByTestId('from'), 'PLN');
    await userEvent.selectOptions(screen.getByTestId('to'), 'USD');
    await userEvent.click(screen.getByText('Convert'));

    expect(action).toHaveBeenCalledTimes(1);
    expect(action).toHaveBeenCalledWith({
      amount: '100', // string, zgodnie z Kodillą
      from: 'PLN',
      to: 'USD',
    });
  });
});
