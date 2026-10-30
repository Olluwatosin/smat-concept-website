import { Fragment } from "react";

/**
 * Minimal markdown renderer for article bodies.
 *
 * Deliberately not a markdown library: the input is our own content in a known
 * subset (## headings, paragraphs, "- " bullets, **bold**), so this keeps the
 * dependency count at zero and stays a server component — article text ships as
 * HTML with no client JavaScript, which is the whole point of the change.
 */

function inline(text: string, keyPrefix: string) {
  // **bold** — split on the delimiter and emphasise the odd-indexed parts.
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={`${keyPrefix}-b${i}`} className="text-white font-semibold">
        {part}
      </strong>
    ) : (
      <Fragment key={`${keyPrefix}-t${i}`}>{part}</Fragment>
    )
  );
}

export default function Prose({ content }: { content: string }) {
  const blocks = content.trim().split(/\n\n+/);

  return (
    <div className="max-w-none">
      {blocks.map((block, i) => {
        const key = `b${i}`;

        if (block.startsWith("## ")) {
          return (
            <h2
              key={key}
              className="font-display text-2xl md:text-3xl font-black text-white mt-12 mb-4 leading-tight scroll-mt-28"
            >
              {block.slice(3)}
            </h2>
          );
        }

        if (block.startsWith("- ")) {
          const items = block.split("\n").filter((l) => l.startsWith("- "));
          return (
            <ul key={key} className="space-y-3 my-6">
              {items.map((item, j) => (
                <li key={`${key}-${j}`} className="flex gap-3 text-gray-300 leading-relaxed">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0"
                    style={{ background: "#D4AF37" }}
                    aria-hidden="true"
                  />
                  <span>{inline(item.slice(2), `${key}-${j}`)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={key} className="text-gray-300 leading-[1.8] mb-5 text-[1.0625rem]">
            {inline(block, key)}
          </p>
        );
      })}
    </div>
  );
}
