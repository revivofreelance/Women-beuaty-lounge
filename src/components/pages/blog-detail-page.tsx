"use client";

import { blogPosts } from "@/lib/salon-data";
import { getImage } from "@/lib/salon-images";
import { useSalonStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/site/reveal";
import { ArrowLeft, ArrowRight, Clock, User, CalendarHeart, ChevronRight, Sparkles, Tag } from "lucide-react";

export function BlogDetailPage() {
  const { blogSlug, navigate, openBooking } = useSalonStore();
  const post = blogPosts.find((p) => p.slug === blogSlug) ?? blogPosts[0];
  const related = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);
  const more = related.length > 0 ? related : blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-secondary/30">
        <nav className="mx-auto flex max-w-3xl items-center gap-1.5 px-4 py-3 text-sm text-muted-foreground sm:px-6">
          <button onClick={() => navigate("home")} className="hover:text-primary">Home</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button onClick={() => navigate("blog")} className="hover:text-primary">Blog</button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-medium text-foreground">{post.title}</span>
        </nav>
      </div>

      {/* Article */}
      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Badge variant="secondary">{post.category}</Badge>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">{post.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><User className="h-4 w-4" />{post.author}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{post.readTime}</span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <img src={getImage(post.imageKey, post.imageIndex)} alt={post.title} className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover shadow-lg" />
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-8 text-pretty text-lg font-medium leading-relaxed text-foreground/90">{post.excerpt}</p>
          </Reveal>

          <div className="mt-6 space-y-5">
            {post.content.map((para, i) => (
              <Reveal key={i} delay={i * 40}>
                <p className="text-pretty leading-relaxed text-foreground/80">{para}</p>
              </Reveal>
            ))}
          </div>

          {/* Tags */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border/60 pt-6">
            <Tag className="h-4 w-4 text-muted-foreground" />
            {post.tags.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
          </div>

          {/* Author CTA */}
          <Reveal>
            <Card className="mt-10 overflow-hidden border-border/70 bg-secondary/30">
              <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Sparkles className="h-6 w-6" /></span>
                <div className="flex-1">
                  <h3 className="font-serif text-lg font-semibold">Want personalised advice from {post.author}?</h3>
                  <p className="text-sm text-muted-foreground">Book a consultation and get recommendations tailored to your hair, skin and lifestyle.</p>
                </div>
                <Button onClick={() => openBooking()} className="rounded-full bg-primary"><CalendarHeart className="mr-2 h-4 w-4" /> Book now</Button>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </article>

      {/* Related */}
      <section className="border-t border-border/60 bg-secondary/30 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-semibold">More to read</h2>
            <Button onClick={() => navigate("blog")} variant="ghost" className="rounded-full">All articles <ArrowRight className="ml-1 h-4 w-4" /></Button>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <Card key={p.slug} className="group cursor-pointer overflow-hidden border-border/70 transition-all hover:-translate-y-1 hover:shadow-lg" onClick={() => navigate("blog-detail", { blogSlug: p.slug })}>
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={getImage(p.imageKey, p.imageIndex)} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <CardContent className="p-5">
                  <Badge variant="secondary" className="text-xs">{p.category}</Badge>
                  <h3 className="mt-2 font-serif font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{p.excerpt}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
