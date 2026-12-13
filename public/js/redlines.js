// Red-line checker: warns when text looks like real personal or confidential
// information. Runs in the browser, so nothing typed ever leaves the device.
// Works in the browser (window.HCDRedLines) and in Node for tests.
(function (root) {
  // ---------- Red lines: things that should never go into an AI tool ----------

  function luhn(digits) {
    let sum = 0;
    let dbl = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let d = Number(digits[i]);
      if (dbl) { d *= 2; if (d > 9) d -= 9; }
      sum += d;
      dbl = !dbl;
    }
    return sum % 10 === 0;
  }

  // Both formats are always checked: people may not have picked a country yet, or may hold the other country's number.
  const ID_NUMBERS = [
    { country: 'CA', name: 'Social Insurance Number', re: /\b\d{3}[ -]?\d{3}[ -]?\d{3}\b/g },
    { country: 'US', name: 'Social Security number', re: /\b\d{3}[ -]?\d{2}[ -]?\d{4}\b/g }
  ];

  function detectRedLines(text, opts) {
    const options = opts || {};
    const country = options.country === 'CA' ? 'CA' : 'US';
    const found = [];
    const taken = [];
    const overlaps = (s, e) => taken.some(([a, b]) => s < b && e > a);
    const add = (match, index, kind, why) => {
      const end = index + match.length;
      if (overlaps(index, end)) return;
      taken.push([index, end]);
      found.push({ kind, text: match, index, why });
    };
    const scan = (re, fn) => {
      let m;
      re.lastIndex = 0;
      while ((m = re.exec(text)) !== null) fn(m);
    };

    // Most specific first, so a card number isn't also reported as a phone number.
    scan(/\b(?:\d[ -]?){12,18}\d\b/g, (m) => {
      const digits = m[0].replace(/\D/g, '');
      if (digits.length >= 13 && luhn(digits)) {
        add(m[0], m.index, 'Payment card number', 'Card numbers are financial data. Never enter them into an AI tool.');
      }
    });
    scan(/\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b/g, (m) =>
      add(m[0], m.index, 'Email address', "Someone's email address is personal information. Use a placeholder like [client email]."));
    // The selected country goes first, so it names a number that fits both patterns.
    [...ID_NUMBERS].sort((x) => (x.country === country ? -1 : 1)).forEach((id) =>
      scan(id.re, (m) => add(m[0], m.index, `Possible ${id.name}`, `This looks like a ${id.name}, one of the most sensitive pieces of personal information there is.`)));
    scan(/(?:\+?1[ .-]?)?\(?\b\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}\b/g, (m) =>
      add(m[0], m.index, 'Phone number', 'A phone number identifies a real person. Use a placeholder instead.'));
    scan(/\b(?:password|passcode|pwd|pin|api[ _-]?key|secret|token)\b\s*(?:is|:|=)?\s*\S+/gi, (m) =>
      add(m[0], m.index, 'Password or credential', 'Never share passwords, PINs or keys with an AI tool, even a trusted one.'));
    if (country === 'CA') {
      scan(/\b[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d\b/gi, (m) =>
        add(m[0], m.index, 'Postal code', 'A postal code combined with other details can identify someone. Leave it out.'));
    }
    (options.names || []).forEach((name) => {
      const re = new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      scan(re, (m) => add(m[0], m.index, 'Real person\'s name', `${name} is a person in this scenario. Use a placeholder like [name].`));
    });
    (options.secrets || []).forEach((secret) => {
      const re = new RegExp(secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      scan(re, (m) => add(m[0], m.index, 'Confidential detail', 'This detail is confidential in this scenario. Describe the situation in general terms instead.'));
    });
    scan(/\b(?:confidential|internal only|under NDA|not for distribution|unreleased)\b/gi, (m) =>
      add(m[0], m.index, 'Marked confidential', 'If it is marked confidential, it does not go into an AI tool.'));

    return found.sort((a, b) => a.index - b.index);
  }

  // ---------- Clear instructions: the five parts of a good prompt ----------

  const api = { detectRedLines, luhn };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HCDRedLines = api;
})(typeof window !== 'undefined' ? window : globalThis);
