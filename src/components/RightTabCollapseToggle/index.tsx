import React from 'react';
import Styles from './styles.module.scss';
import { IoChevronBack, IoChevronForward } from "react-icons/io5";


interface IRightTabCollapseToggleProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const RobiIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg';

const RightTabCollapseToggle: React.FC<IRightTabCollapseToggleProps> = ({ isCollapsed, onToggle }) => {
  return (
    <div 
      className={`${Styles.collapseToggle} ${isCollapsed ? Styles.collapsed : Styles.expanded}`}
      onClick={onToggle}
      role="button"
      aria-label={isCollapsed ? "Expand right panel" : "Collapse right panel"}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
    >
      <div className={Styles.iconWrapper}>
        {isCollapsed ? <IoChevronBack /> : <IoChevronForward />}
      </div>
    </div>
  );
};

export default RightTabCollapseToggle;
