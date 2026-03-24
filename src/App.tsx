import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';

type Answers = {
  nome?: string;
  cpf?: string;
  instituicao?: string;
  funcao?: string;
  cnpj?: string;
  canal?: string;
  agendamento?: string;
  tema?: string;
  motivo?: string;
  esforco?: string;
  linguagem?: string;
  nota?: number;
};

export default function App() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNext = () => setStep((s) => s + 1);
  const handlePrev = () => setStep((s) => Math.max(0, s - 1));

  const handleSelect = async (key: keyof Answers, value: string | number) => {
    const newAnswers = { ...answers, [key]: value };
    setAnswers(newAnswers);
    
    // Se for a última pergunta (nota), envia os dados
    if (step === 8) {
      setIsSubmitting(true);
      try {
        // No ambiente do Google Apps Script, usaremos google.script.run
        // Aqui no ambiente de teste, apenas simulamos o tempo de envio
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log("Dados que serão enviados para a planilha:", newAnswers);
      } catch (error) {
        console.error("Erro ao salvar os dados:", error);
      } finally {
        setIsSubmitting(false);
        handleNext();
      }
    } else {
      // Auto advance after short delay for radio-like selections
      setTimeout(() => {
        handleNext();
      }, 300);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#1A1A1A]">
              Avalie seu atendimento no DRSP
            </h1>
            <p className="text-lg text-gray-600 max-w-md">
              Leva menos de 2 minutos e nos ajuda a melhorar os serviços.
            </p>
            <button
              onClick={handleNext}
              className="mt-8 px-8 py-4 bg-[#3D5A98] text-white rounded-full font-medium hover:bg-[#2E4575] transition-colors flex items-center gap-2"
            >
              Iniciar Pesquisa
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        );
      case 1:
        const isIdentificacaoValid = !!(answers.nome && answers.nome.trim() !== '' && answers.cpf && answers.cpf.trim() !== '');
        return (
          <QuestionLayout
            question="Identificação do Participante"
            onBack={handlePrev}
          >
            <div className="space-y-4 text-left">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome *</label>
                <input 
                  type="text" 
                  value={answers.nome || ''} 
                  onChange={(e) => setAnswers(prev => ({ ...prev, nome: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3D5A98] focus:border-transparent bg-white"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CPF *</label>
                <input 
                  type="text" 
                  value={answers.cpf || ''} 
                  onChange={(e) => setAnswers(prev => ({ ...prev, cpf: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3D5A98] focus:border-transparent bg-white"
                  placeholder="000.000.000-00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome da instituição que representa</label>
                <input 
                  type="text" 
                  value={answers.instituicao || ''} 
                  onChange={(e) => setAnswers(prev => ({ ...prev, instituicao: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3D5A98] focus:border-transparent bg-white"
                  placeholder="Nome da instituição"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Função</label>
                <select 
                  value={answers.funcao || ''} 
                  onChange={(e) => setAnswers(prev => ({ ...prev, funcao: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3D5A98] focus:border-transparent bg-white"
                >
                  <option value="">Selecione uma função...</option>
                  <option value="Diretor/Presidente">Diretor/Presidente</option>
                  <option value="Consultor">Consultor</option>
                  <option value="Representante Designado">Representante Designado</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CNPJ</label>
                <input 
                  type="text" 
                  value={answers.cnpj || ''} 
                  onChange={(e) => setAnswers(prev => ({ ...prev, cnpj: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3D5A98] focus:border-transparent bg-white"
                  placeholder="00.000.000/0000-00"
                />
              </div>
              
              <button
                onClick={handleNext}
                disabled={!isIdentificacaoValid}
                className={`w-full mt-8 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2
                  ${isIdentificacaoValid 
                    ? 'bg-[#3D5A98] text-white hover:bg-[#2E4575]' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }
                `}
              >
                Continuar
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </QuestionLayout>
        );
      case 2:
        return (
          <QuestionLayout
            question="Como foi realizado o seu atendimento?"
            onBack={handlePrev}
          >
            <OptionsList
              options={['Presencial', 'Online']}
              selected={answers.canal}
              onSelect={(val) => handleSelect('canal', val)}
            />
          </QuestionLayout>
        );
      case 3:
        return (
          <QuestionLayout
            question="O agendamento do atendimento foi por:"
            onBack={handlePrev}
          >
            <OptionsList
              options={['Telefone', 'E-mail', 'Assessoria Parlamentar', 'Outros']}
              selected={answers.agendamento}
              onSelect={(val) => handleSelect('agendamento', val)}
            />
          </QuestionLayout>
        );
      case 4:
        return (
          <QuestionLayout
            question="Qual foi o assunto principal do seu atendimento?"
            onBack={handlePrev}
          >
            <OptionsList
              options={['CEBAS', 'CNEAS', 'Aprimora Rede+']}
              selected={answers.tema}
              onSelect={(val) => handleSelect('tema', val)}
            />
          </QuestionLayout>
        );
      case 5:
        const motivosMap: Record<string, string[]> = {
          'CEBAS': [
            'Acompanhamento de status de processo',
            'Dúvidas sobre como fazer o protocolo',
            'Dúvidas sobre os requisitos e documentação exigida',
            'Orientações sobre diligências e pendências a sanar'
          ],
          'CNEAS': [
            'Dúvidas sobre o preenchimento do cadastro',
            'Dificuldades técnicas ou sistêmicas para a conclusão do cadastro',
            'Solicitação de apoio técnico especializado'
          ],
          'Aprimora Rede+': [
            'Dúvidas sobre as regras de editais e chamadas públicas',
            'Informações sobre oficinas de capacitação e materiais de apoio'
          ]
        };
        const motivos = answers.tema ? motivosMap[answers.tema] : [];
        return (
          <QuestionLayout
            question={`Qual foi o motivo específico do contato sobre o ${answers.tema}?`}
            onBack={handlePrev}
          >
            <OptionsList
              options={motivos || []}
              selected={answers.motivo}
              onSelect={(val) => handleSelect('motivo', val)}
            />
          </QuestionLayout>
        );
      case 6:
        return (
          <QuestionLayout
            question="Como você avalia a facilidade para conseguir contato com a equipe do DRSP?"
            onBack={handlePrev}
          >
            <OptionsList
              options={[
                'Muito fácil e rápido',
                'Fácil',
                'Razoável',
                'Difícil (exigiu várias tentativas)',
                'Muito difícil (quase não consegui contato)'
              ]}
              selected={answers.esforco}
              onSelect={(val) => handleSelect('esforco', val)}
            />
          </QuestionLayout>
        );
      case 7:
        return (
          <QuestionLayout
            question="Como você avalia a linguagem e as explicações fornecidas pela nossa equipe?"
            onBack={handlePrev}
          >
            <OptionsList
              options={[
                'Muito clara e didática (Fácil compreensão)',
                'Compreensível, mas com muitos termos técnicos',
                'Confusa e difícil de entender',
                'Totalmente incompreensível (Não resolveu minha dúvida)'
              ]}
              selected={answers.linguagem}
              onSelect={(val) => handleSelect('linguagem', val)}
            />
          </QuestionLayout>
        );
      case 8:
        return (
          <QuestionLayout
            question="Em uma escala de 0 a 10, como você avalia o atendimento recebido hoje?"
            onBack={handlePrev}
          >
            <div className="grid grid-cols-6 sm:grid-cols-11 gap-2 mt-8">
              {Array.from({ length: 11 }, (_, i) => i).map((num) => (
                <button
                  key={num}
                  onClick={() => handleSelect('nota', num)}
                  className={`
                    aspect-square rounded-xl flex items-center justify-center text-lg font-medium transition-all
                    ${answers.nota === num 
                      ? 'bg-[#3D5A98] text-white scale-110 shadow-md' 
                      : 'bg-white border border-gray-200 text-gray-700 hover:border-[#3D5A98] hover:bg-white'
                    }
                  `}
                >
                  {num}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-sm text-gray-600 font-medium px-1">
              <span>0 - Muito ruim</span>
              <span>10 - Excelente</span>
            </div>
          </QuestionLayout>
        );
      case 9:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="mb-4"
            >
              <img 
                src="https://lh3.googleusercontent.com/d/1p31szqmkqv9V1vPgDiWQuDkl-v7CImzk" 
                alt="Atendente" 
                className="w-64 md:w-80 h-auto object-contain mix-blend-multiply"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
            </motion.div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1A1A1A]">
              Agradecemos a sua participação!
            </h2>
            <p className="text-lg text-gray-600 max-w-md">
              Sua avaliação foi registrada com sucesso e nos ajudará a melhorar continuamente.
            </p>
            <a
              href="https://wa.me/5561932010028?text=Quero%20consultar%20o%20hist%C3%B3rico%20do%20meu%20precesso%20CEBAS."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 px-6 py-4 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#1EBE5C] transition-colors flex items-center gap-2 shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              Consultar histórico de processos via Whatsapp
            </a>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8EE] font-sans text-[#1A1A1A] flex flex-col">
      {isSubmitting && (
        <div className="fixed inset-0 bg-[#FDF8EE]/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-[#3D5A98] border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-[#1A1A1A] font-medium text-lg">Enviando sua avaliação...</p>
        </div>
      )}
      {/* Header */}
      <header className="fixed top-0 w-full bg-[#FDF8EE] border-b border-[#E2B056]/30 z-10">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="https://lh3.googleusercontent.com/d/1Jr2hktGyQXGKA6fp8kGp_oSfY835lkeL" 
              alt="Logo DRSP" 
              className="h-10 w-auto object-contain mix-blend-multiply"
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
            />
          </div>
          {step > 0 && step < 9 && (
            <div className="text-sm font-medium text-gray-500">
              Passo {step} de 8
            </div>
          )}
        </div>
        {/* Progress bar */}
        {step > 0 && step < 9 && (
          <div className="h-1 bg-[#E2B056]/20 w-full">
            <motion.div 
              className="h-full bg-[#D9362B]"
              initial={{ width: `${((step - 1) / 8) * 100}%` }}
              animate={{ width: `${(step / 8) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-6 pt-24 pb-12 flex flex-col justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full h-full flex flex-col justify-center"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function QuestionLayout({ 
  question, 
  children, 
  onBack 
}: { 
  question: string; 
  children: ReactNode;
  onBack: () => void;
}) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center text-sm font-medium text-gray-500 hover:text-[#D9362B] transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Voltar
      </button>
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 leading-tight text-[#1A1A1A]">
        {question}
      </h2>
      {children}
    </div>
  );
}

function OptionsList({ 
  options, 
  selected, 
  onSelect 
}: { 
  options: string[]; 
  selected?: string; 
  onSelect: (val: string) => void;
}) {
  return (
    <div className="space-y-3">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`
            w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between
            ${selected === option 
              ? 'border-[#3D5A98] bg-[#3D5A98] text-white shadow-md' 
              : 'border-transparent bg-white text-gray-700 hover:border-[#E2B056] hover:bg-white shadow-sm'
            }
          `}
        >
          <span className="text-lg font-medium">{option}</span>
          {selected === option && (
            <CheckCircle2 className="w-6 h-6 text-white" />
          )}
        </button>
      ))}
    </div>
  );
}
