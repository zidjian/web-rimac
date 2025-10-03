import { useNavigate } from 'react-router';
import { Stepper } from '../molecules/Stepper';
import { BackButton } from '../molecules/BackButton';
import { Layout } from '../templates/Layout';
import { TargetSelector } from '../organisms/TargetSelector';
import { PlanList } from '../organisms/PlanList';

import './PlanPage.scss';
import { useEffect, useState } from 'react';
import { Service } from '../../service/api';
import type { iPlanResponse, iPlans } from '../../types/iPlan';
import { useAppDispatch, useAppSelector } from '../../state/hooks';
import { setTarget as setTargetStore, setPlan } from '../../state/useQuoteStore';

export function PlanPage() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    
    // Obtener datos del usuario desde el store
    const user = useAppSelector((state) => state.quote.user);
    const storedTarget = useAppSelector((state) => state.quote.target);
    
    const [target, setTarget] = useState<'personal' | 'other' | null>(
        storedTarget ? (storedTarget as 'personal' | 'other') : null
    );
    const [plans, setPlans] = useState<iPlans[]>([]);
    const [filteredPlans, setFilteredPlans] = useState<iPlans[]>([]);
    const [originalFilteredPlans, setOriginalFilteredPlans] = useState<iPlans[]>([]);
    const service = Service;

    // Calcular la edad del usuario
    const calculateAge = (birthDate: string): number => {
        if (!birthDate) return 0;
        
        const [day, month, year] = birthDate.split('-').map(Number);
        const birth = new Date(year, month - 1, day);
        const today = new Date();
        
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        return age;
    };

    const fetchPlans = async () => {
        const response = await service.get<iPlanResponse>('/plans.json');
        setPlans(response.list);
    };

    const handleTargetChange = (newTarget: 'personal' | 'other') => {
        setTarget(newTarget);
        dispatch(setTargetStore(newTarget));
    };

    const handleSelectPlan = (plan: iPlans) => {
        // Encontrar el precio original del plan
        const originalPlan = originalFilteredPlans.find(p => p.name === plan.name);
        
        // Guardar el plan con toda su información
        const planToSave = {
            ...plan,
            originalPrice: originalPlan?.price,
        };
        
        dispatch(setPlan(planToSave));
        console.log('Plan seleccionado:', planToSave);
        navigate('/resumen');
    };

    useEffect(() => {
        fetchPlans();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Validar que existan los datos del usuario
    useEffect(() => {
        if (!user.name || !user.lastName || !user.birthDay) {
            navigate('/');
        }
    }, [user, navigate]);

    // Filtrar planes según la edad del usuario y aplicar descuento si es para otro
    useEffect(() => {
        if (plans.length > 0 && user.birthDay) {
            const userAge = calculateAge(user.birthDay);
            const filtered = plans.filter((plan) => plan.age >= userAge);
            
            // Guardar los planes originales filtrados (sin descuento)
            setOriginalFilteredPlans(filtered);
            
            // Aplicar descuento del 5% si es para otra persona
            if (target === 'other') {
                const discountedPlans = filtered.map((plan) => ({
                    ...plan,
                    price: Math.round(plan.price * 0.95), // Descuento del 5%
                }));
                setFilteredPlans(discountedPlans);
            } else {
                setFilteredPlans(filtered);
            }
        } else {
            setOriginalFilteredPlans(plans);
            setFilteredPlans(plans);
        }
    }, [plans, user.birthDay, target]);

    return (
        <Layout>
            <>
                <Stepper
                    steps={[
                        {
                            label: 'Planes y coberturas',
                            position: 1,
                            active: true,
                        },
                        { label: 'Resumen', position: 2 },
                    ]}
                />
                <BackButton onClick={() => navigate(-1)} />
                <TargetSelector
                    userName={user.name || 'Usuario'}
                    target={target}
                    onTargetChange={handleTargetChange}
                />
                {filteredPlans.length > 0 && target && (
                    <PlanList 
                        plans={filteredPlans} 
                        originalPlans={originalFilteredPlans}
                        showDiscount={target === 'other'}
                        onSelectPlan={handleSelectPlan} 
                    />
                )}
            </>
        </Layout>
    );
}
