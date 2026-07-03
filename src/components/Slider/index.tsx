import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader

interface IProps {
  autoPlay?: boolean;
  emulateTouch?: boolean;
  showArrows?: boolean;
  showThumbs?: boolean;
  showStatus?: boolean;
  infiniteLoop?: boolean;
  renderItem?: any;
  renderThumbs?: any;
  renderArrowPrev?: any;
  renderArrowNext?: any;
  key?: any;
  children?: any;
}

const Slider = ({ children, ...props }: IProps) => {
  return <Carousel {...props}>{children}</Carousel>;
};

export default Slider;
