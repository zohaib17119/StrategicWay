import './ThankYouPage.css';
const thankYouImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/no-video.png'

const ThankYouPage = () => {

  return (
    <div className="thank-you-container">
        <img fetchPriority="high" decoding="async"src={thankYouImg} alt="Thank You" className="thank-you-img" />
        <h1 className="thank-you-title">Thank You!</h1>
        <p className="thank-you-message">Your submission has been received. We appreciate your time and feedback.</p>
    </div>
  );
};

export default ThankYouPage;
