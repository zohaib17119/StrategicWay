import React from 'react';
import Styles from './styles.module.scss';
import TooltipCustom from '../common/TooltipCustom';
import Heading from '../common/Heading';
import { FiLock } from 'react-icons/fi';

interface LockedTooltipItemProps {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
  tooltipText?: string;
  containerClassName?: string;
  key?: string;
  tooltipPlacement?: string;
}

const LockedTooltipItem: React.FC<LockedTooltipItemProps> = ({
  icon: Icon,
  text,
  key,
  tooltipPlacement= 'top',
  tooltipText = 'Upgrade to get access',
  containerClassName = '',
}) => {
  return (
    <li className={`${Styles.tooltipContainer} ${containerClassName}`}>
      <div className={Styles.disablePeople}>
        <Icon className={Styles.icons} />
        <span className="mt-1">{text}</span>
      </div>
      <TooltipCustom
        content={
            <div>
            <Heading
                label={tooltipText}
                variant="heading5"
                customClasses={Styles.AdjustTheFontFamilyForTooltip}
            />
            </div>
        }
        key={key}
        customClass="permissionToolBg"
        contentColor='c-primary'
        placement={tooltipPlacement}
        icon={<FiLock className={`${Styles.lockIcon} f16 c-gray`} />}
      />
    </li>
  );
};

export default LockedTooltipItem;