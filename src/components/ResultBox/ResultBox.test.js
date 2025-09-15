import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ResultBox from './ResultBox';

describe('Component ResultBox', () => {
  it('should render without crashing', () => {
    render(<ResultBox from="PLN" to="USD" amount={100} />);
  });

  it('should render proper info about conversion PLN -> USD', () => {
    render(<ResultBox from="PLN" to="USD" amount={100} />);
    expect(screen.getByTestId('output')).toHaveTextContent('PLN 100.00 = $28.57');
  });
it('should render proper info for multiple PLN -> USD amounts', () => {
  const cases = [
    { amount: 1,   expected: 'PLN 1.00 = $0.29'  },
    { amount: 2,   expected: 'PLN 2.00 = $0.57'  },
    { amount: 20,  expected: 'PLN 20.00 = $5.71' },
    { amount: 12,  expected: 'PLN 12.00 = $3.43' },
    { amount: 100, expected: 'PLN 100.00 = $28.57' },
  ];

  // 1. pierwszy render
  const { rerender } = render(<ResultBox from="PLN" to="USD" amount={cases[0].amount} />);
  expect(screen.getByTestId('output')).toHaveTextContent(cases[0].expected);

  // 2. kolejne przypadki — bez dokładania nowych elementów do DOM
  for (let i = 1; i < cases.length; i++) {
    rerender(<ResultBox from="PLN" to="USD" amount={cases[i].amount} />);
    expect(screen.getByTestId('output')).toHaveTextContent(cases[i].expected);
  }
});
  it('should render proper info about conversion USD -> PLN', () => {
    render(<ResultBox from="USD" to="PLN" amount={100} />);
    expect(screen.getByTestId('output')).toHaveTextContent('$100.00 = PLN 350.00');
  });

  it('should render proper info for multiple USD -> PLN amounts', () => {
    const cases = [
      { amount: 1,   expected: '$1.00 = PLN 3.50'   },
      { amount: 2,   expected: '$2.00 = PLN 7.00'   },
      { amount: 12,  expected: '$12.00 = PLN 42.00' },
      { amount: 20,  expected: '$20.00 = PLN 70.00' },
      { amount: 100, expected: '$100.00 = PLN 350.00' },
    ];

    const { rerender } = render(<ResultBox from="USD" to="PLN" amount={cases[0].amount} />);
    expect(screen.getByTestId('output')).toHaveTextContent(cases[0].expected);

    for (let i = 1; i < cases.length; i++) {
      rerender(<ResultBox from="USD" to="PLN" amount={cases[i].amount} />);
      expect(screen.getByTestId('output')).toHaveTextContent(cases[i].expected);
    }
  });

it('should render proper info when currency is the same (PLN -> PLN)', () => {
  const cases = [1, 2, 12, 20, 100];

  const { rerender } = render(<ResultBox from="PLN" to="PLN" amount={cases[0]} />);
  expect(screen.getByTestId('output')).toHaveTextContent('PLN 1.00 = PLN 1.00');

  for (let i = 1; i < cases.length; i++) {
    rerender(<ResultBox from="PLN" to="PLN" amount={cases[i]} />);
    const v = cases[i].toFixed(2);
    expect(screen.getByTestId('output')).toHaveTextContent(`PLN ${v} = PLN ${v}`);
  }
});

it('should render proper info when currency is the same (USD -> USD)', () => {
  const cases = [1, 2, 12, 20, 100];

  const { rerender } = render(<ResultBox from="USD" to="USD" amount={cases[0]} />);
  expect(screen.getByTestId('output')).toHaveTextContent('$1.00 = $1.00');

  for (let i = 1; i < cases.length; i++) {
    rerender(<ResultBox from="USD" to="USD" amount={cases[i]} />);
    const v = cases[i].toFixed(2);
    expect(screen.getByTestId('output')).toHaveTextContent(`$${v} = $${v}`);
  }
});


 });
