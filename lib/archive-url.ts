export const dateHref = (date: string) => `?date=${encodeURIComponent(date)}`;

export function openDate(date: string) {
  window.history.pushState({ fromGrid: true }, "", dateHref(date));
}

export function changeDate(date: string) {
  const fromGrid = window.history.state?.fromGrid;
  window.history.replaceState({ fromGrid }, "", dateHref(date));
}

export function closeDate() {
  if (window.history.state?.fromGrid) window.history.back();
  else window.history.replaceState(null, "", window.location.pathname); 
}