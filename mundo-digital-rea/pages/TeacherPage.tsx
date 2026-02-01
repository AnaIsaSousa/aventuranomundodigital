
import React from 'react';
import { Shield, BookOpen, Target, Palette } from 'lucide-react';

const TeacherPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Área do Professor 👨‍🏫</h2>
        <p className="text-xl text-gray-600">Recursos e orientações para a implementação pedagógica do REA.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100">
          <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
            <Target size={24} />
          </div>
          <h3 className="text-xl font-bold mb-4">Articulação Curricular</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Este recurso articula-se com as <strong>Aprendizagens Essenciais</strong> para o 1.º Ciclo, nomeadamente nas áreas de Estudo do Meio (Tecnologia), Português (Literacia) e Cidadania e Desenvolvimento (Segurança Digital).
          </p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-md border border-gray-100">
          <div className="bg-green-100 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
            <Palette size={24} />
          </div>
          <h3 className="text-xl font-bold mb-4">Diferenciação e DUA</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            O design segue os princípios do <strong>Desenvolvimento Universal para a Aprendizagem (DUA)</strong>: múltiplos meios de representação (texto, áudio, visual) e de expressão (atividades variadas).
          </p>
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl font-bold text-gray-800">Estratégias Sugeridas</h3>
        
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h4 className="font-bold text-lg text-blue-800 mb-3 flex items-center gap-2">
            <BookOpen size={20} /> Dinamização em Sala de Aula
          </h4>
          <ul className="list-disc list-inside text-gray-600 space-y-2 text-sm">
            <li>Utilize o personagem <strong>Edu</strong> como ponto de partida para debates sobre comportamento online.</li>
            <li>Promova sessões de exploração guiada do site antes de permitir o acesso autónomo.</li>
            <li>Crie "Momentos de Conversação" baseados no feedback do Quiz.</li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h4 className="font-bold text-lg text-purple-800 mb-3 flex items-center gap-2">
            <Shield size={20} /> Avaliação Formativa
          </h4>
          <p className="text-sm text-gray-600 mb-4">
            Em vez de testes tradicionais, use as métricas de participação nas atividades colaborativas (Padlet) e o sucesso iterativo no Quiz para monitorizar o progresso.
          </p>
          <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
            <p className="text-xs text-purple-900 font-medium">Dica: Encoraje os alunos a explicarem *porque* escolheram determinada resposta no quiz, promovendo o pensamento crítico.</p>
          </div>
        </div>
      </div>

      <div className="mt-16 bg-blue-50 p-10 rounded-3xl text-center border-2 border-dashed border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4">Precisa do Guia em PDF?</h3>
        <p className="text-gray-600 mb-6">Descarregue o guia completo com todas as planificações e sugestões de aula.</p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-700 transition-colors">Descarregar Guia PDF</button>
      </div>
    </div>
  );
};

export default TeacherPage;
