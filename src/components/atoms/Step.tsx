import './Step.scss';

type StepProps = {
    position: number;
    label: string;
    active?: boolean;
};

export function Step({ label, position, active }: StepProps) {
    return (
        <div className="step">
            <div
                className={`step__circle ${active ? 'step__circle--active' : ''}`}>
                {position}
            </div>
            <div className="step__label">{label}</div>
        </div>
    );
}
