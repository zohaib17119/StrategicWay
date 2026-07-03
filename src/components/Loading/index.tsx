/* eslint-disable @typescript-eslint/no-explicit-any */
import Loader from "src/components/Loader";
interface IProps {
  loaded: boolean;
  loaderContainerClass: string;
  loaderWrapperClass: string;
  children: any;
}
const Loading = ({
  loaded,
  loaderContainerClass,
  loaderWrapperClass,
  children,
}: IProps) => {
  return (
    <>
      {loaded ? (
        children
      ) : (
        <Loader
          customLoaderContainer={loaderContainerClass}
          customLoaderWrapper={loaderWrapperClass}
        />
      )}
    </>
  );
};

export default Loading;
