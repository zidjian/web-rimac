import type { iPlans } from '../../types/iPlan';
import { PlanCard } from './PlanCard';
import './PlanList.scss';

interface PlanListProps {
    plans: iPlans[];
    originalPlans?: iPlans[];
    showDiscount?: boolean;
    onSelectPlan: (plan: iPlans) => void;
}

export function PlanList({ plans, originalPlans, showDiscount = false, onSelectPlan }: PlanListProps) {
    return (
        <div className="plans">
            <div className="plans__container">
                {plans.map((plan, index) => {
                    const originalPlan = originalPlans?.find(p => p.name === plan.name);
                    return (
                        <PlanCard
                            key={index}
                            plan={plan}
                            originalPrice={originalPlan?.price}
                            showDiscount={showDiscount}
                            onSelectPlan={() => onSelectPlan(plan)}
                        />
                    );
                })}
            </div>
        </div>
    );
}
