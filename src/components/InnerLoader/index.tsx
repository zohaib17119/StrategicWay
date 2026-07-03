import Styles from "./loader.module.scss";
interface IProps {
  customLoaderContainer?: string;
  customLoaderWrapper?: string;
}
const InnerLoader = ({ customLoaderContainer, customLoaderWrapper }: IProps) => {
  return (
    <div className={`${Styles.loaderMain} ${customLoaderContainer}`}>
      <div className={Styles.loader}>
      </div>
    </div>
  );
};

export default InnerLoader;
