import { Step } from '../atoms/Step';

import './Stepper.scss';

type StepProps = {
    steps: { label: string; position: number; active?: boolean }[];
};

export function Stepper({ steps }: StepProps) {
    return (
        <div className="stepper">
            <div className="stepper__content">
                {steps.map((step, index) => {
                    if (index !== 0) {
                        return (
                            <>
                                <div
                                    key={`divider-${step.position}`}
                                    className="stepper__divider">
                                    ...
                                </div>
                                <Step
                                    key={step.position}
                                    label={step.label}
                                    position={step.position}
                                    active={step.active}
                                />
                            </>
                        );
                    }
                    return (
                        <Step
                            key={step.position}
                            label={step.label}
                            position={step.position}
                            active={step.active}
                        />
                    );
                })}
            </div>
        </div>
    );
}
