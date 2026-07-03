const thankYouImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/stretegic.jfif'

const InterviewThankYouPage = () => {

  return (
    <div className="text-center d-flex justify-content-center align-items-center flex-column" style={{height:"100vh"}}>
      <div>
        <img fetchPriority="high" decoding="async"src={thankYouImg} alt="Thank You"/>
      </div>
      <div className="my-4">
        <h1 >Thank You!</h1>
        <p>Thank you! Your response has been received. We appreciate your time.</p>
      </div>
    </div>
  );
};

export default InterviewThankYouPage;
