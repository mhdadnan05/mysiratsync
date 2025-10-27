
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Circle } from '@/lib/types';
import { circles as initialCircles } from '@/lib/placeholder-data';

interface CirclesContextType {
  circles: Circle[];
  addCircle: (circle: Circle) => void;
}

const CirclesContext = createContext<CirclesContextType | undefined>(undefined);

export const CirclesProvider = ({ children }: { children: ReactNode }) => {
  const [circles, setCircles] = useState<Circle[]>(initialCircles);

  const addCircle = (circle: Circle) => {
    setCircles(prevCircles => [circle, ...prevCircles]);
  };

  return (
    <CirclesContext.Provider value={{ circles, addCircle }}>
      {children}
    </CirclesContext.Provider>
  );
};

export const useCircles = () => {
  const context = useContext(CirclesContext);
  if (context === undefined) {
    throw new Error('useCircles must be used within a CirclesProvider');
  }
  return context;
};
