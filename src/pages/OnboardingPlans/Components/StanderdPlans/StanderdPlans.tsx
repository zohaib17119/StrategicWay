import { Card, Col } from 'react-bootstrap';
import Styles from '../styles.module.scss'; // Import the custom CSS
import { IoIosCheckmarkCircleOutline } from 'react-icons/io';
import { BsCurrencyDollar, BsInfoCircle } from 'react-icons/bs';
import Button from 'src/components/common/Button';
import Heading from 'src/components/common/Heading';
import TooltipCustom from 'src/components/common/TooltipCustom';

const StanderdPlans = ({ data }) => {

    const BuyPackage = (pkgMode: string) => {
        window.open('https://www.stretegic.ai/', '_blank', 'noopener,noreferrer');
    }
    return (
        <>

            {data.map((pkg, idx) => (
                <Col key={idx} className='d-flex align-items-center' md="4">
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
                                        content={<p className='f12'> {pkg.informationIconText} </p>}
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
                                    ) : (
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
                                <ul className={Styles.featuresList}>
                                    {pkg.features.map((feature, idx) => (
                                        <li key={idx} className={Styles.featuresItem}>
                                            <span className={Styles.checkIcon}>
                                                <IoIosCheckmarkCircleOutline style={{ marginRight: '8px' }} />
                                            </span>
                                            <Heading
                                                label={feature}
                                                variant="heading3"
                                                className="f16 text-left graphik-reg " />
                                            {pkg.id === 1 && idx === 0 ? null : (
                                                <TooltipCustom
                                                    icon={<BsInfoCircle className='c-gray ms-2' />}
                                                    content={<p className='f12'>{pkg?.featuresInformationIconText[idx]}</p>}
                                                    customClass="robiUpgrade"
                                                    placement="auto-end"
                                                    key={idx}
                                                />
                                            )}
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
                                        className="f16 graphik-medium"
                                        customClasses="c-white"
                                        onClick={() => { BuyPackage(pkg?.mode) }}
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

export default StanderdPlans;