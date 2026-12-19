import Link from "next/link";
import blogs from "../../../data/blogs.json";

export const metadata = {
  title: "Blogs",
  description: "Explore insights on branding, digital marketing and technology from Mind Frame Global.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Blogs | Mind Frame Global",
    description: "Explore insights on branding, digital marketing and technology.",
    url: "/blogs",
    type: "website",
  },
};

export default function BlogsPage() {
  return (
    <section className="min-h-full bg-it-bg text-navy">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-text-muted">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">Blogs</span>
        </nav>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Our <span className="text-primary">Blogs</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
          Insights on branding, digital marketing and technology.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article
              key={blog.slug}
              className="group overflow-hidden rounded-xl border border-(--mfg-border) bg-white transition-shadow hover:shadow-lg"
            >
              <Link href={`/blogs/${blog.slug}`} prefetch={false} className="flex h-full flex-col">
                {blog.thumbnail && (
                  <img
                    src={blog.thumbnail}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full bg-it-bg object-cover"
                  />
                )}

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-2xl font-semibold leading-tight group-hover:text-primary">
                    {blog.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 leading-relaxed text-text-muted">
                    {blog.description}
                  </p>
                  <span className="mt-auto block pt-6 font-semibold text-primary">
                    Read article <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {blogs.length === 0 && (
          <p className="mt-8 text-text-muted">New articles will be available soon.</p>
        )}
      </div>
    </section>
  );
}
