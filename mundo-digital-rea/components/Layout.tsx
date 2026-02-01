
import React, { useState, useEffect } from 'react';
import { Home, BookOpen, Gamepad2, Users, GraduationCap, Heart, Menu, X, Volume2, VolumeX } from 'lucide-react';
import { PageId, NavItem } from '../types';
import { soundService } from '../services/sound';

interface LayoutProps {
  children: React.ReactNode;
  activePage: PageId;
  onPageChange: (page: PageId) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activePage, onPageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [soundEnabled, setSoundEnabled] = useState(soundService.getEnabled());

  const navItems: NavItem[] = [
    { id: 'home', label: 'Início', icon: <Home size={20} /> },
    { id: 'kids', label: 'Área das Crianças', icon: <Gamepad2 size={20} /> },
    { id: 'activities', label: 'Atividades', icon: <GraduationCap size={20} /> },
    { id: 'theory', label: 'Fundamentação', icon: <BookOpen size={20} /> },
    { id: 'teacher', label: 'Professores', icon: <Users size={20} /> },
    { id: 'family', label: 'Família', icon: <Heart size={20} /> },
  ];

  const handleToggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    soundService.setEnabled(newState);
    if (newState) soundService.playClick();
  };

  const handleNavClick = (id: PageId) => {
    soundService.playClick();
    onPageChange(id);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-inter">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="bg-blue-600 p-2 rounded-lg">
                <span className="text-white text-xl font-bold">🤖</span>
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 hidden sm:block">
                Mundo Digital
              </h1>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activePage === item.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
              
              <div className="w-px h-6 bg-gray-200 mx-2"></div>
              
              <button
                onClick={handleToggleSound}
                className={`p-2 rounded-full transition-colors ${soundEnabled ? 'text-blue-600 bg-blue-50 hover:bg-blue-100' : 'text-gray-400 hover:bg-gray-100'}`}
                title={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
              >
                {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
              </button>
            </nav>

            {/* Mobile Header Buttons */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={handleToggleSound}
                className={`p-2 rounded-full ${soundEnabled ? 'text-blue-600 bg-blue-50' : 'text-gray-400'}`}
              >
                {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
              </button>
              <button
                onClick={() => {
                  soundService.playClick();
                  setIsMenuOpen(!isMenuOpen);
                }}
                className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b py-2 px-4 shadow-lg absolute w-full animate-in slide-in-from-top duration-200">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-3 w-full px-4 py-3 text-left text-sm font-medium rounded-xl mb-1 ${
                  activePage === item.id ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            © 2024 Projeto REA – “Aprender e ensinar no mundo digital”. Desenvolvido para o 1.º Ciclo do Ensino Básico.
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <span className="inline-flex items-center px-2 py-1 rounded bg-gray-100 text-xs text-gray-600 border">CC BY-NC-SA 4.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
