
import React from 'react';
import { PageId } from '../types';
import { ArrowRight, Star, ShieldCheck, Lightbulb, GraduationCap } from 'lucide-react';

interface HomeProps {
  onPageChange: (id: PageId) => void;
}

const HomePage: React.FC<HomeProps> = ({ onPageChange }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden mb-16 shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-3/5 text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Aprender e Ensinar no <span className="text-yellow-300">Mundo Digital</span> 🚀
            </h2>
            <p className="text-xl md:text-2xl opacity-90 mb-8 font-light">
              Olá! Bem-vindo ao teu novo espaço de aventura. Aqui vamos descobrir como o mundo dos ecrãs pode ser um lugar mágico para aprender!
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button
                onClick={() => onPageChange('kids')}
                className="bg-yellow-400 text-yellow-950 px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-300 transition-all shadow-xl flex items-center gap-2 active:scale-95"
              >
                Começar Aventura! <ArrowRight size={20} />
              </button>
              <button
                onClick={() => onPageChange('theory')}
                className="bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-full text-lg font-bold hover:bg-white/30 transition-all"
              >
                Saber Mais
              </button>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center">
            <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center animate-bounce duration-[3000ms]">
              <span className="text-[120px] drop-shadow-lg">🤖</span>
            </div>
          </div>
        </div>
        
        {/* Decorations */}
        <div className="absolute top-10 right-10 opacity-20"><Star size={40} /></div>
        <div className="absolute bottom-10 left-10 opacity-20 rotate-45"><ShieldCheck size={50} /></div>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="bg-orange-100 text-orange-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
            <Lightbulb size={24} />
          </div>
          <h3 className="text-xl font-bold mb-3">O que é este Projeto?</h3>
          <p className="text-gray-600 leading-relaxed">
            Um Recurso Educativo Aberto (REA) criado para ajudar crianças, professores e famílias a navegar no ensino digital com segurança e diversão.
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck size={24} />
          </div>
          <h3 className="text-xl font-bold mb-3">Público-alvo</h3>
          <p className="text-gray-600 leading-relaxed">
            Desenhado especialmente para crianças dos 6 aos 10 anos (1.º ciclo), com secções dedicadas ao apoio dos seus educadores.
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
          <div className="bg-green-100 text-green-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
            <GraduationCap size={24} />
          </div>
          <h3 className="text-xl font-bold mb-3">Objetivos Pedagógicos</h3>
          <p className="text-gray-600 leading-relaxed">
            Promover a literacia digital através da Conversação Didática Guiada, transformando ecrãs em pontes de aprendizagem.
          </p>
        </div>
      </div>

      {/* Intro Section */}
      <div className="bg-white rounded-[2rem] p-10 shadow-lg border border-blue-50">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6 text-blue-900">Olá, pequeno explorador! 👋</h3>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Sabias que o computador ou o tablet não servem só para jogar? Eles são janelas para mundos incríveis! 
            Neste site, vais aprender a usar estas ferramentas para te tornares um génio digital, sempre com a ajuda do teu amigo **Edu**. Vamos começar?
          </p>
          <div className="flex justify-center gap-4">
            <button onClick={() => onPageChange('kids')} className="px-6 py-2 bg-blue-100 text-blue-700 rounded-full font-bold hover:bg-blue-200 transition-colors">Ver Área das Crianças</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;