import Styles from "./styles.module.scss"
import { BiSolidRightArrow } from "react-icons/bi";

const KeyAreasSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.KeyAreasSF} `}>
                <div className={Styles.wrap}>
                    <h4>Main Challenge: {Variables?.MainChallenge}</h4>
                    <div className={Styles.child}>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>1</h5>
                            <h4>{Variables?.Challenge1Title} </h4>
                        </div>
                        <div className={`${Styles.second} ${Styles.square}`}>
                            <BiSolidRightArrow />
                            <h4>{Variables?.Challenge1Issue} </h4>
                        </div>
                        <div className={`${Styles.third} ${Styles.square}`}>
                            <BiSolidRightArrow />
                            <h4>{Variables?.Challenge1Timeline} </h4>
                        </div>
                    </div>
                    <div className={Styles.child}>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>2</h5>
                            <h4>{Variables?.Challenge2Title}  </h4>
                        </div>
                        <div className={`${Styles.second} ${Styles.square}`}>
                            <BiSolidRightArrow />
                            <h4>{Variables?.Challenge2Issue} </h4>
                        </div>
                        <div className={`${Styles.third} ${Styles.square}`}>
                            <BiSolidRightArrow />
                            <h4>{Variables?.Challenge2Timeline} </h4>
                        </div>
                    </div>
                    <div className={Styles.child}>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>3</h5>
                            <h4>{Variables?.Challenge3Title}  </h4>
                        </div>
                        <div className={`${Styles.second} ${Styles.square}`}>
                            <BiSolidRightArrow />
                            <h4>{Variables?.Challenge3Issue} </h4>
                        </div>
                        <div className={`${Styles.third} ${Styles.square}`}>
                            <BiSolidRightArrow />
                            <h4>{Variables?.Challenge3Timeline} </h4>
                        </div>
                    </div>
                    <div className={Styles.child}>
                        <div className={`${Styles.first} ${Styles.square}`}>
                            <h5>4</h5>
                            <h4>{Variables?.Challenge4Title}  </h4>
                        </div>
                        <div className={`${Styles.second} ${Styles.square}`}>
                            <BiSolidRightArrow />
                            <h4>{Variables?.Challenge4Issue} </h4>
                        </div>
                        <div className={`${Styles.third} ${Styles.square}`}>
                            <BiSolidRightArrow />
                            <h4>{Variables?.Challenge4Timeline} </h4>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default KeyAreasSF;