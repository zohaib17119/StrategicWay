import Styles from "./styles.module.scss";
import { FaSpinner } from "react-icons/fa";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  disable?: boolean;
  variant?: string;
  iconLocation?: string;
  color?: string;
  withOutOutline?: boolean;
  isLoading?: boolean;
  size?: string;
  icon?: string | React.ReactNode;
  prefixicon?: string | React.ReactNode;
  label?: string;
  customClasses?: string;
  className?: string;
  ref?: any;
  style?: React.CSSProperties;
  learningButton?: boolean;
  textBold?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const Button = ({
  disable = false,
  variant = "filled",
  iconLocation,
  withOutOutline = false,
  color = "primary",
  isLoading = false,
  size = "medium",
  customClasses = "",
  learningButton,
  className,
  textBold,
  type = 'button',
  ...props
}: ButtonProps) => {
  return (
    <button
      {...props}
      disabled={disable}
      className={`${Styles.qaBtn1}  ${withOutOutline ? Styles.withOutOutline : ""} ${learningButton ? Styles.learning : null} ${Styles[customClasses]} ${Styles[variant]} ${Styles[iconLocation]} ${Styles[color]} ${Styles[size]
        }  ${isLoading ? Styles.isLoadinga : ""} ${customClasses} ${disable ? Styles.disabledBtn : ""
        }`}
      onClick={props.onClick}
      style={{ color: `${color}`, ...props.style }}
      type={type}
    >
      {props.prefixicon ? <span className={`${Styles.btnIcon} me-2 ms-0`}> {props.prefixicon} </span> : ""}
      <span className={`${className} ${textBold ? Styles.BoldText : null}`}>{props.label}</span>
      {props.icon ? <span className={Styles.btnIcon}> {props.icon} </span> : ""}
      {isLoading && (
        <span className="loader_spinner">
          <FaSpinner  />
        </span>
      )}
    </button>
  );
};

export default Button;
