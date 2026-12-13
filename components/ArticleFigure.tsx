import type { ArticleFigure as Figure } from "@/lib/content";

export function ArticleFigure({ figure }: { figure: Figure }) {
  const { title, layout, caption, items } = figure;
  if (!items?.length) return null;
  const showBars = layout === "bars" && items.every(item => typeof item.value === "number" && item.value >= 0);
  const maximum = Math.max(1, ...items.map(item => item.value ?? 0));
  const List = showBars ? "ul" : "ol";

  return (
    <figure className="article-figure">
      <figcaption>
        <strong>{title}</strong>
        {caption && <span>{caption}</span>}
      </figcaption>
      <List className={showBars ? "article-figure-bars" : "article-figure-process"}>
        {items.map(item => (
          <li key={item._key}>
            <div className="article-figure-item"><strong>{item.label}</strong><span>{item.detail}</span></div>
            {showBars && (
              <div className="article-figure-track" aria-hidden="true">
                <div style={{ width: `${100 * (item.value ?? 0) / maximum}%` }} />
              </div>
            )}
          </li>
        ))}
      </List>
    </figure>
  );
}
