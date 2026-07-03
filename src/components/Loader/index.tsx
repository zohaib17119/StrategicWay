import Styles from "./loader.module.scss";
import LoaderGif from "../../assets/gifs/loader.gif"
import NewLogoGif from "../../assets/new-logo.gif"
import { domainConfig } from "src/hooks/useDomainConfig";

interface IProps {
  customLoaderContainer?: string;
  customLoaderWrapper?: string;
}
const Loader = ({ customLoaderContainer, customLoaderWrapper }: IProps) => {
  const loaderSrc = domainConfig.isstretegic ? NewLogoGif : LoaderGif;

  return (
    <div className={`${Styles.loaderMain} ${customLoaderContainer}  ${Styles[customLoaderContainer]} `}>
      <img
        src={loaderSrc}
        className={customLoaderWrapper}
        alt="Logo"
      />
    </div>
  );
};

export default Loader;
