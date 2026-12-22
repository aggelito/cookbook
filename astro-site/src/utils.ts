export function capitalizeFirstLetter(val: string) {
  return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}
// A single long compound can be wider than a multi-word heading on mobile.
export function headingSize(title: string) {
  if (/\p{L}{18}/u.test(title)) return 'compound';
  return title.length > 22 ? 'compact' : 'regular';
}
