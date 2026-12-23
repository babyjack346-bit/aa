import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO, FORM_OPTIONS, ServiceId } from '../data/biluData';
import { PawIcon } from './BiluBrand';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService: ServiceId;
  onServiceChange: (service: ServiceId) => void;
}

export function WhatsAppModal({
  isOpen,
  onClose,
  selectedService,
  onServiceChange,
}: WhatsAppModalProps) {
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

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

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
      lines.push(`Informações importantes: ${observacoes.trim()}`);
    }
    lines.push('', 'Aguardo o retorno para combinarmos!');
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

  const whatsappUrl = useMemo(
    () =>
      `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
        formattedMessage
      )}`,
    [formattedMessage]
  );

  if (!isOpen) return null;

  const validateFields = () => {
    const nextErrors: { tutor?: string; pet?: string } = {};
    if (!tutor.trim()) {
      nextErrors.tutor = 'Informe o seu nome.';
    }
    if (!pet.trim()) {
      nextErrors.pet = 'Informe o nome do seu pet.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSendClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateFields()) {
      event.preventDefault();
    }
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

  const inputBaseClass =
    'w-full rounded-xl bg-[#04142E] border border-[#00B8F0]/35 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#FFD21E] focus:ring-2 focus:ring-[#FFD21E]/30 transition-colors';

  const labelBaseClass = 'block text-xs font-semibold text-white/90 mb-1';

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#020A18]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl my-auto rounded-3xl bg-[#082046] border border-[#00B8F0]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#04142E] border-b border-[#00B8F0]/25">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#FFD21E] text-[#04142E] flex items-center justify-center shrink-0">
              <PawIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="whatsapp-modal-title"
                className="font-display font-extrabold italic text-lg sm:text-xl text-white leading-tight truncate"
              >
                Chamar no <span className="text-[#FFD21E]">WhatsApp</span>
              </h2>
              <p className="text-xs text-white/70 truncate">
                Preencha os dados para enviar tudo filtrado para o Bilu Bilu
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-[#FFD21E] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD21E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form body */}
        <div className="p-5 sm:p-7 max-h-[80vh] overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="modal-tutor" className={labelBaseClass}>
                Seu nome *
              </label>
              <input
                id="modal-tutor"
                type="text"
                autoFocus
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
              <label htmlFor="modal-pet" className={labelBaseClass}>
                Nome do pet *
              </label>
              <input
                id="modal-pet"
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
              <label htmlFor="modal-servico" className={labelBaseClass}>
                Serviço
              </label>
              <select
                id="modal-servico"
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
              <label htmlFor="modal-porte" className={labelBaseClass}>
                Porte do pet
              </label>
              <select
                id="modal-porte"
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
              <label htmlFor="modal-vacinas" className={labelBaseClass}>
                Vacinas em dia?
              </label>
              <select
                id="modal-vacinas"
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
              <label htmlFor="modal-periodo" className={labelBaseClass}>
                Período
              </label>
              <select
                id="modal-periodo"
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
              <label htmlFor="modal-temperamento" className={labelBaseClass}>
                Temperamento
              </label>
              <select
                id="modal-temperamento"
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
              <label htmlFor="modal-horario" className={labelBaseClass}>
                Melhor horário para contato
              </label>
              <select
                id="modal-horario"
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
              <label htmlFor="modal-observacoes" className={labelBaseClass}>
                Informações importantes (raça, alergias, medicações ou datas)
              </label>
              <textarea
                id="modal-observacoes"
                rows={3}
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                placeholder="Ex.: Golden Retriever, castrado, sem alergias, gostaria de começar segunda-feira..."
                className={`${inputBaseClass} resize-none`}
              />
            </div>
          </div>

          {/* Live Preview */}
          <div className="bg-[#04142E] border border-[#00B8F0]/25 rounded-2xl p-4">
            <p className="text-xs font-semibold text-[#FFD21E] mb-2">
              Prévia da mensagem que será enviada:
            </p>
            <pre className="whitespace-pre-wrap break-words font-sans text-xs sm:text-sm leading-relaxed text-white/90">
              {formattedMessage}
            </pre>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSendClick}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FFD21E] hover:bg-[#FFE04F] text-[#04142E] font-display font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-lg transition-transform active:scale-95 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Enviar no WhatsApp</span>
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
        </div>
      </div>
    </div>
  );
}
