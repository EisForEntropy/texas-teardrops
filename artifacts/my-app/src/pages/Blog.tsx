import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { posts, formatDate } from "@/lib/blog";

export default function Blog() {
  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  const [featured, ...rest] = posts;

  return (
    <main className="pt-16 bg-background">
      {/* Page header */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-3">
            Journal
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-foreground mb-5">
            Stories & guides
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
            Trip reports, destination guides, and tips for getting the most out
            of your Texas outdoor adventures.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Featured post */}
          <Link href={`/blog/${featured.slug}`}>
            <article className="group grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-border bg-card mb-12 hover:shadow-xl transition-shadow duration-300 cursor-pointer">
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase bg-accent/90 text-accent-foreground px-3 py-1.5 rounded-full">
                    <Tag size={10} /> {featured.category}
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <p className="text-xs text-muted-foreground mb-3 flex items-center gap-3">
                  <span>{formatDate(featured.date)}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {featured.readMin} min read
                  </span>
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-snug group-hover:text-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <span className="flex items-center gap-2 text-sm font-medium text-primary">
                  Read article <ArrowRight size={15} />
                </span>
              </div>
            </article>
          </Link>

          {/* Remaining posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full flex flex-col">
                  <div className="relative h-52 overflow-hidden shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase bg-accent/90 text-accent-foreground px-3 py-1.5 rounded-full">
                        <Tag size={10} /> {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs text-muted-foreground mb-3 flex items-center gap-3">
                      <span>{formatDate(post.date)}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {post.readMin} min read
                      </span>
                    </p>
                    <h2 className="font-serif text-xl font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <span className="flex items-center gap-2 text-sm font-medium text-primary mt-5">
                      Read article <ArrowRight size={14} />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
