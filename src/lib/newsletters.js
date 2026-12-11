const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

// Works out year and month(s) from the many file-name styles in the archive,
// e.g. 1976-01.pdf, SS_9207-08.pdf, Ss_9906a.pdf, SS_2310_November.pdf, SS_2026_December.pdf
export function parseNewsletter(file) {
  const name = file.replace(/\.pdf$/i, '');
  let m = name.match(/^(?:SS_)?(19[7-9]\d|20[2-9]\d)[-_](.+)$/i);
  if (m) return build(file, +m[1], m[2]);
  m = name.match(/^SS_?(\d\d)_?(\d\d)(.*)$/i);
  if (m) return build(file, +m[1] >= 70 ? 1900 + +m[1] : 2000 + +m[1], m[2] + m[3]);
  return { file, year: null, order: 99, label: name };
}

function build(file, year, rest) {
  const words = rest.match(/[A-Za-z]{3,}/g);
  const nums = (rest.match(/\d{1,2}/g) || []).map(Number).filter((n) => n >= 1 && n <= 12);
  const extra = /^\d\d[a-z]$/i.test(rest) ? ' (extra)' : '';
  if (words) return { file, year, order: MONTHS.indexOf(words[0]) + 1 || 99, label: words.join(' & ') };
  if (nums.length) return { file, year, order: nums[0], label: nums.map((n) => MONTHS[n - 1]).join(' & ') + extra };
  return { file, year, order: 99, label: rest };
}

export const sortIssues = (a, b) =>
  (a.year ?? 0) - (b.year ?? 0) || a.order - b.order || a.file.localeCompare(b.file);
