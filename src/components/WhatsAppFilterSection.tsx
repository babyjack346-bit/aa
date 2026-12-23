import React, { useMemo, useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, FORM_OPTIONS, ServiceId } from '../data/biluData';
import { PawIcon } from './BiluBrand';

interface WhatsAppFilterSectionProps {
  selectedService: ServiceId;
  onServiceChange: (service: ServiceId) => void;
}

export function WhatsAppFilterSection({
  selectedService,
  onServiceChange,
}: WhatsAppFilterSectionProps) {
  const [tutor, setTutor] = useState('');
  const [pet, setPet] = useState('');
  const [porte, setPorte] = useState<string>(FORM_OPTIONS.portes[0]);
  const [periodo, setPeriodo] = useState<string>(FORM_OPTIONS.periodos[0]);
  const [vacinas, setVacinas] = useState<string>(FORM_OPTIONS.vacinas[0]);
  const [temperamento, setTemperamento] = useState<string>(FORM_OPTIONS.temperamentos[0]);
  const [melhorHorario, setMelhorHorario] = useState<string>(FORM_OPTIONS.horariosContato[0]);
  const [observacoes, setObservacoes] = useState('');
  const [errors, setErrors] = useState<{ tutor?: string; pet?: string }>({});
  const [copied, setCopied] = useState(false);

  const formattedMessage = useMemo(() => {
    const lines = [
      'Olá, Bilu Bilu! Gostaria de fazer uma pré-triagem para o meu pet:',
      '',
      `Tutor: ${tutor.trim() || '(não informado)'}`,
      `Pet: ${pet.trim() || '(não informado)'}`,
      `Serviço: ${selectedService}`,
      `Porte: ${porte}`,
      `Período: ${periodo}`,
      `Vacinas: ${vacinas}`,
      `Temperamento: ${temperamento}`,
      `Melhor horário para contato: ${melhorHorario}`,
    ];
    if (observacoes.trim()) {
      lines.push(`Observações: ${observacoes.trim()}`);
    }
    lines.push('', 'Aguardo o retorno para combinarmos uma visita!');
    return lines.join('\n');
  }, [
    tutor,
    pet,
    selectedService,
    porte,
    periodo,
    vacinas,
    temperamento,
    melhorHorario,
    observacoes,
  ]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const isFormReady = tutor.trim().length > 0 && pet.trim().length > 0;

  const validateFields = () => {
    const nextErrors: { tutor?: string; pet?: string } = {};
    if (!tutor.trim()) {
      nextErrors.tutor = 'Informe seu nome para enviarmos o atendimento.';
    }
    if (!pet.trim()) {
      nextErrors.pet = 'Informe o nome do seu pet.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCopy = async () => {
    if (!validateFields()) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleSendClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateFields()) {
      event.preventDefault();
    }
  };

  const inputBaseClass =
    'w-full rounded-xl bg-[#04142E] border border-[#00B8F0]/30 px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#FFD21E] focus:ring-2 focus:ring-[#FFD21E]/30 transition-colors';

  const labelBaseClass = 'block text-xs font-semibold text-white/90 mb-1.5';

  return (
    <section
      id="agendar"
      className="relative py-16 md:py-20 bg-gradient-to-b from-[#04142E] via-[#06224A] to-[#04142E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
          <span className="h-[2px] w-12 sm:w-24 bg-[#FFD21E]/80 rounded-full" />
          <h2 className="font-display font-extrabold italic text-3xl sm:text-4xl text-white text-center bilu-heading-balance">
            Pré-Atendimento <span className="text-[#FFD21E]">WhatsApp</span>
          </h2>
          <span className="h-[2px] w-12 sm:w-24 bg-[#FFD21E]/80 rounded-full" />
        </div>
        <p className="text-center text-sm sm:text-base text-white/80 max-w-2xl mx-auto mb-10">
          Preencha os dados do seu melhor amigo para enviarmos tudo organizado diretamente no nosso WhatsApp.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Screening Form */}
          <div className="lg:col-span-7 bg-[#082046] border border-[#00B8F0]/25 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label htmlFor="bilu-tutor" className={labelBaseClass}>
                  Nome do tutor *
                </label>
                <input
                  id="bilu-tutor"
                  type="text"
                  value={tutor}
                  onChange={(e) => {
                    setTutor(e.target.value);
                    if (errors.tutor) setErrors((prev) => ({ ...prev, tutor: undefined }));
                  }}
                  placeholder="Ex.: Mariana Alves"
                  className={inputBaseClass}
                />
                {errors.tutor && (
                  <p className="mt-1 text-xs text-[#FFD21E]" role="alert">
                    {errors.tutor}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="bilu-pet" className={labelBaseClass}>
                  Nome do pet *
                </label>
                <input
                  id="bilu-pet"
                  type="text"
                  value={pet}
                  onChange={(e) => {
                    setPet(e.target.value);
                    if (errors.pet) setErrors((prev) => ({ ...prev, pet: undefined }));
                  }}
                  placeholder="Ex.: Thor"
                  className={inputBaseClass}
                />
                {errors.pet && (
                  <p className="mt-1 text-xs text-[#FFD21E]" role="alert">
                    {errors.pet}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="bilu-servico" className={labelBaseClass}>
                  Serviço desejado
                </label>
                <select
                  id="bilu-servico"
                  value={selectedService}
                  onChange={(e) => onServiceChange(e.target.value as ServiceId)}
                  className={inputBaseClass}
                >
                  {FORM_OPTIONS.servicos.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bilu-porte" className={labelBaseClass}>
                  Porte do pet
                </label>
                <select
                  id="bilu-porte"
                  value={porte}
                  onChange={(e) => setPorte(e.target.value)}
                  className={inputBaseClass}
                >
                  {FORM_OPTIONS.portes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bilu-periodo" className={labelBaseClass}>
                  Período
                </label>
                <select
                  id="bilu-periodo"
                  value={periodo}
                  onChange={(e) => setPeriodo(e.target.value)}
                  className={inputBaseClass}
                >
                  {FORM_OPTIONS.periodos.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bilu-vacinas" className={labelBaseClass}>
                  Vacinas em dia?
                </label>
                <select
                  id="bilu-vacinas"
                  value={vacinas}
                  onChange={(e) => setVacinas(e.target.value)}
                  className={inputBaseClass}
                >
                  {FORM_OPTIONS.vacinas.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bilu-temperamento" className={labelBaseClass}>
                  Temperamento
                </label>
                <select
                  id="bilu-temperamento"
                  value={temperamento}
                  onChange={(e) => setTemperamento(e.target.value)}
                  className={inputBaseClass}
                >
                  {FORM_OPTIONS.temperamentos.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bilu-horario" className={labelBaseClass}>
                  Melhor horário para contato
                </label>
                <select
                  id="bilu-horario"
                  value={melhorHorario}
                  onChange={(e) => setMelhorHorario(e.target.value)}
                  className={inputBaseClass}
                >
                  {FORM_OPTIONS.horariosContato.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bilu-observacoes" className={labelBaseClass}>
                  Observações (raça, alergias, medicações ou datas)
                </label>
                <textarea
                  id="bilu-observacoes"
                  rows={3}
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  placeholder="Conte qualquer cuidado especial que devemos saber..."
                  className={`${inputBaseClass} resize-none`}
                />
              </div>
            </div>
          </div>

          {/* Live Organized WhatsApp Preview */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#082046] border border-[#00B8F0]/25 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#00B8F0]/20 text-[#FFD21E] flex items-center justify-center shrink-0">
                  <PawIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold italic text-xl text-white">
                    Mensagem pronta
                  </h3>
                  <p className="text-xs text-white/70">
                    Envio direto para {BUSINESS_INFO.whatsappDisplay}
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-white/90 bg-[#04142E] border border-[#00B8F0]/20 rounded-xl p-4">
                {formattedMessage}
              </pre>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSendClick}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FFD21E] hover:bg-[#FFE04F] text-[#04142E] font-display font-extrabold text-sm px-5 py-3.5 rounded-full shadow-lg transition-transform active:scale-95 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar pelo WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 bg-[#04142E] hover:bg-[#0B4C6F] border border-[#00B8F0]/40 text-white font-semibold text-sm px-5 py-3.5 rounded-full transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FFD21E]" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>

            {!isFormReady && (
              <p className="mt-3 text-xs text-white/60 text-center">
                Preencha o nome do tutor e do pet para liberar o envio organizado.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
