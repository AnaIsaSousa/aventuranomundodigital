
import React from 'react';
import { Heart, Coffee, ShieldCheck, Sun } from 'lucide-react';

const FamilyPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Área da Família 👨‍👩‍👧</h2>
        <p className="text-xl text-gray-600">Como apoiar os seus pequenos exploradores digitais em casa.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-t-8 border-yellow-400">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Uma Parceria de Sucesso</h3>
          <p className="text-gray-600 leading-relaxed mb-6">
            O papel da família no ensino digital não é o de professor técnico, mas sim de <strong>facilitador e porto seguro</strong>. Acompanhar a criança enquanto ela descobre o site "Aprender no Mundo Digital" é uma excelente oportunidade para fortalecer laços e ensinar valores.
          </p>
          <div className="flex gap-4">
            <Heart className="text-red-500" />
            <Sun className="text-yellow-500" />
            <ShieldCheck className="text-green-500" />
          </div>
        </div>
        <div className="relative">
          <img src="https://picsum.photos/seed/family/600/400" alt="Família" className="rounded-[3rem] shadow-2xl" />
          <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-gray-100 max-w-[200px]">
             <p className="text-xs italic text-gray-500">"Estar presente é o melhor filtro de segurança que existe."</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-blue-50 p-6 rounded-2xl">
          <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
            <Coffee size={18} /> Tempo de Qualidade
          </h4>
          <p className="text-sm text-gray-600">Dedique 15 minutos por dia para que a criança lhe mostre o que aprendeu com o Edu. Faça perguntas abertas.</p>
        </div>
        <div className="bg-green-50 p-6 rounded-2xl">
          <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
            <ShieldCheck size={18} /> Segurança Primeiro
          </h4>
          <p className="text-sm text-gray-600">Mantenha os dispositivos em áreas comuns da casa. Discuta as regras de segurança que o site ensina.</p>
        </div>
        <div className="bg-purple-50 p-6 rounded-2xl">
          <h4 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
            <Sun size={18} /> Sem Stress!
          </h4>
          <p className="text-sm text-gray-600">É normal haver dificuldades técnicas. O importante é o processo de descoberta e a atitude positiva perante o erro.</p>
        </div>
      </div>

      <div className="mt-16 bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
        <h3 className="text-xl font-bold mb-6">Mensagem para os Pais</h3>
        <p className="text-gray-700 italic">
          "Queridos pais, o mundo digital faz parte do futuro dos vossos filhos. Ao explorarem este site juntos, estão a dar-lhes as ferramentas para serem cidadãos críticos e criativos. Não precisam de saber tudo sobre tecnologia — precisam apenas de estar lá."
        </p>
      </div>
    </div>
  );
};

export default FamilyPage;
