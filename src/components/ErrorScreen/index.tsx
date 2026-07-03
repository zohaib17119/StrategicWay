import './style.css';
import { BsExclamationLg } from 'react-icons/bs';
import Button from 'src/components/common/Button';

function ErrorScreen() {

  const refreshPage = () => {
    window.location.reload();
  };

  return (
    <div className='MainErrorBody'>
      <div className='Appp'>
        <div className='BsExclamationLg'>
          <BsExclamationLg className='text-white f50' />
        </div>
        <h1 style={{ color: 'var(--secondary)' }}>Error</h1>
        <p className='f20'> Action Unsuccessful </p>
        <p style={{ color: 'var(--gray)' }} className='my-2 text-center graphik-reg'>Your recent action could not be completed due to an unexpected error. <p className='graphik-semibold' >Please refresh  your browser</p> or click the button below to refresh.</p>
        <div className='GobackBtn mt-4'>
          <Button label='Refresh Page' onClick={refreshPage} variant="secondary" />
        </div>
      </div>
    </div>
  );
}

export default ErrorScreen;
