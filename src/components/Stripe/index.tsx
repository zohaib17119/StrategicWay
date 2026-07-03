// PaymentComponent.js

import { useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import TransactionServices from 'src/Services/transaction.service';
import { toast } from 'react-toastify';
import Button from '../common/Button';
import './stripe.css'
import { useAuth } from 'src/hooks/useAuth';

const PaymentComponent = (props) => {
    const stripe = useStripe();
    const elements = useElements();
    const [paymentError, setPaymentError] = useState(null);
  const { user } = useAuth();
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (user?.blocked_transactions) {
            toast.error("Transactions are Blocked. Please contact support");
            return;
        }
        if (props.amount <= 0) {
            toast.error("Please enter a valid amount");
            return;
        }
        else if (props.amount / 100 > 9999) {
            toast.error("Amount must be no more than $9999");
            return;
        }

        const { token, error } = await stripe.createToken(elements.getElement(CardElement));

        if (error) {
            toast.error(error.message);
            setPaymentError(error.message);
        } else {
            try {
                const response = await TransactionServices.createPaymentInstance(props.amount);

                const clientSecret = response.data.data.clientSecret;

                const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
                    payment_method: {
                        card: elements.getElement(CardElement),
                    },
                });

                if (error) {
                    toast.error(error.message);
                    console.error(error, "here is the rr");
                } else if (paymentIntent.status === 'succeeded') {
                    toast.success('Payment successful');
                    await TransactionServices.updatePoints(props.amount);
                    toast.success(`${props.amount} points added to your wallet`);

                }
            } catch (error) {
                toast.error(error?.responsereq.user.type);
                console.error(error, "here is the rrs");
            }
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="CardElementContainer d-flex align-items-center p-3" >
                <CardElement className="CardElement"
                    options={{
                        style: {
                            base: {
                                fontSize: '20px',
                                padding: '10px',
                                fontWeight: '500',
                                color: '#000000',
                                '::placeholder': {
                                    color: '#000000',
                                },
                            }
                        },
                    }}
                />
                {/* <button type="submit">Pay</button> */}
                <div className='payBtn'>
                    <Button
                        label="Pay"
                        color="secondary"
                        size="medium"
                        onClick={handleSubmit}
                    />
                </div>
            </div>
            {paymentError && <div style={{ color: 'red' }}>{paymentError}</div>}
        </form>
    );
};

export default PaymentComponent;
