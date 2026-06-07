// Mock data for Soulmate dating app - works without any backend

export interface MockProfile {
  id: number;
  displayName: string;
  age: number;
  gender: string;
  bio: string;
  interests: string[];
  personalityType: string;
  lifestyle: string;
  relationshipGoal: string;
  location: string;
  occupation: string;
  photos: string[];
  compatibilityScore: number;
}

export interface MockMatch {
  id: number;
  profile: MockProfile;
  matchedAt: string;
  lastMessage: string | null;
  lastMessageAt: string | null;
  unreadCount: number;
  compatibilityScore: number;
}

export interface MockMessage {
  id: number;
  matchId: number;
  senderProfileId: number;
  content: string;
  messageType: "text" | "ai_icebreaker";
  createdAt: string;
}

export interface MockStats {
  totalLikes: number;
  totalMatches: number;
  profileViews: number;
  matchRate: number;
}

export interface MockCompatibility {
  score: number;
  summary: string;
  sharedInterests: string[];
}

// ─── Current User Profile ────────────────────────────────────────────────────

export const mockMyProfile: MockProfile = {
  id: 100,
  displayName: "Alex",
  age: 27,
  gender: "Man",
  bio: "Creative soul with a knack for storytelling. I spend my weekends exploring used bookshops and trying to perfect my sourdough recipe. Looking for someone who values depth over surface-level small talk.",
  interests: ["Writing", "Photography", "Hiking", "Coffee", "Film", "Cooking"],
  personalityType: "Ambivert",
  lifestyle: "Balanced",
  relationshipGoal: "Deep Connection",
  location: "San Francisco, CA",
  occupation: "UX Designer",
  photos: ["https://i.pravatar.cc/400?img=11"],
  compatibilityScore: 0,
};

// ─── Discoverable Profiles ───────────────────────────────────────────────────

export const mockProfiles: MockProfile[] = [
  {
    id: 1,
    displayName: "Sophia",
    age: 26,
    gender: "Woman",
    bio: "Museum-hopping architect who believes every building tells a story. I can talk about Brutalism for hours, but I also appreciate a good sunset from a rooftop bar. My love language is handwritten letters.",
    interests: ["Architecture", "Art Museums", "Yoga", "Travel", "Wine Tasting", "Design"],
    personalityType: "Introvert",
    lifestyle: "Balanced",
    relationshipGoal: "Life Partner",
    location: "Brooklyn, NY",
    occupation: "Architect",
    photos: ["https://i.pravatar.cc/400?img=5"],
    compatibilityScore: 94,
  },
  {
    id: 2,
    displayName: "Marcus",
    age: 29,
    gender: "Man",
    bio: "Jazz pianist by night, data scientist by day. I'm the kind of person who finds beauty in both a Coltrane solo and a well-structured dataset. Always down for late-night conversations about the universe.",
    interests: ["Jazz", "Data Science", "Piano", "Philosophy", "Astronomy", "Cooking"],
    personalityType: "Ambivert",
    lifestyle: "Balanced",
    relationshipGoal: "Deep Connection",
    location: "Chicago, IL",
    occupation: "Data Scientist",
    photos: ["https://i.pravatar.cc/400?img=8"],
    compatibilityScore: 91,
  },
  {
    id: 3,
    displayName: "Luna",
    age: 24,
    gender: "Woman",
    bio: "Marine biologist who trades lab coats for wetsuits on weekends. I've swum with whale sharks in Belize and I'm still chasing that high. If you can keep up with my spontaneous adventure ideas, we'll get along just fine.",
    interests: ["Scuba Diving", "Marine Biology", "Surfing", "Photography", "Travel", "Sustainability"],
    personalityType: "Extrovert",
    lifestyle: "Active & Outdoorsy",
    relationshipGoal: "Long-term Relationship",
    location: "San Diego, CA",
    occupation: "Marine Biologist",
    photos: ["https://i.pravatar.cc/400?img=9"],
    compatibilityScore: 87,
  },
  {
    id: 4,
    displayName: "James",
    age: 31,
    gender: "Man",
    bio: "Former chef turned food writer. I've eaten my way through 23 countries and I'm not done yet. Looking for a partner in crime who isn't afraid of street food in Bangkok at 2 AM or a quiet dinner at home.",
    interests: ["Food Writing", "Travel", "Cooking", "Wine", "Reading", "Podcasts"],
    personalityType: "Extrovert",
    lifestyle: "Nightlife & Social",
    relationshipGoal: "Life Partner",
    location: "Portland, OR",
    occupation: "Food Writer",
    photos: ["https://i.pravatar.cc/400?img=3"],
    compatibilityScore: 82,
  },
  {
    id: 5,
    displayName: "Priya",
    age: 28,
    gender: "Woman",
    bio: "Startup founder by day, amateur potter by evening. I believe in building things with your hands — whether it's a company or a ceramic bowl. I value ambition, vulnerability, and a really good chai latte.",
    interests: ["Entrepreneurship", "Pottery", "Meditation", "Startups", "Coffee", "Hiking"],
    personalityType: "Ambivert",
    lifestyle: "Balanced",
    relationshipGoal: "Deep Connection",
    location: "Austin, TX",
    occupation: "Startup Founder",
    photos: ["https://i.pravatar.cc/400?img=25"],
    compatibilityScore: 96,
  },
  {
    id: 6,
    displayName: "Elias",
    age: 30,
    gender: "Man",
    bio: "Documentary filmmaker exploring stories about communities on the margins. When I'm not behind a camera, I'm rock climbing or losing myself in a graphic novel. I need someone who can match my intensity.",
    interests: ["Filmmaking", "Rock Climbing", "Graphic Novels", "Documentary", "Social Justice", "Photography"],
    personalityType: "Introvert",
    lifestyle: "Active & Outdoorsy",
    relationshipGoal: "Long-term Relationship",
    location: "Denver, CO",
    occupation: "Documentary Filmmaker",
    photos: ["https://i.pravatar.cc/400?img=7"],
    compatibilityScore: 78,
  },
  {
    id: 7,
    displayName: "Mia",
    age: 25,
    gender: "Woman",
    bio: "Bookstore owner with a weakness for first editions and stray cats. My ideal Saturday is farmer's markets in the morning, reading in the afternoon, and live music at night. I believe the right person makes ordinary days feel extraordinary.",
    interests: ["Literature", "Cats", "Live Music", "Farmer's Markets", "Vintage Shopping", "Tea"],
    personalityType: "Introvert",
    lifestyle: "Cozy & Homebody",
    relationshipGoal: "Life Partner",
    location: "Savannah, GA",
    occupation: "Bookstore Owner",
    photos: ["https://i.pravatar.cc/400?img=1"],
    compatibilityScore: 98,
  },
  {
    id: 8,
    displayName: "Noah",
    age: 27,
    gender: "Man",
    bio: "Emergency room nurse who thrives under pressure. Off the clock, I'm surprisingly mellow — think baking bread, long bike rides, and training for my next marathon. I value kindness above everything else.",
    interests: ["Running", "Baking", "Cycling", "Healthcare", "Volunteering", "Board Games"],
    personalityType: "Extrovert",
    lifestyle: "Active & Outdoorsy",
    relationshipGoal: "Long-term Relationship",
    location: "Seattle, WA",
    occupation: "ER Nurse",
    photos: ["https://i.pravatar.cc/400?img=4"],
    compatibilityScore: 72,
  },
];

