import Link from "next/link";
import { notFound } from "next/navigation";
import blogs from "../../../../data/blogs.json";

// Generate every blog page at build time from the JSON file.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) notFound();

  const description = blog.description.replace(/\s+/g, " ").trim().slice(0, 160);

  return {
    title: blog.title,
    description,
    alternates: { canonical: `/blogs/${blog.slug}` },
    openGraph: {
      title: blog.title,
      description,
      type: "article",
      url: `/blogs/${blog.slug}`,
      ...(blog.thumbnail ? { images: [blog.thumbnail] } : {}),
    },
  };
}

export default async function SingleBlogPage({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) notFound();

  return (
    <section className="bg-it-bg text-navy">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blogs" className="hover:text-primary">Blogs</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{blog.title}</span>
        </nav>

        <article className="overflow-hidden rounded-xl border border-(--mfg-border) bg-white">
          <header className="px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {blog.title}
            </h1>
          </header>

          {blog.thumbnail && (
            <img
              src={blog.thumbnail}
              alt=""
              className="aspect-video w-full bg-it-bg object-cover"
            />
          )}

          <div className="px-6 pb-10 pt-6 sm:px-10 lg:px-14">
            <div className="whitespace-pre-line break-words text-lg leading-loose text-text-muted">
              {blog.description}
            </div>
          </div>
        </article>

        <Link
          href="/blogs"
          className="mt-8 inline-block font-semibold text-primary hover:underline"
        >
          <span aria-hidden="true">←</span> Back to all blogs
        </Link>
      </div>
    </section>
  );
}
