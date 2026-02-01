
import React from 'react';

export type PageId = 'home' | 'theory' | 'kids' | 'activities' | 'teacher' | 'family';

export interface NavItem {
  id: PageId;
  label: string;
  icon: React.ReactNode;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}