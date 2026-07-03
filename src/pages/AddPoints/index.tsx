import { useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import TextFieldQa from 'src/components/common/TextFieldQa'
import Styles from './styles.module.scss'
import global from "src/global.module.scss";
import Can from "src/components/Can";
import PageHeader from "src/components/PageHeader";
import { headersAdmin } from "src/config/navigation";
import { roles } from "src/constants/roles";
import Heading from 'src/components/common/Heading';
import TransactionServices from 'src/Services/transaction.service';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import { Elements } from '@stripe/react-stripe-js';
import { stripePromise } from 'src/config/stripe';
import PaymentComponent from 'src/components/Stripe';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
const AddPoints = () => {
  const stripe = useStripe();
  const [recepientPts, setRecepientPts] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [paymentError, setPaymentError] = useState(null);

  const elements = useElements();
  const handlePtsChange = (e: any) => {
    if (e.target.name === 'points') {

      setRecepientPts(e.target.value);
      setPrice(e.target.value / 100);
    } else {
      setPrice(e.target.value);
      setRecepientPts(e.target.value * 100);
    }
    // Check if the entered price is greater than 9999
    if (e.target.name === 'price' && e.target.value > 9999) {
      setPaymentError("Amount must be no more than $9999 ");
      return;
    } else {
      setPaymentError(null);
    }
  };




  const createStripeCheckoutSession = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      toast.info
      return;
    }

    const { token, error } = await stripe.createToken(elements.getElement(CardElement));
    if (error) {
      setPaymentError(error.message);
    } else {
      try {
        const response = await TransactionServices.createPaymentInstance(price);

        const clientSecret = response.data.data.clientSecret;

        const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        });

        if (error) {
          console.error(error);
        } else if (paymentIntent.status === 'succeeded') {
          console.log('Payment successful');
        }
      } catch (error) {
        toast.error(error?.message);
      }
    }
  }
  const navigate = useNavigate()


  return (

    <>
      <Row>
        <Col md={12}>
          <Can allowedRoles={[roles.ADMIN]}>
            <PageHeader headers={headersAdmin} />
          </Can>
        </Col>
        {/* <Col md={6} className='iconSpaceOnTab'>
          <div className='pe-2'>
            <WorkspaceParticipants />
          </div>
        </Col> */}
      </Row>

      <Row>
        <Col md={12}>
          <div className={`${Styles.transactionsForm} ${global.cardboxshadowqa} mt-5`}>
            <Row>
              <Col md={11}>
                <Heading label=" Buy Points" />
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <TextFieldQa
                  label="Points to buy"
                  placeholder="Enter Points"
                  name='points'
                  action="Points"
                  variant="bordered"
                  onChange={handlePtsChange}
                  value={recepientPts.toString()}
                />
              </Col>

              <Col md={6}>
                <TextFieldQa
                  label="Price"
                  name='price'
                  onChange={handlePtsChange}
                  value={price.toString()}
                  placeholder="$ Input Price"
                  variant="bordered"
                />
              </Col>

              {/* <Col md={2} className={`${Styles.addPoint}`}>
                <Button
                  label="Add Points "
                  color="secondary"
                  size="medium"
                  onClick={createStripeCheckoutSession}
                />
              </Col> */}
              <Col md={6} className={`${Styles.pointValue} mt-1`}>
                <p>Current Points Value: <span>$ 1 = 100 points</span></p>
              </Col>
              {paymentError && (
                <Col md={6} className={`${Styles.errorMessage} mt-1`}>
                  <p className='c-secondary'>{paymentError}</p>
                </Col>
              )}
            </Row>
          </div>

          <div className={`${Styles.transactionsForm} ${global.cardboxshadowqa} mt-5`}>
            <Row>
              <Elements stripe={stripePromise}>
                <PaymentComponent amount={recepientPts} />
              </Elements>

            </Row>

            {/* <Row>
              <Col md={12}>
                <Heading label="Contact Information" variant='heading4' />
                <TextFieldQa
                  variant="bordered"
                  placeholder="Name"
                />
              </Col>

              <Col md={12}>
                <TextFieldQa
                  placeholder="Email"
                  variant="bordered"
                />
              </Col>

              <Col md={12}>
                <Heading label="Card Information" variant='heading4' />
                <TextFieldQa
                  placeholder="Card Number"
                  variant="bordered"
                />
              </Col>

              <Col md={6}>
                <TextFieldQa
                  placeholder="MM / YY"
                  variant="bordered"
                />
              </Col>

              <Col md={6}>
                <TextFieldQa
                  placeholder="CVC"
                  variant="bordered"
                />
              </Col>

              <Col md={6}>
                <TextFieldQa
                  placeholder="United States"
                  variant="bordered"
                />
              </Col>

              <Col md={6}>
                <TextFieldQa
                  placeholder="zip"
                  variant="bordered"
                />
              </Col>

              <Col md={3} className={`${Styles.payNow} mt-2`}>
                <Button
                  label="Pay Now "
                  color="secondary"
                  size="medium"
                />
              </Col>
            </Row> */}
          </div>
        </Col>
      </Row>
    </>

  )
}

export default AddPoints;