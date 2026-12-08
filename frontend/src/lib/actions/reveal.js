/**
 * @file Svelte action that fades an element in once it scrolls into view
 * @author Samuel Batchelor
 */

// The class is only added once JS runs, so content stays visible without it
export function reveal(node) {
  node.classList.add("reveal");
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("visible");
        observer.disconnect();
      }
    },
    { threshold: 0.15 }
  );
  observer.observe(node);
  return { destroy: () => observer.disconnect() };
}
