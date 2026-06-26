import { useEffect } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, Tag, Play } from "lucide-react";
import { getPost, posts, formatDate, BlogVideo } from "@/lib/blog";
import NotFound from "./not-found";

function YouTubeEmbed({ videoId, title }: { videoId: string; title?: string }) {
  return (
    <div className="my-8 rounded-xl overflow-hidden border border-border shadow-sm">
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title ?? "Video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
}

function VideoCard({ video }: { video: BlogVideo }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl overflow-hidden border border-border bg-card hover:shadow-md transition-shadow"
    >
      <div className="relative">
        <img
          src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
          alt={video.title}
          className="w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
            <Play size={18} className="text-stone-900 ml-1" />
          </div>
        </div>
      </div>
      <div className="p-4">
        <p className="font-semibold text-sm text-foreground leading-snug mb-1">{video.title}</p>
        {video.description && (
          <p className="text-xs text-muted-foreground leading-relaxed">{video.description}</p>
        )}
      </div>
    </a>
  );
}

function renderBody(body: string) {
  return body.split("\n\n").map((block, i) => {
    // YouTube inline embed: [youtube:VIDEO_ID]
    if (block.trim().startsWith("[youtube:") && block.trim().endsWith("]")) {
      const videoId = block.trim().slice(9, -1);
      return <YouTubeEmbed key={i} videoId={videoId} />;
    }
    if (block.startsWith("## ")) {
      return (
        <h2 key={i} className="font-serif text-2xl font-bold text-foreground mt-10 mb-4">
          {block.replace("## ", "")}
        </h2>
      );
    }
    if (block.startsWith("**") && block.includes(":**")) {
      const colonIdx = block.indexOf(":**");
      const label = block.slice(2, colonIdx);
      const rest = block.slice(colonIdx + 3);
      return (
        <p key={i} className="text-muted-foreground leading-relaxed mb-5">
          <strong className="text-foreground font-semibold">{label}:</strong> {rest}
        </p>
      );
    }
    if (block.startsWith("- ")) {
      const items = block.split("\n").filter((l) => l.startsWith("- "));
      return (
        <ul key={i} className="list-disc list-inside space-y-1.5 my-5">
          {items.map((item, j) => (
            <li key={j} className="text-muted-foreground">
              {item.replace(/^- /, "")}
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
  });
}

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

      {/* Article */}
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-14">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft size={15} /> Back to Journal
        </Link>

        <div className="text-base">{renderBody(post.body)}</div>

        {/* Highlighted videos (single or few) */}
        {post.videos && post.videos.length > 0 && (
          <div className="mt-12 pt-10 border-t border-border">
            <h3 className="font-serif text-xl font-bold text-foreground mb-6">
              {post.videos.length === 1 ? "Watch" : "Watch these"}
            </h3>
            {post.videos.length === 1 ? (
              <>
                <YouTubeEmbed
                  videoId={post.videos[0].youtubeId}
                  title={post.videos[0].title}
                />
                {post.videos[0].description && (
                  <p className="text-sm text-muted-foreground -mt-4 mb-4">
                    {post.videos[0].description}
                  </p>
                )}
              </>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {post.videos.map((v) => (
                  <VideoCard key={v.youtubeId} video={v} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Playlist */}
        {post.playlist && (
          <div className="mt-12 pt-10 border-t border-border">
            <div className="mb-6">
              <h3 className="font-serif text-xl font-bold text-foreground">
                {post.playlist.title}
              </h3>
              {post.playlist.description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {post.playlist.description}
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {post.playlist.videos.map((v) => (
                <VideoCard key={v.youtubeId} video={v} />
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-14 p-8 rounded-2xl bg-primary text-primary-foreground text-center">
          <h3 className="font-serif text-2xl font-bold mb-3">
            Ready to experience it yourself?
          </h3>
          <p className="text-primary-foreground/75 text-sm mb-6">
            Browse our fleet of luxury teardrop campers and reserve yours today.
          </p>
          <Link
            href="/teardrops"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-medium text-sm px-7 py-3 rounded-full hover:bg-accent/90 transition-colors"
          >
            View Our Teardrops <ArrowLeft size={14} className="rotate-180" />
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
