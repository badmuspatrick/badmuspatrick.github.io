// Everything that differs between Ghana and Nigeria.
// Edit shared/countries.js, then run: node shared/build.mjs (it copies this file into both apps and the site)
const Gigpay = (() => {
  const COUNTRIES = {
    GH: {
      whatsapp: '233206745479',   // your number for Ghana, with country code, digits only
      limit: 200,                 // most a helper may carry, in GH₵
      name: 'Ghana', dial: '233', digits: 9, unit: 'GH₵', smallAmount: 'GH₵10', tourPrice: 'GH₵40', tourName: 'Ama',
      places: ['Accra', 'Kumasi'], placeQ: 'Which city?', placeL: 'City', placesText: 'Accra and Kumasi',
      areaEg: 'Such as Madina or Asokwa', workEg: 'Madina', sampleWhere: 'Madina, Accra, blue gate behind the school', far: 'Anywhere in the city', gps: true,
      pay: 'mobile money', payTo: 'mobile money number', payEg: '024 000 0000, Gigpay', helperPayTo: 'mobile money', id: 'Ghana Card',
      langs: ['English', 'Twi', 'Ga', 'Ewe', 'Hausa', 'Dagbani', 'Other'],
      moves: ['On foot', 'Trotro', 'Bicycle', 'Motorbike', 'Tricycle', 'Car'], drives: ['Motorbike', 'Tricycle', 'Car']
    },
    NG: {
      whatsapp: '233206745479',   // your number for Nigeria. Change it here when you have a Nigerian one
      limit: 20000,               // most a helper may carry, in ₦. A placeholder: check it before you launch
      name: 'Nigeria', dial: '234', digits: 10, unit: '₦', smallAmount: '₦1,000', tourPrice: '₦5,000', tourName: 'Tola',
      places: ['Lagos', 'Ogun'], placeQ: 'Which state?', placeL: 'State', placesText: 'Lagos and Ogun State',
      areaEg: 'Such as Yaba or Abeokuta', workEg: 'Yaba', sampleWhere: 'Yaba, Lagos, blue gate behind the school', far: 'Anywhere in the state', gps: false,
      pay: 'bank transfer', payTo: 'bank account details', payEg: 'Bank, account number, Gigpay', helperPayTo: 'bank account', id: 'NIN slip',
      langs: ['English', 'Pidgin', 'Yoruba', 'Igbo', 'Hausa', 'Other'],
      moves: ['On foot', 'Danfo or bus', 'Keke', 'Bicycle', 'Motorbike', 'Car'], drives: ['Motorbike', 'Car']
    }
  };
  const ZONES = {'Africa/Accra': 'GH', 'Africa/Abidjan': 'GH', 'Africa/Lagos': 'NG'};
  const guess = zone => ZONES[zone] ?? null;

  // The customer app writes "area, place, house, GPS address". The team page can add "(full address ...)" after the place.
  const PLACE = new RegExp(`^.*?,\\s*(${Object.values(COUNTRIES).flatMap(c => c.places).join('|')})(?=\\s*(?:,|\\(|$))`, 'i');
  const countryOf = where => {
    const place = String(where ?? '').match(PLACE)?.[1].toLowerCase();
    return Object.keys(COUNTRIES).find(c => COUNTRIES[c].places.some(p => p.toLowerCase() === place)) ?? null;
  };
  const areaOnly = where => String(where ?? '').match(PLACE)?.[0] ?? String(where ?? '').split(',')[0];

  // Reads 5000, 5,000, 5 000, 5k, 5 thousand, ₦5,000 and N5000 as the same amount
  const amount = v => {
    const m = String(v ?? '').replace(/,/g, '').replace(/(\d)\s+(?=\d{3}(?!\d))/g, '$1').match(/^\s*(?:GH₵|GHS|₵|₦|NGN|N|#)?\s*(\d*\.?\d+)\s*(k\b|thousand\b)?/i);
    return m ? parseFloat(m[1]) * (m[2] ? 1000 : 1) : NaN;
  };
  const money = (n, c) => COUNTRIES[c].unit + Number(n).toLocaleString('en-GB', {maximumFractionDigits: 2});

  // A local number gets the code of country c. A full number from either country is kept.
  const waNumber = (text, c) => {
    const d = String(text ?? '').replace(/\D/g, '').replace(/^00/, '');
    for (const {dial, digits} of Object.values(COUNTRIES)) {
      const rest = d.slice(dial.length).replace(/^0/, '');
      if (d.startsWith(dial) && rest.length === digits) return dial + rest;
    }
    const {dial, digits} = COUNTRIES[c];
    return d.startsWith('0') && d.length === digits + 1 ? dial + d.slice(1) : '';
  };
  // A number that starts with 0 must be complete for country c. Other numbers can be from anywhere.
  const phoneOk = (text, c) => {
    const d = String(text ?? '').replace(/\D/g, '');
    return d.length >= (d.startsWith('0') ? COUNTRIES[c].digits + 1 : 9);
  };
  return {COUNTRIES, guess, countryOf, areaOnly, amount, money, waNumber, phoneOk};
})();
