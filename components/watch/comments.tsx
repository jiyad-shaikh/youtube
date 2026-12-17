"use client";

import { useState } from "react";
import { Send, ThumbsUp } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Comment {
  id: number;
  name: string;
  time: string;
  text: string;
  likes: number;
}

const initialComments: Comment[] = [
  { id: 1, name: "Alex Johnson", time: "2 hours ago", text: "Really helpful tutorial! The explanation was clear and easy to follow.", likes: 124 },
  { id: 2, name: "Sarah Khan", time: "1 day ago", text: "I've been looking for a tutorial like this. Thanks for sharing!", likes: 56 },
  { id: 3, name: "Developer X", time: "2 days ago", text: "Great content. Looking forward to the next video.", likes: 32 },
];

export default function Comments() {
  const [comments, setComments] = useState(initialComments);
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());
  const [text, setText] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;

    setComments((current) => [{ id: Date.now(), name: "You", time: "Just now", text: value, likes: 0 }, ...current]);
    setText("");
  };

  const toggleLike = (id: number) =>
    setLikedIds((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <section className="mt-8">
      <h2 className="mb-6 text-xl font-bold">{comments.length} Comments</h2>

      <form onSubmit={handleSubmit} className="mb-8 flex items-start gap-3">
        <Avatar>
          <AvatarFallback>Y</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Add a comment..."
            aria-label="Add a comment"
            className="w-full border-b bg-transparent pb-2 text-sm outline-none transition-colors focus:border-foreground"
          />
          <div className="mt-3 flex justify-end">
            <Button type="submit" size="sm" disabled={!text.trim()} className="rounded-full">
              <Send size={15} />
              Comment
            </Button>
          </div>
        </div>
      </form>

      <ul className="space-y-7">
        {comments.map((comment) => {
          const liked = likedIds.has(comment.id);

          return (
            <li key={comment.id} className="flex gap-3">
              <Avatar>
                <AvatarFallback>{comment.name[0]}</AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-sm font-semibold">@{comment.name.replace(/\s+/g, "").toLowerCase()}</span>
                  <span className="text-xs text-muted-foreground">{comment.time}</span>
                </div>

                <p className="text-sm leading-6">{comment.text}</p>

                <button
                  onClick={() => toggleLike(comment.id)}
                  aria-pressed={liked}
                  className={cn("mt-2 flex items-center gap-1 text-xs text-muted-foreground", liked && "text-blue-500")}
                >
                  <ThumbsUp size={15} fill={liked ? "currentColor" : "none"} />
                  {comment.likes + (liked ? 1 : 0)}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
