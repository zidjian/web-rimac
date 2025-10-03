import { Icon } from '../atoms/Icon';
import './BackButton.scss';

interface BackButtonProps {
    onClick: () => void;
    label?: string;
}

export function BackButton({ onClick, label = 'Volver' }: BackButtonProps) {
    return (
        <div className="back">
            <div className="back__button" onClick={onClick}>
                <Icon
                    name="circle-arrow-left"
                    size={20}
                    color="#FFF"
                    className="back__icon"
                />
                <span className="back__text">{label}</span>
            </div>
        </div>
    );
}
