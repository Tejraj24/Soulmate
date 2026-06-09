import React, { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useGetMyProfile, useGetMyStats, useUpsertProfile } from "@workspace/api-client-react";
import { Loader2, Edit3, Heart, MessageCircle, Eye, Settings, MapPin, Briefcase, X, Save, Camera } from "lucide-react";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { auth } from "@/lib/firebase";


export default function Profile() {
  const { data: profile, isLoading, refetch } = useGetMyProfile();
  const { data: stats, isLoading: isStatsLoading } = useGetMyStats();
  const upsertProfile = useUpsertProfile();
  const { toast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    displayName: "",
    age: "",
    occupation: "",
    location: "",
    bio: "",
    gender: "",
    personalityType: "",
    relationshipGoal: "",
    interests: "",
    photos: [] as string[]
  });

  const startEditing = () => {
    if (profile) {
      setFormData({
        displayName: profile.displayName || "",
        age: profile.age?.toString() || "",
        occupation: profile.occupation || "",
        location: profile.location || "",
        bio: profile.bio || "",
        gender: profile.gender || "",
        personalityType: profile.personalityType || "",
        relationshipGoal: profile.relationshipGoal || "",
        interests: profile.interests?.join(", ") || "",
        photos: profile.photos || []
      });
      setIsEditing(true);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profile) return;
    
    setIsUploading(true);
    try {
      const formDataUpload = new FormData();
      formDataUpload.append("file", file);
      
      const token = await auth.currentUser?.getIdToken() || "";
      
      const res = await fetch(`${import.meta.env.VITE_API_URL || ""}/api/upload`, {
        method: "POST",
        headers: {
          "x-firebase-uid": profile.firebaseUid,
          "Authorization": `Bearer ${token}`
        },
        body: formDataUpload
      });
      
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      const url = data.url;
      
      const newPhotos = [url, ...(profile.photos || [])];
      
      setFormData(prev => ({ ...prev, photos: newPhotos }));
      
      // Auto-save so the user doesn't have to manually click 'Save'
      await upsertProfile.mutateAsync({
        data: {
          displayName: formData.displayName || profile.displayName,
          age: parseInt(formData.age) || profile.age || 25,
          gender: formData.gender || profile.gender,
          interests: (formData.interests || profile.interests?.join(", ") || "").split(",").map(i => i.trim()).filter(Boolean),
          personalityType: formData.personalityType || profile.personalityType || "",
          lifestyle: profile.lifestyle || "",
          relationshipGoal: formData.relationshipGoal || profile.relationshipGoal,
          bio: formData.bio || profile.bio,
          location: formData.location || profile.location || "",
          occupation: formData.occupation || profile.occupation || "",
          photos: newPhotos
        }
      });
      
      refetch();
      toast({ title: "Photo uploaded and saved!" });
    } catch (err: any) {
      toast({ title: "Error uploading photo", description: err.message, variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async () => {
    try {
      await upsertProfile.mutateAsync({
        data: {
          displayName: formData.displayName,
          age: parseInt(formData.age) || profile?.age || 25,
          gender: formData.gender,
          interests: formData.interests.split(",").map(i => i.trim()).filter(Boolean),
          personalityType: formData.personalityType,
          lifestyle: profile?.lifestyle || "",
          relationshipGoal: formData.relationshipGoal,
          bio: formData.bio,
          location: formData.location,
          occupation: formData.occupation,
          photos: formData.photos
        }
      });
      toast({ title: "Profile updated successfully!" });
      setIsEditing(false);
      refetch();
    } catch (err) {
      toast({ title: "Error updating profile", variant: "destructive" });
    }
  };

  if (isLoading || isStatsLoading) {
    return (
      <AppLayout>
        <div className="w-full h-full flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (!profile) return null;

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto p-4 md:p-8 pb-24">
        {/* Header / Cover */}
        <div className="relative rounded-[2rem] overflow-hidden bg-card border border-white/5 mb-8">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
          
          <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center md:items-end gap-8">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-background shadow-2xl shrink-0 bg-muted relative group">
              {(isEditing ? formData.photos?.[0] : profile.photos?.[0]) ? (
                <img src={isEditing ? formData.photos[0] : profile.photos[0]} alt={profile.displayName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-serif text-muted-foreground">
                  {profile.displayName[0]}
                </div>
              )}
              {isEditing && (
                <label className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                  {isUploading ? (
                    <Loader2 className="w-6 h-6 text-white animate-spin" />
                  ) : (
                    <>
                      <Camera className="w-6 h-6 text-white mb-1" />
                      <span className="text-xs font-medium text-white">Change Photo</span>
                      <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} disabled={isUploading} />
                    </>
                  )}
                </label>
              )}
            </div>
            
            <div className="flex-1 text-center md:text-left w-full">
              {isEditing ? (
                <div className="space-y-4 max-w-sm mx-auto md:mx-0">
                  <div className="flex gap-2">
                    <Input value={formData.displayName} onChange={e => setFormData({...formData, displayName: e.target.value})} placeholder="Name" className="bg-black/40 border-white/10" />
                    <Input type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} placeholder="Age" className="w-24 bg-black/40 border-white/10" />
                  </div>
                  <div className="flex gap-2">
                    <Input value={formData.occupation} onChange={e => setFormData({...formData, occupation: e.target.value})} placeholder="Occupation" className="bg-black/40 border-white/10" />
                    <Input value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="Location" className="bg-black/40 border-white/10" />
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-4xl md:text-5xl font-serif font-bold mb-2">{profile.displayName}, {profile.age}</h1>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-muted-foreground font-medium">
                    {profile.occupation && (
                      <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" /> {profile.occupation}</span>
                    )}
                    {profile.location && (
                      <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {profile.location}</span>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-2 shrink-0">
              {isEditing ? (
                <>
                  <button onClick={() => setIsEditing(false)} className="glass-panel p-3 rounded-full hover:bg-white/10 transition-colors">
                    <X className="w-5 h-5 text-white" />
                  </button>
                  <button onClick={handleSave} disabled={upsertProfile.isPending} className="bg-primary p-3 rounded-full hover:bg-primary/90 transition-colors">
                    {upsertProfile.isPending ? <Loader2 className="w-5 h-5 text-white animate-spin" /> : <Save className="w-5 h-5 text-white" />}
                  </button>
                </>
              ) : (
                <button onClick={startEditing} className="glass-panel p-3 rounded-full hover:bg-white/10 transition-colors">
                  <Edit3 className="w-5 h-5 text-white" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Stats Sidebar */}
          <div className="md:col-span-1 space-y-4">
            <h3 className="font-serif font-bold text-xl mb-4">Your Reach</h3>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
              <StatCard icon={Heart} label="Likes Received" value={stats?.totalLikes || 0} color="text-primary" />
              <StatCard icon={MessageCircle} label="Matches" value={stats?.totalMatches || 0} color="text-secondary" />
              <StatCard icon={Eye} label="Profile Views" value={stats?.profileViews || 0} color="text-accent" />
            </div>
            <div className="mt-8 glass-panel p-6 rounded-3xl border border-white/5 text-center">
              <div className="text-3xl font-bold aurora-text mb-1">{stats?.matchRate || 0}%</div>
              <div className="text-sm text-muted-foreground">Match Rate</div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="md:col-span-2 space-y-8">
            <section className="glass-panel p-8 rounded-[2rem] border border-white/5">
              <h3 className="font-serif font-bold text-2xl mb-4">About Me</h3>
              {isEditing ? (
                <Textarea value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} placeholder="Tell your story..." className="min-h-[120px] bg-black/40 border-white/10" />
              ) : (
                <p className="text-foreground/80 leading-relaxed font-light text-lg">
                  {profile.bio || "No bio written yet."}
                </p>
              )}
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <section className="glass-panel p-6 rounded-3xl border border-white/5">
                <h4 className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-4">Basics</h4>
                <dl className="space-y-3">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <dt className="text-muted-foreground">Gender</dt>
                    <dd className="font-medium text-right">
                      {isEditing ? <Input value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="h-8 bg-black/40 border-white/10 text-sm" /> : profile.gender}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <dt className="text-muted-foreground">Personality</dt>
                    <dd className="font-medium text-right">
                      {isEditing ? <Input value={formData.personalityType} onChange={e => setFormData({...formData, personalityType: e.target.value})} className="h-8 bg-black/40 border-white/10 text-sm" /> : (profile.personalityType || "Not set")}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Looking for</dt>
                    <dd className="font-medium text-right">
                      {isEditing ? <Input value={formData.relationshipGoal} onChange={e => setFormData({...formData, relationshipGoal: e.target.value})} className="h-8 bg-black/40 border-white/10 text-sm" /> : profile.relationshipGoal}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="glass-panel p-6 rounded-3xl border border-white/5">
                <h4 className="text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-4">Interests</h4>
                {isEditing ? (
                  <Textarea value={formData.interests} onChange={e => setFormData({...formData, interests: e.target.value})} placeholder="Reading, hiking, coffee..." className="min-h-[80px] bg-black/40 border-white/10 text-sm" />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {profile.interests?.map((interest, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium">
                        {interest}
                      </span>
                    )) || <span className="text-muted-foreground">No interests added.</span>}
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any, label: string, value: number, color: string }) {
  return (
    <div className="glass-panel p-5 rounded-3xl border border-white/5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</div>
      </div>
    </div>
  );
}
