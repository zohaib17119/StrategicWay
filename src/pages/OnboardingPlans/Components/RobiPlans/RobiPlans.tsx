import { Card, Col } from 'react-bootstrap';
import Styles from '../styles.module.scss'; // Import the custom CSS
import Heading from 'src/components/common/Heading';
import { IoIosCheckmarkCircleOutline } from 'react-icons/io';
import { BsCurrencyDollar, BsInfoCircle } from 'react-icons/bs';
import Button from 'src/components/common/Button';
import TooltipCustom from 'src/components/common/TooltipCustom';

const RobiPlans = ({ data }) => {
    const BuyPackage = (pkgMode: string) =>{
        window.open('https://www.stretegic.ai/', '_blank', 'noopener,noreferrer');
    }
    return (
        <>
            <div className={`${Styles.mainHeading} my-5`}>
                <div className="row justify-content-center">
                    <div className="col-md-6 ">
                        <div className={Styles.firstHeading}>
                            <Heading
                                label="Robi AI Consulting Access"
                                variant="heading1"
                                className="f40 graphik-reg text-center" />
                        </div>
                        <div className={Styles.secondHeading}>
                            <Heading
                                label="Get the Power of Strategy and Real-Time Decision-Making at Your Fingertips."
                                variant="heading4"
                                className="f22 graphik-reg text-center" />
                        </div>
                    </div>
                    <div className="col-md-8">
                        <div className={Styles.thirdHeading}>
                            <Heading
                                label="Choose a consulting access plan that aligns with your business goals, giving you access to Robi’s capabilities as your AI-driven strategic advisor. Each plan includes a monthly allocation of Robi consulting."
                                variant="heading4"
                                className="f22  graphik-reg text-center" />
                        </div>
                    </div>
                </div>



            </div>
            {data.map((pkg, idx) => (
                <Col key={idx} md="4">
                    <div className={`${pkg.id === 2 ? Styles.RobiCardBorder : ""} ${Styles.packageCard} `}>
                        <Card className={`${Styles.mainCard} h-100 mb-3 border-0`}>
                            <Card.Body className='h-100'>
                                <div className={Styles.name}>
                                    <Heading
                                        label={pkg.name}
                                        variant="heading1"
                                        className="f30 graphik-reg text-center" />
                                        <TooltipCustom
                                            icon={<BsInfoCircle className='c-gray ms-2' />}
                                            content={<p className='f12'> {pkg.informationIconText} </p> }
                                            key={idx}
                                            customClass={"robiUpgrade"}
                                            placement='auto-end'
                                        />
                                </div>
                                <div className={Styles.subtext}>
                                    <Heading
                                        label={pkg.SubText}
                                        variant="heading3"
                                        className="f16 graphik-reg text-center" />
                                </div>
                                <div className={`${pkg.id === 3 ? 'd-block' : 'd-flex'} gap-3 my-3 align-items-center justify-content-center ${Styles.price}`}>
                                    {pkg.id === 3 ? (
                                        <Heading
                                        label={pkg.price}
                                        variant="heading1"
                                        className="f50 graphik-reg text-center" />
                                    ):(
                                        <div className={Styles.name}>
                                            <BsCurrencyDollar className='c-black f30 graphik-reg' />
                                            <Heading
                                                label={pkg.price}
                                                variant="heading1"
                                                className="f60 graphik-reg text-center" />
                                        </div>
                                    )} 
                                    <div className={`${pkg.id === 3 ? 'd-flex justify-content-center gap-2' : 'd-block'} ${Styles.perMonth}`}>
                                        <Heading
                                            label={pkg.pricePattern}
                                            variant="heading3"
                                            className="f16 graphik-reg text-center" />
                                        <Heading
                                            label={pkg.users}
                                            variant="heading3"
                                            className="f16 graphik-reg text-center" />
                                    </div>
                                </div>
                                <div className={Styles.consultingMinutes}>
                                    <Heading
                                        label={pkg.consultingMinutes}
                                        variant="heading3"
                                        className="f18 graphik-reg text-center" />
                                </div>
                                <ul className={`border-0 ${Styles.featuresList}`}>
                                    {pkg.features.map((feature, idx) => (
                                        <li key={idx} className={Styles.featuresItem}>
                                            <span className={Styles.checkIcon}>
                                                <IoIosCheckmarkCircleOutline style={{ marginRight: '8px' }} />
                                            </span>
                                            <Heading
                                                label={feature}
                                                variant="heading3"
                                                className="f16 text-left graphik-reg " />
                                            {/* <BsInfoCircle style={{ marginLeft: '8px' }} /> */}
                                        </li>
                                    ))}
                                </ul>
                                <Heading
                                    label={pkg.closingStatement}
                                    variant="heading3"
                                    className="f16 mt-3 graphik-reg text-center" />
                                <div className={Styles.button}>
                                    <Button
                                        type="button"
                                        variant="filled"
                                        color={pkg.buttonColor}
                                        label={pkg.buttontext}
                                        className="f14 graphik-medium"
                                        customClasses="c-white"
                                        onClick = {()=>{BuyPackage(pkg?.mode)}}
                                    />
                                </div>
                            </Card.Body>
                        </Card>
                    </div>
                </Col>
            ))}
        </>
    );
};

export default RobiPlans;