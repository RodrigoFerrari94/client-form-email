import React from "react";
import { formSteps } from "../constants/formSteps";

export default function ProgressSteps({ currentStep }) {
  return (
    <div className="progress-wrap">
      <div className="steps-row">
        {formSteps.map((label, index) => (
          <React.Fragment key={label}>
            <div className="step-item">
              <div
                className={
                  index < currentStep
                    ? "step-dot done"
                    : index === currentStep
                      ? "step-dot active"
                      : "step-dot"
                }
              >
                {index < currentStep ? "✓" : index + 1}
              </div>

              <div
                className={
                  index === currentStep ? "step-label active" : "step-label"
                }
              >
                {label}
              </div>
            </div>

            {index < formSteps.length - 1 && (
              <div
                className={
                  index < currentStep ? "step-connector done" : "step-connector"
                }
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
