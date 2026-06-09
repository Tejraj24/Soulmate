import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { AppLayout } from "@/components/layout/app-layout";
import { useDiscoverProfiles, useCreateLike } from "@workspace/api-client-react";
import { Loader2, X, Heart, Sparkles, MapPin, Briefcase, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Discover() {
  const { data: profiles, isLoading, refetch } = useDiscoverProfiles();
  const createLike = useCreateLike();
  const { toast } = useToast();
  
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAction = async (profileId: number, action: 'like' | 'pass' | 'superlike') => {
    try {
      const result = await createLike.mutateAsync({
        data: { targetProfileId: profileId, action }
      });

      if (result.isMatch) {
        toast({
          title: "It's a Match! 🎉",
          description: "You've both liked each other. Head to your messages to start a conversation.",
          className: "border-primary bg-primary/10 text-primary-foreground",
        });
      }

      setCurrentIndex(prev => prev + 1);
    } catch (err) {
      toast({ title: "Something went wrong", variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="w-full h-full flex flex-col items-center justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
            <Loader2 className="w-10 h-10 animate-spin text-primary relative z-10" />
          </div>
          <p className="mt-4 text-muted-foreground font-medium animate-pulse">Finding connections...</p>
        </div>
      </AppLayout>
    );
  }

  const activeProfiles = Array.isArray(profiles) ? profiles.slice(currentIndex) : [];

  if (activeProfiles.length === 0) {
    return (
      <AppLayout>
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="w-24 h-24 rounded-full glass-panel flex items-center justify-center mb-6 border-primary/20 bg-primary/5">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">You're all caught up!</h2>
          <p className="text-muted-foreground max-w-md mb-8">
            We've shown you everyone who matches your criteria right now. Check back later for new connections.
          </p>
          <button onClick={() => { setCurrentIndex(0); refetch(); }} className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors font-medium">
            Refresh Discovery
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="w-full h-full flex items-center justify-center p-4 py-8 md:p-8 relative">
        <div className="relative w-full max-w-md aspect-[3/4] md:aspect-[4/5] mx-auto perspective-[1000px]">
          <AnimatePresence mode="popLayout">
            {activeProfiles.slice(0, 3).map((profile, i) => {
              const isFront = i === 0;
              return (
                <ProfileCard 
                  key={profile.id} 
                  profile={profile} 
                  isFront={isFront} 
                  index={i}
                  onAction={(action) => handleAction(profile.id, action)}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}

function ProfileCard({ profile, isFront, index, onAction }: { profile: any, isFront: boolean, index: number, onAction: (action: 'like' | 'pass' | 'superlike') => void }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-10, 10]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const scale = 1 - index * 0.05;
  const yOffset = index * 20;

  const handleDragEnd = (e: any, info: any) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      onAction('like');
    } else if (info.offset.x < -threshold) {
      onAction('pass');
    } else {
      // Return to center (framer-motion handles this automatically if dragSnapToOrigin is set)
    }
  };

  return (
    <motion.div
      className="absolute inset-0 w-full h-full rounded-[2rem] overflow-hidden shadow-2xl bg-card border border-white/10 origin-bottom"
      style={{
        x: isFront ? x : 0,
        rotate: isFront ? rotate : 0,
        scale,
        y: yOffset,
        zIndex: 10 - index,
      }}
      drag={isFront ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={{ scale, y: yOffset }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Compatibility Badge */}
      <div className="absolute top-6 right-6 z-20 glass-panel px-4 py-2 rounded-full border-primary/20 bg-black/40 backdrop-blur-md flex items-center gap-2 shadow-[0_0_20px_-5px_rgba(233,30,140,0.3)]">
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="font-bold text-white">{profile.compatibilityScore}% Match</span>
      </div>

      {/* Image (Placeholder if none) */}
      <div className="absolute inset-0 w-full h-full bg-muted">
        {profile.photos?.[0] ? (
          <img src={profile.photos[0]} alt={profile.displayName} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
            <User2 className="w-24 h-24 text-white/20" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      </div>

      {/* Info Container */}
      <div className="absolute bottom-0 inset-x-0 p-8 pt-32 text-left pointer-events-none flex flex-col justify-end h-full">
        <h2 className="text-4xl font-serif font-bold text-white mb-2 shadow-black drop-shadow-md">
          {profile.displayName}, {profile.age}
        </h2>
        
        <div className="flex flex-wrap gap-3 mb-6">
          {profile.occupation && (
            <div className="flex items-center gap-1.5 text-white/80 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-sm">
              <Briefcase className="w-4 h-4" />
              {profile.occupation}
            </div>
          )}
          {profile.location && (
            <div className="flex items-center gap-1.5 text-white/80 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-sm">
              <MapPin className="w-4 h-4" />
              {profile.location}
            </div>
          )}
        </div>

        <p className="text-white/90 text-lg leading-relaxed line-clamp-3 mb-8 drop-shadow-md font-light">
          {profile.bio}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {profile.interests?.slice(0, 3).map((interest: string, i: number) => (
            <span key={i} className="px-3 py-1 rounded-full border border-white/20 bg-white/10 text-xs font-medium text-white/90 backdrop-blur-md">
              {interest}
            </span>
          ))}
          {profile.interests?.length > 3 && (
            <span className="px-3 py-1 rounded-full border border-white/20 bg-white/10 text-xs font-medium text-white/90 backdrop-blur-md">
              +{profile.interests.length - 3} more
            </span>
          )}
        </div>

        {/* Action Buttons */}
        {isFront && (
          <div className="flex items-center justify-center gap-6 pointer-events-auto">
            <button 
              onClick={() => onAction('pass')}
              className="w-16 h-16 rounded-full glass-panel border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 hover:border-white/40 transition-all shadow-xl active:scale-95"
            >
              <X className="w-8 h-8" />
            </button>
            <button 
              onClick={() => onAction('like')}
              className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center hover:shadow-[0_0_40px_-5px_rgba(233,30,140,0.5)] transition-all hover:scale-105 active:scale-95 border-2 border-white/20"
            >
              <Heart className="w-10 h-10 fill-white" />
            </button>
            <button 
              onClick={() => onAction('superlike')}
              className="w-16 h-16 rounded-full glass-panel border border-accent/30 flex items-center justify-center text-accent hover:text-white hover:bg-accent hover:border-accent transition-all shadow-xl active:scale-95"
            >
              <Sparkles className="w-7 h-7" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Ensure User2 icon is imported for the placeholder
import { User2 } from "lucide-react";
