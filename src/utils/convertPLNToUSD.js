export const convertPLNToUSD = (pln) => {
  const RATE = 3.5;

  // 1) Brak argumentu → NaN
  if (typeof pln === 'undefined') return NaN;

  // 2) Tekst → NaN (dokładnie tego wymagają testy z modułu)
  if (typeof pln === 'string') return NaN;

  // 3) Inne typy niż number/string → "Error"
  if (typeof pln !== 'number') return 'Error';

  // 4) Ujemne liczby → "$0.00"
  if (pln < 0) return '$0.00';

  // 5) Poprawne liczby → format walutowy z zaokrągleniem do 2 miejsc
  const usd = pln / RATE;
  return `$${usd.toFixed(2)}`;
};
