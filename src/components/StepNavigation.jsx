export default function StepNavigation({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  isSending,
}) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="btn-row">
      <button
        type="button"
        className={isFirstStep ? "btn-back hidden" : "btn-back"}
        onClick={onBack}
      >
        ← Voltar
      </button>

      <button
        type="button"
        className="btn-next"
        onClick={onNext}
        disabled={isSending}
      >
        {isSending
          ? "Enviando..."
          : isLastStep
            ? "✓ Enviar formulário"
            : "Próxima etapa →"}
      </button>
    </div>
  );
}