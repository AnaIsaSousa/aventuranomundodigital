
import React from 'react';
import { Tablet, Computer, Wifi, HelpCircle } from 'lucide-react';

const KidsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Intro for Kids */}
      <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
        <div className="md:w-1/3 flex justify-center">
          <div className="w-64 h-64 bg-blue-100 rounded-full flex items-center justify-center text-[140px] shadow-inner animate-pulse">
            🤖
          </div>
        </div>
        <div className="md:w-2/3 bg-white p-8 rounded-[2.5rem] shadow-xl relative border-2 border-blue-200">
          <div className="absolute -left-4 top-10 w-0 h-0 border-t-[15px] border-t-transparent border-r-[20px] border-r-white border-b-[15px] border-b-transparent hidden md:block"></div>
          <h2 className="text-3xl font-black text-blue-600 mb-4">Olá, eu sou o Edu! 🤖</h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-6">
            Sabias que quando usas o computador para aprender, estás a entrar num mundo gigante de segredos? 
            Não é só para jogar! É como teres uma biblioteca e um parque de diversões dentro de um ecrã. ✨
          </p>
          <div className="flex gap-4">
             <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-bold text-sm">Tu és o Capitão! 👨‍✈️</span>
             <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold text-sm">Aprender é Fixe! 🚀</span>
          </div>
        </div>
      </div>

      {/* Topics */}
      <h3 className="text-3xl font-bold text-center mb-10 text-gray-800">O que vamos descobrir hoje?</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <div className="bg-white p-6 rounded-3xl shadow-lg hover:translate-y-[-8px] transition-transform text-center border-b-8 border-blue-400">
          <div className="text-4xl mb-4">🏠</div>
          <h4 className="font-bold text-lg mb-2">Escola vs Casa</h4>
          <p className="text-sm text-gray-600">Na escola tens os teus amigos ao lado. Online, eles estão dentro do ecrã! É diferente, mas também é divertido!</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-lg hover:translate-y-[-8px] transition-transform text-center border-b-8 border-green-400">
          <div className="text-4xl mb-4">🖱️</div>
          <h4 className="font-bold text-lg mb-2">Exploração Digital</h4>
          <p className="text-sm text-gray-600">Aprender online significa usar vídeos, jogos e desenhos para perceber coisas novas do mundo.</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-lg hover:translate-y-[-8px] transition-transform text-center border-b-8 border-purple-400">
          <div className="text-4xl mb-4">🤝</div>
          <h4 className="font-bold text-lg mb-2">Trabalho de Equipa</h4>
          <p className="text-sm text-gray-600">Podemos fazer trabalhos juntos, mesmo que cada um esteja no seu sofá. É magia tecnológica!</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-lg hover:translate-y-[-8px] transition-transform text-center border-b-8 border-red-400">
          <div className="text-4xl mb-4">🛡️</div>
          <h4 className="font-bold text-lg mb-2">Escudo Digital</h4>
          <p className="text-sm text-gray-600">Lembra-te: na internet, sê sempre gentil e se vires algo estranho, chama um adulto!</p>
        </div>
      </div>

      {/* Interactive Question */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl p-10 text-white shadow-xl">
        <div className="max-w-2xl mx-auto text-center">
          <HelpCircle size={48} className="mx-auto mb-6 opacity-80" />
          <h3 className="text-2xl font-bold mb-4">Desafio Rápido:</h3>
          <p className="text-xl mb-8">Se tivesses um super-poder digital, qual seria?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-orange-600 px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform">Viajar para o Futuro 🚀</button>
            <button className="bg-white text-orange-600 px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform">Saber Tudo do Espaço 🌌</button>
            <button className="bg-white text-orange-600 px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform">Falar com Animais 🐶</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KidsPage;
