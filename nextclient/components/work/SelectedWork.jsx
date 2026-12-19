import Link from "next/link";
import { creativeWork } from "../../data/creativeWork";
import { itSolutionWork } from "../../data/itSolutionWork";

// Only case studies are shared across pages. Match the exact service route slug.
export default function SelectedWork({ site = "creative", category }) {
  if (!category) return null;

  const work = site === "it-solutions" ? itSolutionWork : creativeWork;
  const related = work.filter((item) => item.services?.includes(category));
  if (!related.length) return null;

  return (
    <section className="selected-work">
      <div className="selected-work-heading">
        <div>
          <div className="service-section-label">SELECTED WORK</div>
          <h2>Related case studies.</h2>
        </div>
        <Link href={`/${site}/work`}>View all work →</Link>
      </div>
      <div className="selected-work-grid">
        {related.map((item) => (
          <article key={item.title}>
            <div className="selected-work-image">
              {item.image ? (
                <img src={item.image} alt={item.title} loading="lazy" />
              ) : (
                <span>{item.img}</span>
              )}
            </div>
            <div className="selected-work-copy">
              <small>{item.ind}</small>
              <h3>{item.title}</h3>
              <div className="selected-work-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
