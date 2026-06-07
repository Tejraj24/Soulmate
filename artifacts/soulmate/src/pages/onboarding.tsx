import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useUpsertProfile } from "@workspace/api-client-react";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const STEPS = [
  { id: "name", title: "What should we call you?" },
  { id: "age", title: "How old are you?" },
  { id: "gender", title: "How do you identify?" },
  { id: "interests", title: "What do you love doing?" },
  { id: "personality", title: "What's your personality type?" },
  { id: "lifestyle", title: "Describe your lifestyle" },
  { id: "goals", title: "What are you looking for?" },
  { id: "bio", title: "Tell us your story" },
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const upsertProfile = useUpsertProfile();
  
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    displayName: "",
    age: "",
    gender: "",
    interests: "",
    personalityType: "",
    lifestyle: "",
    relationshipGoal: "",
    bio: "",
    location: "",
    occupation: ""
  });

  const updateForm = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = async () => {
    if (step < STEPS.length - 1) {
      setStep(s => s + 1);
    } else {
      // Submit
      try {
        await upsertProfile.mutateAsync({
          data: {
            displayName: formData.displayName,
            age: parseInt(formData.age) || 25,
            gender: formData.gender,
            interests: formData.interests.split(",").map(i => i.trim()).filter(Boolean),
            personalityType: formData.personalityType,
            lifestyle: formData.lifestyle,
            relationshipGoal: formData.relationshipGoal,
            bio: formData.bio,
            location: formData.location,
            occupation: formData.occupation,
            photos: [] // Would handle uploads in a real implementation
          }
        });
        toast({ title: "Welcome to Soulmate" });
        setLocation("/discover");
      } catch (err) {
        toast({ title: "Error saving profile", variant: "destructive" });
      }
    }
  };

  const isNextDisabled = () => {
    switch(step) {
      case 0: return !formData.displayName;
      case 1: return !formData.age || isNaN(parseInt(formData.age));
      case 2: return !formData.gender;
      case 3: return !formData.interests;
      case 6: return !formData.relationshipGoal;
      case 7: return !formData.bio;
      default: return false;
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background aurora effect */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/30 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/30 blur-[120px]" />
      </div>

      <div className="w-full max-w-xl z-10 relative">
        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full mb-12 overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>

        {/* Step Content */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Step {step + 1} of {STEPS.length}</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-12 leading-tight">
                {STEPS[step].title}
              </h2>

              <div className="w-full max-w-md">
                {step === 0 && (
                  <Input 
                    value={formData.displayName} 
                    onChange={e => updateForm("displayName", e.target.value)} 
                    placeholder="First Name"
                    className="h-16 text-xl text-center bg-white/5 border-white/10 rounded-2xl focus-visible:ring-primary focus-visible:border-primary placeholder:text-white/20 transition-all"
                    autoFocus
                  />
                )}
                {step === 1 && (
                  <Input 
                    type="number"
                    value={formData.age} 
                    onChange={e => updateForm("age", e.target.value)} 
                    placeholder="25"
                    className="h-16 text-xl text-center bg-white/5 border-white/10 rounded-2xl focus-visible:ring-primary focus-visible:border-primary placeholder:text-white/20 transition-all"
                    autoFocus
                  />
                )}
                {step === 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {["Man", "Woman", "Non-binary"].map(g => (
                      <Button
                        key={g}
                        variant="outline"
                        className={`h-16 text-lg rounded-2xl transition-all ${formData.gender === g ? 'bg-white text-black border-transparent shadow-[0_0_20px_-5px_rgba(255,255,255,0.5)]' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'}`}
                        onClick={() => updateForm("gender", g)}
                      >
                        {g}
                      </Button>
                    ))}
                  </div>
                )}
                {step === 3 && (
                  <Textarea 
                    value={formData.interests} 
                    onChange={e => updateForm("interests", e.target.value)} 
                    placeholder="Reading, hiking, artisanal coffee, contemporary art..."
                    className="min-h-[120px] text-lg bg-white/5 border-white/10 rounded-2xl focus-visible:ring-primary p-4 placeholder:text-white/20"
                    autoFocus
                  />
                )}
                {step === 4 && (
                  <div className="grid grid-cols-2 gap-4">
                    {["Introvert", "Extrovert", "Ambivert", "Not sure"].map(p => (
                      <Button
                        key={p}
                        variant="outline"
                        className={`h-16 text-lg rounded-2xl transition-all ${formData.personalityType === p ? 'bg-white text-black border-transparent' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'}`}
                        onClick={() => updateForm("personalityType", p)}
                      >
                        {p}
                      </Button>
                    ))}
                  </div>
                )}
                {step === 5 && (
                  <div className="grid grid-cols-1 gap-4">
                    {["Active & Outdoorsy", "Cozy & Homebody", "Nightlife & Social", "Balanced"].map(l => (
                      <Button
                        key={l}
                        variant="outline"
                        className={`h-16 text-lg rounded-2xl transition-all ${formData.lifestyle === l ? 'bg-white text-black border-transparent' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'}`}
                        onClick={() => updateForm("lifestyle", l)}
                      >
                        {l}
                      </Button>
                    ))}
                  </div>
                )}
                {step === 6 && (
                  <div className="grid grid-cols-1 gap-4">
                    {["Life Partner", "Long-term Relationship", "Deep Connection", "Still Figuring It Out"].map(g => (
                      <Button
                        key={g}
                        variant="outline"
                        className={`h-16 text-lg rounded-2xl transition-all ${formData.relationshipGoal === g ? 'bg-white text-black border-transparent' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'}`}
                        onClick={() => updateForm("relationshipGoal", g)}
                      >
                        {g}
                      </Button>
                    ))}
                  </div>
                )}
                {step === 7 && (
                  <Textarea 
                    value={formData.bio} 
                    onChange={e => updateForm("bio", e.target.value)} 
                    placeholder="Tell us what makes you, you. Be authentic, be vulnerable."
                    className="min-h-[160px] text-lg bg-white/5 border-white/10 rounded-2xl focus-visible:ring-primary p-4 placeholder:text-white/20"
                    autoFocus
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-between items-center px-4">
          <Button 
            variant="ghost" 
            onClick={() => setStep(s => Math.max(0, s - 1))}
            className={`text-white/50 hover:text-white transition-opacity ${step === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          >
            Back
          </Button>
          
          <Button 
            onClick={handleNext}
            disabled={isNextDisabled() || upsertProfile.isPending}
            className="h-14 px-10 text-lg rounded-full bg-white text-black hover:bg-white/90 transition-transform active:scale-95 disabled:opacity-50"
          >
            {upsertProfile.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : (step === STEPS.length - 1 ? 'Complete' : 'Continue')}
          </Button>
        </div>
      </div>
    </div>
  );
}
