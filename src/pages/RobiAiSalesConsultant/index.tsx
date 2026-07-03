import RobiSalesConsultant from "../RobiSalesConsultant";
import { useRef, useEffect } from 'react';
import Styles from './styles.module.scss'


const RobiAiSalesConsultant = () => {

  const videoRef = useRef(null);

  useEffect(() => {
    // Remove automatic camera access on mount
    // Camera will be accessed only when user explicitly needs it
  }, []);

  return (
    <div className="bg-dark min-vh-100">
      <RobiSalesConsultant/>
      <video className={Styles.userVideo} ref={videoRef} autoPlay playsInline  />

    </div>
  );
};

export default RobiAiSalesConsultant;