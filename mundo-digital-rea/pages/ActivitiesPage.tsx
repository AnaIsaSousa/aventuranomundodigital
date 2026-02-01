
import React, { useState } from 'react';
import Quiz from '../components/Quiz';
import { PlayCircle, Users, BookOpen, Lightbulb, Gamepad2, Loader2, CheckCircle } from 'lucide-react';
import { soundService } from '../services/sound';

type TabId = 'quiz' | 'interactive';

const ActivitiesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('quiz');
  const [isPadletLoading, setIsPadletLoading] = useState(false);
  const [padletLoaded, setPadletLoaded] = useState(false);

  const handleTabChange = (tab: TabId) => {
    soundService.playClick();
    setActiveTab(tab);
  };

  const handleLoadPadlet = () => {
    soundService.playClick();
    setIsPadletLoading(true);
    setPadletLoaded(false);
    
    // Simulate data fetching/loading for 2 seconds
    setTimeout(() => {
      setIsPadletLoading(false);
      setPadletLoaded(true);
      soundService.playSuccess();
    }, 2000);
  };

  const handleActivityClick = () => {
    soundService.playClick();
    alert("Esta atividade interativa abriria agora num novo separador (Genially, Padlet ou Youtube)!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-gray-900 mb-4">Atividades Interativas 🎮</h2>
        <p className="text-xl text-gray-600">Põe as tuas mãos à obra e diverte-te a aprender!</p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex justify-center mb-12">
        <div className="bg-white p-1.5 rounded-2xl shadow-md border border-gray-100 flex gap-2">
          <button
            onClick={() => handleTabChange('quiz')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'quiz'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Lightbulb size={20} />
            Quiz Digital
          </button>
          <button
            onClick={() => handleTabChange('interactive')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'interactive'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            <Gamepad2 size={20} />
            Exploração Livre
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-4xl mx-auto">
        {activeTab === 'quiz' ? (
          <div className="animate-in fade-in zoom-in duration-300">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-blue-900">Quiz do Explorador Digital</h3>
              <p className="text-gray-500">Testa o que aprendeste sobre o mundo online!</p>
            </div>
            <Quiz />
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-blue-900">Atividades e Desafios</h3>
              <p className="text-gray-500">Escolhe uma aventura para começar.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* O Muro das Ideias Card with Loading Logic */}
              <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition-all group relative overflow-hidden">
                {isPadletLoading ? (
                  <div className="flex flex-col items-center justify-center py-10 animate-in fade-in duration-300">
                    <Loader2 size={40} className="text-blue-600 animate-spin mb-4" />
                    <p className="text-blue-600 font-bold">A carregar o Padlet...</p>
                    <p className="text-xs text-gray-400 mt-2">A preparar o teu mural colaborativo</p>
                  </div>
                ) : padletLoaded ? (
                  <div className="flex flex-col items-center justify-center py-10 animate-in zoom-in duration-300">
                    <CheckCircle size={40} className="text-green-500 mb-4" />
                    <h4 className="font-bold text-xl mb-2 text-green-700">Mural Pronto!</h4>
                    <p className="text-gray-600 text-center text-sm mb-6">A atividade colaborativa foi carregada com sucesso.</p>
                    <button 
                      onClick={() => { soundService.playClick(); setPadletLoaded(false); }}
                      className="text-gray-400 text-xs hover:underline"
                    >
                      Voltar atrás
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="bg-blue-100 text-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Users size={28} />
                    </div>
                    <h4 className="font-bold text-xl mb-3">O Muro das Ideias</h4>
                    <p className="text-gray-600 mb-6 leading-relaxed">Vamos todos escrever o que mais gostamos de fazer online! Partilha a tua ideia com a turma no Padlet.</p>
                    <button 
                      onClick={handleLoadPadlet}
                      className="bg-blue-50 text-blue-700 px-6 py-2 rounded-full font-bold text-sm hover:bg-blue-100 transition-colors inline-flex items-center gap-2"
                    >
                      Abrir Atividade <PlayCircle size={16} />
                    </button>
                  </>
                )}
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition-all group">
                <div className="bg-purple-100 text-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <PlayCircle size={28} />
                </div>
                <h4 className="font-bold text-xl mb-3">Vídeo do Robot Edu</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">Vê o vídeo e ajuda o Edu a tomar as decisões certas nesta aventura digital interativa.</p>
                <button onClick={handleActivityClick} className="bg-purple-50 text-purple-700 px-6 py-2 rounded-full font-bold text-sm hover:bg-purple-100 transition-colors inline-flex items-center gap-2">
                  Ver História <PlayCircle size={16} />
                </button>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition-all group">
                <div className="bg-green-100 text-green-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen size={28} />
                </div>
                <h4 className="font-bold text-xl mb-3">Diário do Futuro</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">Escreve um pequeno parágrafo sobre como achas que as escolas vão ser daqui a 100 anos.</p>
                <button onClick={handleActivityClick} className="bg-green-50 text-green-700 px-6 py-2 rounded-full font-bold text-sm hover:bg-green-100 transition-colors inline-flex items-center gap-2">
                  Escrever Agora <PlayCircle size={16} />
                </button>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100 hover:shadow-xl transition-all group">
                <div className="bg-yellow-100 text-yellow-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Lightbulb size={28} />
                </div>
                <h4 className="font-bold text-xl mb-3">Laboratório Criativo</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">Usa o Genially para criares o teu próprio avatar digital e mostra-o aos teus amigos.</p>
                <button onClick={handleActivityClick} className="bg-yellow-50 text-yellow-700 px-6 py-2 rounded-full font-bold text-sm hover:bg-yellow-100 transition-colors inline-flex items-center gap-2">
                  Criar Avatar <PlayCircle size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tools Section */}
      <div className="bg-gray-100 rounded-[3rem] p-10 mt-20">
        <h3 className="text-2xl font-bold text-center mb-10">Ferramentas que usamos 🛠️</h3>
        <div className="flex flex-wrap justify-center gap-8">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-3xl mb-2 hover:rotate-6 transition-transform">G</div>
            <span className="text-xs font-bold text-gray-500">Genially</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-3xl mb-2 hover:rotate-6 transition-transform">P</div>
            <span className="text-xs font-bold text-gray-500">Padlet</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-3xl mb-2 hover:rotate-6 transition-transform">F</div>
            <span className="text-xs font-bold text-gray-500">Google Forms</span>
          </div>
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-3xl mb-2 hover:rotate-6 transition-transform">K</div>
             <span className="text-xs font-bold text-gray-500">Kahoot</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivitiesPage;
