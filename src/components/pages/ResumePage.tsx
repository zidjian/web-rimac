import { useNavigate } from 'react-router';
import { BackButton } from '../molecules/BackButton';
import { Stepper } from '../molecules/Stepper';
import { Layout } from '../templates/Layout';
import { useAppSelector } from '../../state/hooks';

import './ResumePage.scss';
import { Icon } from '../atoms/Icon';
import { useEffect } from 'react';

export function ResumePage() {
    const navigate = useNavigate();
    const { user, document, typeDocument, cellphone, plan } = useAppSelector(
        state => state.quote
    );

    // Validar que existan los datos del usuario
    useEffect(() => {
        if (!user.name || !user.lastName || !user.birthDay) {
            navigate('/');
        }
    }, [user, navigate]);

    const fullName = `${user.name} ${user.lastName}`;

    return (
        <Layout>
            <>
                <Stepper
                    steps={[
                        { label: 'Planes y coberturas', position: 1 },
                        { label: 'Resumen', position: 2, active: true },
                    ]}
                />
                <BackButton onClick={() => navigate(-1)} />
                <div className="resume">
                    <h2 className="resume__title">Resumen del seguro</h2>

                    <div className="resume__content">
                        <div className="resume__user-info">
                            <p className="resume__label">
                                PRECIOS CALCULADOS PARA:
                            </p>
                            <div className="resume__user">
                                <Icon name="user" size={24} color="#4F4FFF" />
                                {fullName}
                            </div>
                        </div>

                        <div className="resume__divider"></div>

                        <div className="resume__details">
                            <div className="resume__section">
                                <h3 className="resume__section-title">
                                    Responsable de pago
                                </h3>
                                <span className="resume__info">
                                    {typeDocument}: {document}
                                </span>
                                <span className="resume__info">
                                    Celular: {cellphone}
                                </span>
                            </div>

                            <div className="resume__section">
                                <h3 className="resume__section-title">
                                    Plan elegido
                                </h3>
                                <span className="resume__info">
                                    Plan: {plan?.name || 'No seleccionado'}
                                </span>
                                <span className="resume__info">
                                    Costo del Plan: ${plan?.price || 0} al mes
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        </Layout>
    );
}