// ─── Matches (profiles 1-4 are matched) ──────────────────────────────────────

export const mockMatches: MockMatch[] = [
  {
    id: 1,
    profile: mockProfiles[0], // Sophia
    matchedAt: "2026-06-05T14:30:00Z",
    lastMessage: "That sounds amazing! I'd love to check out that exhibition together 🎨",
    lastMessageAt: "2026-06-07T10:15:00Z",
    unreadCount: 2,
    compatibilityScore: 94,
  },
  {
    id: 2,
    profile: mockProfiles[1], // Marcus
    matchedAt: "2026-06-04T18:00:00Z",
    lastMessage: "Have you listened to Kamasi Washington's new album? It's incredible.",
    lastMessageAt: "2026-06-06T22:30:00Z",
    unreadCount: 0,
    compatibilityScore: 91,
  },
  {
    id: 3,
    profile: mockProfiles[2], // Luna
    matchedAt: "2026-06-07T09:00:00Z",
    lastMessage: null,
    lastMessageAt: null,
    unreadCount: 0,
    compatibilityScore: 87,
  },
  {
    id: 4,
    profile: mockProfiles[3], // James
    matchedAt: "2026-06-07T16:00:00Z",
    lastMessage: null,
    lastMessageAt: null,
    unreadCount: 0,
    compatibilityScore: 82,
  },
];

// ─── Messages ────────────────────────────────────────────────────────────────

