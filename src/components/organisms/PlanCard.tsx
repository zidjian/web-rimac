import { Icon } from '../atoms/Icon';
import { Button } from '../atoms/Button';
import type { iPlans } from '../../types/iPlan';
import './PlanCard.scss';

interface PlanCardProps {
    plan: iPlans;
    onSelectPlan: () => void;
    originalPrice?: number;
    showDiscount?: boolean;
}

export function PlanCard({
    plan,
    onSelectPlan,
    originalPrice,
    showDiscount = false,
}: PlanCardProps) {
    return (
        <div className="card">
            <div className="card__header">
                <div className="card__content">
                    <h3 className="card__title">{plan.name}</h3>
                    <p className="card__subtitle">Costo del plan</p>
                    {showDiscount &&
                    originalPrice &&
                    originalPrice !== plan.price ? (
                        <div className="card__price-container">
                            <span className="card__price card__price--original">
                                $ {originalPrice} antes
                            </span>
                            <div className="card__price">
                                $ {plan.price} al mes
                            </div>
                        </div>
                    ) : (
                        <div className="card__price">$ {plan.price} al mes</div>
                    )}
                </div>
                <Icon name="hospital" size={48} color="#4F4FFF" />
            </div>
            <div className="card__divider"></div>
            <ul className="card__features">
                {plan.description.map((feature, idx) => (
                    <li key={idx} className="card__feature">
                        {feature}
                    </li>
                ))}
            </ul>
            <Button label="Seleccionar plan" onClick={onSelectPlan} />
        </div>
    );
}
