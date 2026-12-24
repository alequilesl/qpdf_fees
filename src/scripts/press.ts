/**
 * Notificación táctil/visual de pulsación para botones (comportamiento original).
 */
export function addPressFeedback(elements: Iterable<Element>): void {
  elements.forEach((element) => {
    const el = element as HTMLElement;
    el.addEventListener('mousedown', () => {
      el.style.transform = 'scale(0.96)';
    });
    el.addEventListener('mouseup', () => {
      el.style.transform = 'scale(1)';
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'scale(1)';
    });
  });
}
