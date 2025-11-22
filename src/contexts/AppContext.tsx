import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Memory {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  type: 'text' | 'voice' | 'media';
  mediaUrl?: string;
  voiceUrl?: string;
  location?: {
    lat: number;
    lng: number;
    name: string;
  };
  reactions: {
    heart: number;
    wow: number;
    fire: number;
  };
  comments?: Comment[];
  isPrivate: boolean;
  timestamp: Date;
  isTrending?: boolean;
  views?: number;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: Date;
}

export interface Vendor {
  id: string;
  name: string;
  description: string;
  category: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  images: string[];
  rating: number;
  plan: 'free' | 'premium';
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: 'user' | 'vendor' | 'creator';
  badges: string[];
  streak: number;
  profileCompletion: number;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  memories: Memory[];
  addMemory: (memory: Memory) => void;
  updateMemory: (id: string, updates: Partial<Memory>) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
  showOnboarding: boolean;
  setShowOnboarding: (value: boolean) => void;
  currentView: 'home' | 'search' | 'map' | 'memories' | 'chat' | 'profile' | 'create' | 'detail' | 'vendor';
  setCurrentView: (view: AppContextType['currentView']) => void;
  selectedMemory: Memory | null;
  setSelectedMemory: (memory: Memory | null) => void;
  showLanding: boolean;
  setShowLanding: (value: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [currentView, setCurrentView] = useState<AppContextType['currentView']>('home');
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [showLanding, setShowLanding] = useState(true);

  const addMemory = (memory: Memory) => {
    setMemories(prev => [memory, ...prev]);
  };

  const updateMemory = (id: string, updates: Partial<Memory>) => {
    setMemories(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        memories,
        addMemory,
        updateMemory,
        isAuthenticated,
        setIsAuthenticated,
        showOnboarding,
        setShowOnboarding,
        currentView,
        setCurrentView,
        selectedMemory,
        setSelectedMemory,
        showLanding,
        setShowLanding,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
