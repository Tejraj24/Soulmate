import React from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useGetMatches, useGetRecentMatches } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Loader2, Heart, Sparkles, MessageCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function Matches() {
  const { data: matches, isLoading } = useGetMatches();
  const { data: recentActivity, isLoading: isActivityLoading } = useGetRecentMatches();

  if (isLoading || isActivityLoading) {
    return (
      <AppLayout>
        <div className="w-full h-full flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto p-6 md:p-10">
        <h1 className="text-4xl font-serif font-bold mb-2">Connections</h1>
        <p className="text-muted-foreground mb-12">People who liked you back. Start a conversation.</p>

        {/* Recent Matches Row (Horizontal Scroll) */}
        {Array.isArray(matches) && matches.length > 0 && (
          <div className="mb-12">
            <h2 className="text-lg font-medium text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              New Matches
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
              {matches.filter(m => !m.lastMessage).map(match => (
                <Link key={match.id} href={`/messages/${match.id}`}>
                  <div className="snap-start shrink-0 flex flex-col items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/50 group-hover:border-primary transition-colors">
                        {match.profile.photos?.[0] ? (
                          <img src={match.profile.photos[0]} alt={match.profile.displayName} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-muted flex items-center justify-center">
                            <span className="text-xl font-serif text-muted-foreground">{match.profile.displayName[0]}</span>
                          </div>
                        )}
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-black rounded-full border-2 border-background p-1">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                      </div>
                    </div>
                    <span className="font-medium text-sm text-foreground/80 group-hover:text-foreground">{match.profile.displayName}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Conversations List */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-4">Conversations</h2>
          {Array.isArray(matches) && matches.length > 0 ? (
            <div className="space-y-2">
              {matches.filter(m => m.lastMessage).map(match => (
                <Link key={match.id} href={`/messages/${match.id}`}>
                  <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel hover:bg-white/10 transition-all cursor-pointer border-transparent hover:border-white/10 group">
                    <div className="relative shrink-0">
                      <div className="w-16 h-16 rounded-full overflow-hidden">
                        {match.profile.photos?.[0] ? (
                          <img src={match.profile.photos[0]} alt={match.profile.displayName} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-muted flex items-center justify-center">
                            <span className="text-xl font-serif text-muted-foreground">{match.profile.displayName[0]}</span>
                          </div>
                        )}
                      </div>
                      {match.unreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-background">
                          {match.unreadCount}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">{match.profile.displayName}</h3>
                        {match.lastMessageAt && (
                          <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                            {formatDistanceToNow(new Date(match.lastMessageAt), { addSuffix: true })}
                          </span>
                        )}
                      </div>
                      <p className={`text-sm truncate ${match.unreadCount > 0 ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                        {match.lastMessage}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass-panel rounded-3xl border border-white/5">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-serif font-medium mb-2">No matches yet</h3>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                Keep exploring profiles. When someone you like likes you back, they'll appear here.
              </p>
              <Link href="/discover">
                <button className="mt-6 px-6 py-2 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors">
                  Discover Profiles
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
