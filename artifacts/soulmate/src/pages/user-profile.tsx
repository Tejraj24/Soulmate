import React from "react";
import { useRoute, Link } from "wouter";
import { AppLayout } from "@/components/layout/app-layout";
import { useGetProfile, useGetCompatibility } from "@workspace/api-client-react";
import { Loader2, ArrowLeft, Heart, Sparkles, MapPin, Briefcase } from "lucide-react";

export default function UserProfile() {
  const [, params] = useRoute<{ id: string }>("/profile/:id");
  const profileId = params?.id ? parseInt(params.id) : 0;

  const { data: profile, isLoading } = useGetProfile(profileId, { query: { enabled: !!profileId } });
  const { data: compatibility, isLoading: isCompLoading } = useGetCompatibility(profileId, { query: { enabled: !!profileId } });

  if (isLoading || isCompLoading) {
    return (
      <AppLayout>
        <div className="w-full h-full flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (!profile) return <AppLayout>Profile not found</AppLayout>;

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto pb-24">
        {/* Photos Hero */}
        <div className="relative aspect-[4/5] md:aspect-[2/1] bg-card overflow-hidden">
          {profile.photos?.[0] ? (
            <img src={profile.photos[0]} alt={profile.displayName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
              <span className="text-6xl font-serif text-muted-foreground">{profile.displayName[0]}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          
          <div className="absolute top-4 left-4 z-20">
            <Link href="/matches">
              <button className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-colors shadow-lg">
                <ArrowLeft className="w-5 h-5" />
              </button>
            </Link>
          </div>

          <div className="absolute bottom-0 inset-x-0 p-6 md:p-10 z-10 text-left">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-3 shadow-black drop-shadow-md">
              {profile.displayName}, {profile.age}
            </h1>
            <div className="flex flex-wrap gap-4 text-white/90 font-medium">
              {profile.occupation && (
                <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full text-sm border border-white/10">
                  <Briefcase className="w-4 h-4" /> {profile.occupation}
                </div>
              )}
              {profile.location && (
                <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full text-sm border border-white/10">
                  <MapPin className="w-4 h-4" /> {profile.location}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-10 -mt-8 relative z-20">
          {/* Compatibility Card */}
          {compatibility && (
            <div className="glass-panel rounded-[2rem] p-8 border border-primary/20 bg-primary/5 shadow-[0_0_40px_-10px_rgba(233,30,140,0.15)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full border-4 border-primary/30 flex items-center justify-center relative">
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle cx="60" cy="60" r="56" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                      <circle cx="60" cy="60" r="56" fill="transparent" stroke="hsl(var(--primary))" strokeWidth="8" strokeDasharray="351.8" strokeDashoffset={351.8 - (351.8 * compatibility.score) / 100} className="transition-all duration-1000 ease-out" />
                    </svg>
                    <div className="text-4xl font-bold aurora-text">{compatibility.score}%</div>
                  </div>
                  <div className="mt-3 font-serif font-medium text-lg flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" /> Match Score
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold mb-3 text-foreground">Why you match</h3>
                  <p className="text-muted-foreground leading-relaxed font-light mb-6">
                    {compatibility.summary}
                  </p>
                  
                  {compatibility.sharedInterests && compatibility.sharedInterests.length > 0 && (
                    <div>
                      <h4 className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-3">Shared Interests</h4>
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        {compatibility.sharedInterests.map((interest: string, i: number) => (
                          <span key={i} className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Bio */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-2xl">The Story</h3>
            <p className="text-lg text-foreground/80 leading-relaxed font-light">
              {profile.bio}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-panel p-6 rounded-3xl border border-white/5">
              <h4 className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-4">Basics</h4>
              <dl className="space-y-3">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <dt className="text-muted-foreground">Gender</dt>
                  <dd className="font-medium">{profile.gender}</dd>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <dt className="text-muted-foreground">Personality</dt>
                  <dd className="font-medium">{profile.personalityType || "Not set"}</dd>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <dt className="text-muted-foreground">Lifestyle</dt>
                  <dd className="font-medium">{profile.lifestyle || "Not set"}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Looking for</dt>
                  <dd className="font-medium">{profile.relationshipGoal}</dd>
                </div>
              </dl>
            </div>

            <div className="glass-panel p-6 rounded-3xl border border-white/5">
              <h4 className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-4">All Interests</h4>
              <div className="flex flex-wrap gap-2">
                {profile.interests?.map((interest, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
