import PropTypes from 'prop-types';
import { convertUSDToPLN } from './../../utils/convertUSDToPLN';
import { convertPLNToUSD } from './../../utils/convertPLNToUSD';
import { formatAmountInCurrency } from './../../utils/formatAmountInCurrency';
import { useMemo } from 'react';
import styles from './ResultBox.module.scss';

const ResultBox = ({ from, to, amount }) => {
  // obliczamy wartość po konwersji (jako sformatowany string)
  const convertedAmount = useMemo(() => {
    if (from === 'USD' && to === 'PLN') return convertUSDToPLN(amount);   // np. "PLN 35.00"
    if (from === 'PLN' && to === 'USD') return convertPLNToUSD(amount);   // np. "$28.57"
    // ta sama waluta: pokazujemy tę samą kwotę w tej samej walucie
    return formatAmountInCurrency(amount, from);                           // np. "PLN 100.00" albo "$10.00"
  }, [from, to, amount]);

  // format wejściowej kwoty (lewa strona)
  const formattedAmount = useMemo(
    () => formatAmountInCurrency(amount, from),                            // np. "PLN 100.00"
    [amount, from]
  );

  // GŁÓWNY KONTENER WYNIKU -> TU DAJEMY data-testid="output"
  return (
    <div data-testid="output" className={styles.result}>
      {formattedAmount} = {convertedAmount}
    </div>
  );
};

ResultBox.propTypes = {
  from: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
};

export default ResultBox;
