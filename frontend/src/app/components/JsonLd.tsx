/**
 * Renders a JSON-LD block. Server component — adds no client JavaScript.
 *
 * `<` is escaped so a stray closing tag inside any string value cannot break
 * out of the script element.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
