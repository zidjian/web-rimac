import { Icon } from '../atoms/Icon';
import './TargetSelector.scss';

interface TargetSelectorProps {
    userName: string;
    target: 'personal' | 'other' | null;
    onTargetChange: (target: 'personal' | 'other') => void;
}

export function TargetSelector({ userName, target, onTargetChange }: TargetSelectorProps) {
    return (
        <div className="main">
            <div className="main__header">
                <h2>{userName}, ¿Para quién deseas cotizar?</h2>
                <p>
                    Selecciona la opción que se ajuste más a tus
                    necesidades.
                </p>
            </div>
            <div className="target">
                <div
                    className={`target__card ${target === 'personal' ? 'target__card--selected' : ''}`}
                    onClick={() => onTargetChange('personal')}>
                    <div
                        className={`target__checkbox ${target === 'personal' ? 'target__checkbox--selected' : ''}`}>
                        {target === 'personal' && (
                            <svg
                                width="12"
                                height="10"
                                viewBox="0 0 12 10"
                                fill="none">
                                <path
                                    d="M1 5L4.5 8.5L11 1.5"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        )}
                    </div>
                    <Icon name="protection" size={48} />
                    <h3>Para mí</h3>
                    <p>
                        Cotiza tu seguro de salud y agrega familiares si
                        así lo deseas.
                    </p>
                </div>
                <div
                    className={`target__card ${target === 'other' ? 'target__card--selected' : ''}`}
                    onClick={() => onTargetChange('other')}>
                    <div
                        className={`target__checkbox ${target === 'other' ? 'target__checkbox--selected' : ''}`}>
                        {target === 'other' && (
                            <svg
                                width="12"
                                height="10"
                                viewBox="0 0 12 10"
                                fill="none">
                                <path
                                    d="M1 5L4.5 8.5L11 1.5"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        )}
                    </div>
                    <Icon name="addUser" size={48} />
                    <h3>Para alguien más</h3>
                    <p>
                        Realiza una cotización para uno de tus
                        familiares o cualquier persona.
                    </p>
                </div>
            </div>
        </div>
    );
}
