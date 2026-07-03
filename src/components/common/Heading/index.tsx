import Styles from "./styles.module.scss";

interface IHeading {
  color?: "black" | "primary" | "secondary" | "dullBlack" | "yellow" | "gray";
  variant?: "heading1" | "heading2" | "heading3" | "heading4" | "heading5" | "heading6" | "heading7" | "heading8" | "heading9" | "HeadingWithRegularFont" | "pixelsPerfontFOnt" | "FontS28-FontFamSemibold" | "forlearningModuleMainHeading" | "heading-f24" | "adminWelcomeUserGreeting"
  customClasses?: string;
  border?: string;
  label: string;
  style?: React.CSSProperties;
  className?: string;
}

const Heading = ({ color = "black", variant = "heading3", customClasses, className, ...props }: IHeading) => {
  return (
    <>
      <h4
        {...props}
        className={`${Styles.heading}  ${Styles[customClasses]} ${Styles[variant]} ${Styles[props.border]
          }  ${Styles[color]} ${customClasses} ${className}`}
      >
        {props.label}
      </h4>
    </>
  );
};

export default Heading;
