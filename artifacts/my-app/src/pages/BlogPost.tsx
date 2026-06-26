import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { getPost, posts, formatDate } from "@/lib/blog";
import NotFound from "./not-found";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPost(slug ?? "");

  useEffect(() => { window.scrollTo({ top: 0 }); }, [slug]);

  if (!post) return <NotFound />;

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main className="pt-16 bg-background">
      {/* Hero */}
      <div className="relative h-[55vh] min-h-[360px] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase bg-accent/90 text-accent-foreground px-3 py-1.5 rounded-full">
                <Tag size={10} /> {post.category}
              </span>
              <span className="text-white/60 text-xs flex items-center gap-1">
                <Clock size={12} /> {post.readMin} min read
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {post.title}
            </h1>
            <p className="text-white/60 text-sm mt-3">{formatDate(post.date)}</p>
          </div>
        </div>
      </div>

      {/* Article body */}
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-14">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft size={15} /> Back to Journal
        </Link>

        <div
          className="prose prose-stone dark:prose-invert max-w-none
            prose-headings:font-serif prose-headings:font-bold
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-p:text-muted-foreground prose-p:leading-relaxed
            prose-li:text-muted-foreground
            prose-strong:text-foreground
            prose-a:text-primary"
        >
          {post.body.split("\n\n").map((block, i) => {
            if (block.startsWith("## ")) {
              return (
                <h2 key={i} className="font-serif text-2xl font-bold text-foreground mt-10 mb-4">
                  {block.replace("## ", "")}
                </h2>
              );
            }
            if (block.startsWith("**") && block.includes(":**")) {
              const [label, ...rest] = block.split(":**");
              return (
                <p key={i} className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground font-semibold">
                    {label.replace("**", "")}:
                  </strong>{" "}
                  {rest.join(":**")}
                </p>
              );
            }
            if (block.startsWith("- ")) {
              const items = block.split("\n").filter((l) => l.startsWith("- "));
              return (
                <ul key={i} className="list-disc list-inside space-y-1 my-4">
                  {items.map((item, j) => (
                    <li key={j} className="text-muted-foreground">
                      {item.replace("- ", "")}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="text-muted-foreground leading-relaxed mb-5">
                {block}
              </p>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-14 p-8 rounded-2xl bg-primary text-primary-foreground text-center">
          <h3 className="font-serif text-2xl font-bold mb-3">
            Ready to experience it yourself?
          </h3>
          <p className="text-primary-foreground/75 text-sm mb-6">
            Browse our fleet of luxury teardrop campers and reserve yours today.
          </p>
          <Link
            href="/fleet"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-medium text-sm px-7 py-3 rounded-full hover:bg-accent/90 transition-colors"
          >
            View Our Fleet <ArrowLeft size={14} className="rotate-180" />
          </Link>
        </div>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="border-t border-border py-14">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-8">
              More from the journal
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}>
                  <article className="group flex gap-5 items-start cursor-pointer">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-24 h-20 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{formatDate(p.date)}</p>
                      <h4 className="font-serif text-base font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                        {p.title}
                      </h4>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
