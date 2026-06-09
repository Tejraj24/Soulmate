import React, { useState, useEffect, useRef } from "react";
import { useRoute, Link } from "wouter";
import { AppLayout } from "@/components/layout/app-layout";
import { useGetMessages, useGetMatch, useSendMessage, useGenerateIcebreaker } from "@workspace/api-client-react";
import { Loader2, ArrowLeft, Send, Sparkles, Wand2, Heart } from "lucide-react";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Messages() {
  const [, params] = useRoute<{ matchId: string }>("/messages/:matchId");
  const matchId = params?.matchId ? parseInt(params.matchId) : 0;

  const { data: match, isLoading: isMatchLoading } = useGetMatch(matchId, { query: { enabled: !!matchId } });
  const { data: messages, isLoading: isMessagesLoading, refetch } = useGetMessages(matchId, { query: { enabled: !!matchId } });
  
  const sendMessage = useSendMessage();
  const generateIcebreaker = useGenerateIcebreaker();
  
  const [content, setContent] = useState("");
  const [icebreakers, setIcebreakers] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!content.trim()) return;

    const currentContent = content;
    setContent("");

    try {
      await sendMessage.mutateAsync({
        id: matchId,
        data: { content: currentContent, messageType: "text" }
      });
      refetch();
    } catch (err) {
      setContent(currentContent); // restore on fail
    }
  };

  const handleIcebreaker = async () => {
    try {
      const result = await generateIcebreaker.mutateAsync({
        data: { matchId }
      });
      setIcebreakers(result.suggestions);
    } catch (err) {
      // handled
    }
  };

  const sendIcebreaker = async (text: string) => {
    setIcebreakers([]);
    try {
      await sendMessage.mutateAsync({
        id: matchId,
        data: { content: text, messageType: "ai_icebreaker" }
      });
      refetch();
    } catch (err) {
      // handled
    }
  };

  if (isMatchLoading || isMessagesLoading) {
    return (
      <AppLayout>
        <div className="w-full h-full flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (!match) return <AppLayout>Match not found</AppLayout>;

  return (
    <AppLayout>
      <div className="flex flex-col h-full bg-background relative">
        {/* Header */}
        <header className="glass-panel border-x-0 border-t-0 p-4 flex items-center gap-4 sticky top-0 z-20">
          <Link href="/matches">
            <button className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <div className="w-10 h-10 rounded-full overflow-hidden bg-muted shrink-0">
            {match.profile.photos?.[0] ? (
              <img src={match.profile.photos[0]} alt={match.profile.displayName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-lg font-serif">
                {match.profile.displayName[0]}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold text-lg truncate">{match.profile.displayName}</h2>
            {match.compatibilityScore && (
              <div className="flex items-center gap-1 text-xs text-primary font-medium">
                <Sparkles className="w-3 h-3" />
                {match.compatibilityScore}% Compatible
              </div>
            )}
          </div>
          <Link href={`/profile/${match.profile.id}`}>
            <Button variant="ghost" size="sm" className="text-xs">View Profile</Button>
          </Link>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6" ref={scrollRef}>
          {(!Array.isArray(messages) || messages.length === 0) && (
            <div className="flex flex-col items-center justify-center h-full text-center max-w-sm mx-auto space-y-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 flex items-center justify-center border border-white/10">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-medium mb-2">It's a Match!</h3>
                <p className="text-muted-foreground text-sm">
                  You matched with {match.profile.displayName} on {format(new Date(match.matchedAt), 'MMM d, yyyy')}. Start the conversation!
                </p>
              </div>
              <Button 
                variant="outline" 
                className="rounded-full bg-white/5 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary gap-2"
                onClick={handleIcebreaker}
                disabled={generateIcebreaker.isPending}
              >
                {generateIcebreaker.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                Generate AI Icebreaker
              </Button>
            </div>
          )}

          {Array.isArray(messages) && messages.map((msg, i) => {
            const isMe = msg.senderProfileId !== match.profile.id; // basic heuristic since we don't have current user ID readily available here without another hook, but it works for this simplified logic
            const showTime = i === 0 || new Date(msg.createdAt).getTime() - new Date(messages[i-1].createdAt).getTime() > 3600000;

            return (
              <div key={msg.id} className="space-y-1">
                {showTime && (
                  <div className="flex justify-center my-4">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                      {format(new Date(msg.createdAt), 'MMM d, h:mm a')}
                    </span>
                  </div>
                )}
                <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                    msg.messageType === 'ai_icebreaker' 
                      ? 'bg-gradient-to-br from-primary/90 to-secondary/90 text-white rounded-tr-sm shadow-md'
                      : isMe 
                        ? 'bg-white text-black rounded-br-sm' 
                        : 'bg-white/10 text-white rounded-bl-sm border border-white/5'
                  }`}>
                    {msg.messageType === 'ai_icebreaker' && (
                      <div className="flex items-center gap-1 mb-1 text-white/70 text-xs">
                        <Wand2 className="w-3 h-3" /> AI Suggestion
                      </div>
                    )}
                    <p className="text-[15px] leading-relaxed break-words">{msg.content}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Icebreaker Suggestions */}
          {icebreakers.length > 0 && (
            <div className="flex flex-col gap-2 mt-4 items-end">
              <div className="text-xs text-muted-foreground mr-2">Suggested by AI</div>
              {icebreakers.map((ib, i) => (
                <button 
                  key={i}
                  onClick={() => sendIcebreaker(ib)}
                  className="text-left px-4 py-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors text-sm max-w-[80%]"
                >
                  {ib}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 glass-panel border-x-0 border-b-0 sticky bottom-0 z-20">
          <form onSubmit={handleSend} className="flex items-center gap-2 max-w-4xl mx-auto">
            <button 
              type="button"
              onClick={handleIcebreaker}
              className="p-3 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors shrink-0"
              title="Generate Icebreaker"
            >
              <Wand2 className="w-5 h-5" />
            </button>
            <Input 
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Type a message..."
              className="h-12 rounded-full bg-white/5 border-white/10 px-6 focus-visible:ring-1 focus-visible:ring-primary/50 placeholder:text-white/30"
            />
            <Button 
              type="submit" 
              disabled={!content.trim() || sendMessage.isPending}
              className="h-12 w-12 rounded-full p-0 bg-primary hover:bg-primary/90 text-white shrink-0 shadow-lg shadow-primary/20"
            >
              <Send className="w-5 h-5 ml-1" />
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
