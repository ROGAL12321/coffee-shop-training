/**
 * TRAINING: celowo renderuje HTML z pola `description` bez sanitizacji (XSS).
 * Używaj tylko w środowisku szkoleniowym — patrz README (disclaimer).
 */
export function TaskDescriptionHtml({ html }: { html: string }) {
  return (
    <div
      className="training-html"
      data-training-xss="true"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
