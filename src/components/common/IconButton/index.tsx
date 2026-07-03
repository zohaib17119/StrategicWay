/* eslint-disable @typescript-eslint/no-explicit-any */
import Heading from "../Heading";
import TooltipCustom from "../TooltipCustom";
import Styles from "./styles.module.scss";

interface IIconButton{
  disable?: boolean,
  variant?: string,
  isLoading?: boolean,
  color?: string,
  className?: string,
  onClick?: any,
  label?: string,
  icon?: any,
  content?: string,
  key?: string,
  customClass?: string,
  tooltipPlacement?: string,
  iconFontSize?: string,
}

const IconButton = ({
  disable = false,
  variant = "transparent",
  isLoading = false,
  color = "black",
  content, 
  key,
  customClass,
  tooltipPlacement,
  iconFontSize = "",
  ...props
}:IIconButton) => {
  return (
    <button
      disabled={disable}
      className={` ${props.className} ${Styles[props.className]} ${Styles.iconBtn} ${Styles[variant]} ${
        Styles[color]
      } ${isLoading ? `${Styles.isLoading}` : ""} 
         `}
      onClick={props.onClick}
    >
      <span>{props.label}</span>
      {content ? (
        <TooltipCustom
          content={
            <div>
              <Heading
                label={content}
                variant="heading5"
                customClasses={Styles.AdjustTheFontFamilyForTooltip}
              />
            </div>
          }
          key={key}
          placement={tooltipPlacement}
          icon={props.icon ? <span>{props.icon}</span> : null}
          customClass={customClass}
          fontSizeOfIcon={iconFontSize}
        />
      ) : (
        props.icon ? <span>{props.icon}</span> : null
      )}
    </button>
  );
};

export default IconButton;
