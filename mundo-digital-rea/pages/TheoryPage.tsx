
import React from 'react';
import { Book, Users, MessageSquare, Info } from 'lucide-react';

const TheoryPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Fundamentação Pedagógica 📘</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Compreender as bases científicas que sustentam o ensino em ambientes digitais para o 1.º Ciclo.
        </p>
      </div>

      <div className="space-y-16">
        {/* Holmberg Section */}
        <section className="bg-white rounded-3xl p-8 shadow-md border-l-8 border-blue-600">
          <div className="flex items-start gap-6">
            <div className="bg-blue-100 p-4 rounded-2xl text-blue-600 hidden sm:block">
              <MessageSquare size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-blue-900">Conversação Didática Guiada (Börje Holmberg)</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                A essência da teoria de Holmberg reside na criação de uma <strong>atmosfera de conversação</strong> entre o professor e o aluno, mesmo quando separados fisicamente. Em contextos digitais para crianças, isto traduz-se em materiais que "falam" com o utilizador, mantendo o tom conversacional e encorajador.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <h4 className="font-bold text-blue-800 mb-2">Princípios Chave:</h4>
                  <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
                    <li>Sentimento de relação pessoal</li>
                    <li>Linguagem clara e interativa</li>
                    <li>Feedback imediato e motivador</li>
                    <li>Participação ativa do estudante</li>
                  </ul>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl">
                  <h4 className="font-bold text-blue-800 mb-2">Aplicação neste REA:</h4>
                  <p className="text-sm text-gray-600">
                    O personagem <strong>Robot Edu 🤖</strong> atua como o mediador da conversação, simulando o apoio docente e guiando a criança através das atividades.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vygotsky Section */}
        <section className="bg-white rounded-3xl p-8 shadow-md border-l-8 border-purple-600">
          <div className="flex items-start gap-6">
            <div className="bg-purple-100 p-4 rounded-2xl text-purple-600 hidden sm:block">
              <Users size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-purple-900">Construtivismo Social (Vygotsky)</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Lev Vygotsky enfatiza que a aprendizagem ocorre através da interação social e da colaboração. No mundo digital, as ferramentas devem funcionar como "andaimes" (scaffolding) que ajudam a criança a alcançar a sua <strong>Zona de Desenvolvimento Próximo (ZDP)</strong>.
              </p>
              <div className="bg-purple-50 p-5 rounded-2xl border border-purple-100 italic text-gray-600 text-sm">
                "O que a criança consegue fazer hoje em cooperação, conseguirá fazer amanhã sozinha." — Lev Vygotsky
              </div>
            </div>
          </div>
        </section>

        {/* Moore Section */}
        <section className="bg-white rounded-3xl p-8 shadow-md border-l-8 border-orange-600">
          <div className="flex items-start gap-6">
            <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 hidden sm:block">
              <Book size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-orange-900">Distância Transacional (Michael Moore)</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                A distância na educação online não é apenas geográfica, mas pedagógica. A teoria de Moore foca-se no equilíbrio entre:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-4 bg-orange-50 rounded-xl text-center">
                  <span className="font-bold block text-orange-800">Diálogo</span>
                  <span className="text-xs text-gray-500">A interação professor-aluno</span>
                </div>
                <div className="p-4 bg-orange-50 rounded-xl text-center">
                  <span className="font-bold block text-orange-800">Estrutura</span>
                  <span className="text-xs text-gray-500">Organização do curso</span>
                </div>
                <div className="p-4 bg-orange-50 rounded-xl text-center">
                  <span className="font-bold block text-orange-800">Autonomia</span>
                  <span className="text-xs text-gray-500">Capacidade de estudo do aluno</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Quanto maior o diálogo e a estrutura clara, menor é a distância transacional sentida pela criança, tornando a aprendizagem mais eficaz.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Summary Table */}
      <div className="mt-16 bg-blue-900 text-white rounded-[2rem] p-8 shadow-xl">
        <h3 className="text-2xl font-bold mb-6 text-center">Síntese dos Autores</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/20">
                <th className="pb-4 pr-4">Autor</th>
                <th className="pb-4 pr-4">Conceito Central</th>
                <th className="pb-4">Aplicação Digital</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <td className="py-4 font-bold pr-4">Holmberg</td>
                <td className="py-4 pr-4">Conversação Didática</td>
                <td className="py-4 italic">Tom conversacional, motivação, simpatia textual.</td>
              </tr>
              <tr>
                <td className="py-4 font-bold pr-4">Vygotsky</td>
                <td className="py-4 pr-4">ZDP & Mediação</td>
                <td className="py-4 italic">Interação com pares, jogos colaborativos.</td>
              </tr>
              <tr>
                <td className="py-4 font-bold pr-4">Moore</td>
                <td className="py-4 pr-4">Distância Transacional</td>
                <td className="py-4 italic">Reduzir a solidão digital com apoio e estrutura.</td>
              </tr>
              <tr>
                <td className="py-4 font-bold pr-4">Mayer</td>
                <td className="py-4 pr-4">Multimédia</td>
                <td className="py-4 italic">Equilíbrio entre imagens e texto (evitar sobrecarga).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TheoryPage;
