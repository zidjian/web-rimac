import { Layout } from '../templates/Layout';

import people from '../../assets/people.png';
import './QuotePage.scss';
import { Tag } from '../atoms/Tag';
import { Input } from '../atoms/Input';
import * as zod from 'zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Select } from '../atoms/Select';
import { Button } from '../atoms/Button';
import { Checkbox } from '../atoms/Checkbox';
import { useAppDispatch } from '../../state/hooks';
import { setQuoteData } from '../../state/useQuoteStore';
import { Service } from '../../service/api';
import type { iUser } from '../../types/iUser';
import { useNavigate } from 'react-router';

const typesDocumentOptions = [
    { value: 'DNI', label: 'DNI' },
    { value: 'Carnet de Extranjería', label: 'Carnet de Extranjería' },
    { value: 'Pasaporte', label: 'Pasaporte' },
];

const schema = zod.object({
    typeDocument: zod.string().min(1, 'Selecciona un tipo de documento'),
    document: zod
        .string()
        .min(8, 'El documento debe tener al menos 8 caracteres')
        .max(12, 'El documento debe tener máximo 12 caracteres'),
    cellphone: zod
        .string()
        .min(9, 'El celular debe tener al menos 9 caracteres')
        .max(15, 'El celular debe tener máximo 15 caracteres'),
    termsPrivacy: zod.boolean().refine(val => val === true, {
        message: 'Debes aceptar los términos y condiciones',
    }),
    termsCommunications: zod.boolean().refine(val => val === true, {
        message: 'Debes aceptar las políticas de comunicaciones comerciales',
    }),
});

export function QuotePage() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const service = Service;
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            typeDocument: undefined,
            document: undefined,
            cellphone: undefined,
            termsPrivacy: false,
            termsCommunications: false,
        },
    });

    const onSubmit: SubmitHandler<zod.infer<typeof schema>> = async data => {
        const response = await service.get<iUser>('/user.json');
        
        dispatch(setQuoteData({
            typeDocument: data.typeDocument,
            document: data.document,
            cellphone: data.cellphone,
            termsPrivacy: data.termsPrivacy,
            termsCommunications: data.termsCommunications,
            user: response
        }));

        navigate('/planes');
    };

    return (
        <Layout>
            <main className="quote">
                <div className="quote__accent">
                    <div className="header">
                        <Tag label="Cotiza Salud Flexible" />
                        <h1 className="header__title">
                            Creado para ti y tu familia
                        </h1>
                    </div>
                    <img src={people} alt="People" className="quote__image" />
                </div>
                <div className="quote__content">
                    <div className="header">
                        <Tag label="Cotiza Salud Flexible" />
                        <h1 className="header__title">
                            Creado para ti y tu familia
                        </h1>
                    </div>
                    <p className="quote__description">
                        Tú eliges cuánto pagar. Ingresa tus datos, cotiza y
                        recibe nuestra asesoría. 100% online.
                    </p>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="combine">
                            <Select
                                options={typesDocumentOptions}
                                error={errors.typeDocument?.message}
                                {...register('typeDocument')}
                                className="select__field--right"
                            />
                            <Input
                                label="Nro. de documento"
                                error={errors.document?.message}
                                {...register('document')}
                                className="input__field--left"
                            />
                        </div>
                        <Input
                            label="Celular"
                            error={errors.cellphone?.message}
                            {...register('cellphone')}
                        />
                        <Checkbox
                            label="Acepto las Políticas de Privacidad"
                            error={errors.termsPrivacy?.message}
                            {...register('termsPrivacy')}
                        />
                        <Checkbox
                            label="Acepto las Políticas de Comunicaciones Comerciales"
                            error={errors.termsCommunications?.message}
                            {...register('termsCommunications')}
                        />

                        <Button type="submit" label="Cotizar" />
                    </form>
                </div>
            </main>
        </Layout>
    );
}
