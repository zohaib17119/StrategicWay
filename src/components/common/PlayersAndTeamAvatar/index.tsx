import React from "react";
import Styles from "./styles.module.scss";
import { getInitials } from "src/utils/getInitials";

interface IRenderAvatar {
  name?: string;
  image?: string;
  varaint?: "round" | "square";
  backgroundColor?: "primary" | "secondary" | "yellow" | "black" | "gray" | "red";
  size?: "xlarge" | "large" | "x-large" | "medium" | "small" | "x-small" | "m-small" | "m-small-1" | "x-small-2" | "very-small" | "medium-2" | "medium-3" | "xx-small";
  style?: React.CSSProperties;
  initialStyle?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
  customClass?: string;
  removeBg?: boolean;
  bgColor?: string;
}
const RenderAvatar = ({
  varaint = "square",
  backgroundColor = "primary",
  size = "large",
  removeBg= true,
  bgColor="",
  ...props
}: IRenderAvatar) => {
  return (
    <div
      style={props.containerStyle}
      className={`${removeBg ?    Styles.removeBgRenderAvatarMain : ""} ${bgColor === "blue" ? Styles.renderAvatarMainBlueBg : bgColor === "red" ? Styles.renderAvatarMainRedBg : bgColor === "darkRed" ? Styles.renderAvatarMainDarkRedBg: ''} ${Styles[varaint]} ${!props?.image ? Styles[backgroundColor] : ""
        } ${Styles[size]} dflexCenter ${props.customClass} ${Styles[props.customClass]}`}
    >
      {props?.image ? (
        <img fetchPriority="high" decoding="async"style={props?.style} src={props?.image} alt={props?.name} />
      ) : (
        <p style={props.initialStyle}> {getInitials(props?.name)} </p>
      )}
    </div>
  );
};

export default RenderAvatar;
