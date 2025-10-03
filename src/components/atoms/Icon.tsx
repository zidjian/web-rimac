import AddUserIcon from '../../assets/icons/IcAddUserLight.svg?react';
import HomeIcon from '../../assets/icons/IcHomeLight.svg?react';
import HospitalIcon from '../../assets/icons/IcHospitalLight.svg?react';
import ProtectionIcon from '../../assets/icons/IcProtectionLight.svg?react';
import PhoneIcon from '../../assets/icons/IcTelephoneSolid.svg?react';
import ChevronDown from '../../assets/icons/IcChevronDown.svg?react';
import CircleArrowLeft from '../../assets/icons/IcCircleArrowLeft.svg?react';
import User from '../../assets/icons/IcUser.svg?react';

const icons = {
    addUser: AddUserIcon,
    home: HomeIcon,
    hospital: HospitalIcon,
    protection: ProtectionIcon,
    phone: PhoneIcon,
    'chevron-down': ChevronDown,
    'circle-arrow-left': CircleArrowLeft,
    user: User,
};

type IconProps = {
    name: keyof typeof icons;
    size?: number;
    color?: string;
    className?: string;
};

export function Icon({
    name,
    size = 24,
    color = 'currentColor',
    className,
}: IconProps) {
    const Component = icons[name];
    return (
        <Component
            width={size}
            height={size}
            fill={color}
            className={className}
        />
    );
}