export const mockMessages: Record<number, MockMessage[]> = {
  // Conversation with Sophia (match 1)
  1: [
    {
      id: 1,
      matchId: 1,
      senderProfileId: 100, // me
      content: "Hey Sophia! I noticed you're into architecture — I'm a UX designer and I think there's so much overlap between how we think about space and experience.",
      messageType: "ai_icebreaker",
      createdAt: "2026-06-05T15:00:00Z",
    },
    {
      id: 2,
      matchId: 1,
      senderProfileId: 1, // Sophia
      content: "Oh absolutely! I actually think UX design IS digital architecture. We're both designing how people move through spaces. What kind of projects do you work on?",
      messageType: "text",
      createdAt: "2026-06-05T15:20:00Z",
    },
    {
      id: 3,
      matchId: 1,
      senderProfileId: 100,
      content: "Mostly mobile apps for wellness brands. But I've been getting really into spatial design recently — have you seen the new exhibition at SFMOMA?",
      messageType: "text",
      createdAt: "2026-06-05T15:45:00Z",
    },
    {
      id: 4,
      matchId: 1,
      senderProfileId: 1,
      content: "I haven't but it's been on my list! The one about reimagining public spaces?",
      messageType: "text",
      createdAt: "2026-06-06T09:30:00Z",
    },
    {
      id: 5,
      matchId: 1,
      senderProfileId: 100,
      content: "Yes! That one. We should go together sometime. I hear Saturday mornings are the quietest.",
      messageType: "text",
      createdAt: "2026-06-06T10:00:00Z",
    },
    {
      id: 6,
      matchId: 1,
      senderProfileId: 1,
      content: "That sounds amazing! I'd love to check out that exhibition together 🎨",
      messageType: "text",
      createdAt: "2026-06-07T10:15:00Z",
    },
  ],

  // Conversation with Marcus (match 2)
  2: [
    {
      id: 7,
      matchId: 2,
      senderProfileId: 100,
      content: "A jazz pianist AND a data scientist? That's the most fascinating combination I've heard. Do you find parallels between improvisation and working with data?",
      messageType: "text",
      createdAt: "2026-06-04T19:00:00Z",
    },
    {
      id: 8,
      matchId: 2,
      senderProfileId: 2, // Marcus
      content: "More than you'd think! Both require pattern recognition and the courage to follow unexpected threads. Jazz teaches you that the 'wrong' note is sometimes the most interesting one.",
      messageType: "text",
      createdAt: "2026-06-04T19:30:00Z",
    },
    {
      id: 9,
      matchId: 2,
      senderProfileId: 100,
      content: "That's a beautiful way to look at it. What are you listening to these days?",
      messageType: "text",
      createdAt: "2026-06-05T12:00:00Z",
    },
    {
      id: 10,
      matchId: 2,
      senderProfileId: 2,
      content: "Have you listened to Kamasi Washington's new album? It's incredible.",
      messageType: "text",
      createdAt: "2026-06-06T22:30:00Z",
    },
  ],

  // Empty conversations for matches 3 & 4
  3: [],
  4: [],
};

// ─── Stats ───────────────────────────────────────────────────────────────────

export const mockStats: MockStats = {
  totalLikes: 47,
  totalMatches: 12,
  profileViews: 234,
  matchRate: 26,
};

// ─── Compatibility ───────────────────────────────────────────────────────────

const compatibilityMap: Record<number, MockCompatibility> = {
  1: {
    score: 94,
    summary:
      "You and Sophia share a deep appreciation for design and creative expression. Your balanced lifestyles and introspective natures suggest you'd build something meaningful together — with enough differences to keep things exciting.",
    sharedInterests: ["Design", "Photography", "Travel", "Coffee"],
  },
  2: {
    score: 91,
    summary:
      "Marcus and you both thrive in the space between logic and creativity. Your shared love of deep conversation and intellectual curiosity makes for a powerful connection. You'd never run out of things to talk about.",
    sharedInterests: ["Philosophy", "Cooking", "Music", "Photography"],
  },
  3: {
    score: 87,
    summary:
      "Luna's adventurous spirit complements your creative energy perfectly. Where you see stories, she sees oceans to explore. Together, you'd turn everyday moments into adventures worth remembering.",
    sharedInterests: ["Photography", "Travel", "Sustainability"],
  },
  4: {
    score: 82,
    summary:
      "James brings a worldly, spontaneous energy that pairs well with your thoughtful approach. Your mutual love of food and travel would make for incredible shared experiences — from hole-in-the-wall gems to home-cooked feasts.",
    sharedInterests: ["Cooking", "Travel", "Reading"],
  },
  5: {
    score: 96,
    summary:
      "Priya's entrepreneurial fire and creative spirit mirror your own perfectly. You both value building things with intention and finding beauty in the process. This has the potential to be something truly special.",
    sharedInterests: ["Coffee", "Hiking", "Meditation", "Entrepreneurship"],
  },
  6: {
    score: 78,
    summary:
      "Elias's intensity as a filmmaker resonates with your storytelling instincts. You'd push each other creatively and find common ground in your desire to tell stories that matter.",
    sharedInterests: ["Photography", "Film", "Social Justice"],
  },
  7: {
    score: 98,
    summary:
      "Mia is your closest match across almost every dimension. Your shared love of literature, quiet moments, and finding magic in the mundane suggests a rare, deeply resonant connection. Sometimes the algorithm just gets it right.",
    sharedInterests: ["Literature", "Coffee", "Music", "Film"],
  },
  8: {
    score: 72,
    summary:
      "Noah's grounded kindness and active lifestyle bring a refreshing balance to your creative world. You'd learn a lot from each other's different approaches to life.",
    sharedInterests: ["Cooking", "Hiking", "Volunteering"],
  },
};

export function getCompatibility(profileId: number): MockCompatibility {
  return (
    compatibilityMap[profileId] || {
      score: 80,
      summary: "You share some common ground and could build an interesting connection together.",
      sharedInterests: ["Coffee", "Travel"],
    }
  );
}
