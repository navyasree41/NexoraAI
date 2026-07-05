"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bot, Loader2, Send, Sparkles, User } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { advisorPrompts } from "@/data/mock-data";
import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-primary text-primary-foreground" : "bg-muted"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div className={cn("max-w-[80%] space-y-2", isUser ? "items-end" : "items-start")}>
        <Card
          className={cn(
            "p-4",
            isUser
              ? "bg-primary text-primary-foreground border-0"
              : "glass-card border-0"
          )}
        >
          <div
            className={cn(
              "text-sm leading-relaxed whitespace-pre-wrap",
              isUser ? "text-primary-foreground" : ""
            )}
          >
            {message.content.split("\n").map((line, i) => {
              const boldMatch = line.match(/\*\*(.+?)\*\*/g);
              if (boldMatch) {
                let processed = line;
                boldMatch.forEach((match) => {
                  processed = processed.replace(
                    match,
                    `<strong>${match.slice(2, -2)}</strong>`
                  );
                });
                return (
                  <p
                    key={i}
                    className="mb-1"
                    dangerouslySetInnerHTML={{ __html: processed }}
                  />
                );
              }
              return (
                <p key={i} className="mb-1">
                  {line}
                </p>
              );
            })}
          </div>
        </Card>
        {!isUser && message.confidence && (
          <div className="flex items-center gap-2 px-1">
            <Badge variant="secondary" className="text-[10px]">
              <Sparkles className="mr-1 h-3 w-3" />
              {message.confidence}% confidence
            </Badge>
            {message.sources?.map((source) => (
              <Badge key={source} variant="outline" className="text-[10px]">
                {source}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function AdvisorPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm your AI Decision Advisor. I analyze community data to provide evidence-based recommendations with full explainability.\n\nAsk me about priorities, policy comparisons, or impact predictions.",
      timestamp: new Date().toISOString(),
      confidence: 95,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: messages }),
      });
      const data = await response.json();
      setMessages((prev) => [...prev, data]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content:
            "I apologize, but I encountered an error. Please try again or check your connection.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <PageHeader
        title="AI Decision Advisor"
        subtitle="Evidence-based decision intelligence with full explainability."
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {advisorPrompts.map((prompt) => (
          <Button
            key={prompt}
            variant="outline"
            size="sm"
            className="rounded-full text-xs"
            onClick={() => sendMessage(prompt)}
            disabled={loading}
          >
            {prompt}
          </Button>
        ))}
      </div>

      <Card className="flex flex-1 flex-col overflow-hidden glass-card border-0">
        <ScrollArea className="flex-1 p-4 lg:p-6">
          <div className="space-y-6">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing community data...
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="border-t p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about priorities, policies, or impact predictions..."
              className="flex-1 border-0 bg-muted/50"
              disabled={loading}
            />
            <Button type="submit" size="icon" disabled={loading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
