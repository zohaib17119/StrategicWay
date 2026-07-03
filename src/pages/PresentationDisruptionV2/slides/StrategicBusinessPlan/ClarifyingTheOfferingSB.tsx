import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const ClarifyingTheOfferingSB = ({ Variables }) => {

    const fieldsetStyle: React.CSSProperties = {
        border: '0.15cqw dashed #439cb8',
        borderRadius: '1cqw',
        paddingTop: '2cqh',          // pushes content below the legend
        paddingLeft: '1cqw',
        paddingRight: '1cqw',
        paddingBottom: '1cqh',
        position: 'relative',
        height: '30cqh',
        overflow: 'visible',         // MUST be visible so legend is not clipped
        backgroundColor: 'var(--white)',
        boxSizing: 'border-box',
    }

    const legendStyle: React.CSSProperties = {
        position: 'absolute',
        top: '-1.5cqh',
        left: '1cqw',
        fontSize: '1.2cqw',
        fontFamily: "'Grpahik Medium', sans-serif",
        color: '#439cb8',
        backgroundColor: 'var(--white)',
        padding: '0 0.5cqw',
        lineHeight: 1.4,
        zIndex: 10,
        whiteSpace: 'nowrap',
    }

    const scrollableContentStyle: React.CSSProperties = {
        overflowY: 'auto',
        height: '100%',              // fills the padded area inside fieldset
        paddingRight: '0.3cqw',
        boxSizing: 'border-box',
    }

    const scrollbarStyle = `
        .clarifying-scroll::-webkit-scrollbar {
            width: 0.19cqw;
            background-color: var(--very-light-gray);
        }
        .clarifying-scroll::-webkit-scrollbar-thumb {
            border-radius: 1cqw;
            background-color: var(--gray);
        }
        .clarifying-scroll::-webkit-scrollbar-thumb:hover {
            background-color: var(--primary);
        }
    `

    return (
        <div className={Styles.slideMain}>
            <style>{scrollbarStyle}</style>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div
                className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ClarifyingTheOfferingSB} ${Styles.RiskAssessment}`}
            >
                <div className={Styles.ChildBoxWrap}>

                    {/* LEFT COLUMN */}
                    <div className={Styles.ChildBoxWrapleftParent}>

                        {/* Product/Service box */}
                        <div style={{ ...fieldsetStyle, marginBottom: '4cqh' }}>
                            <h4 style={legendStyle}>Product/Service</h4>
                            {/* inner div handles overflow/scroll — fieldset stays visible */}
                            <div
                                className="clarifying-scroll"
                                style={scrollableContentStyle}
                            >
                                <ul style={{ margin: 0, paddingLeft: '1.5cqw', listStyleType: 'disc' }}>
                                    <li style={{ fontSize: '1.3cqw', fontFamily: "'Grpahik Regular', sans-serif", lineHeight: '3.8cqh' }}>
                                        <TooltipCustom
                                            content={Variables?.Product_Service}
                                            icon={<span>{Variables?.Product_Service}</span>}
                                        />
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Differentiator box */}
                        <div style={fieldsetStyle}>
                            <h4 style={legendStyle}>Differentiator</h4>
                            <div
                                className="clarifying-scroll"
                                style={scrollableContentStyle}
                            >
                                <ul style={{ margin: 0, paddingLeft: '1.5cqw', listStyleType: 'disc' }}>
                                    <li style={{ fontSize: '1.3cqw', fontFamily: "'Grpahik Regular', sans-serif", lineHeight: '3.8cqh' }}>
                                        <TooltipCustom
                                            content={Variables?.Differentiator}
                                            icon={<span>{Variables?.Differentiator}</span>}
                                        />
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN — unchanged */}
                    <div className={Styles.ChildBoxWrapRight}>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer}>
                                <h4>Roadmap Highlight</h4>
                                <ul>
                                    <li>
                                        <TooltipCustom
                                            content={Variables?.Roadmap_Highlight}
                                            icon={<span>{Variables?.Roadmap_Highlight}</span>}
                                        />
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} ${Styles.ChildBoxLast}`}>
                            <div className={Styles.ChildBoxBulletContainer}>
                                <h4>Value Add</h4>
                                <ul>
                                    <li>
                                        <TooltipCustom
                                            content={Variables?.Value_Add}
                                            icon={<span>{Variables?.Value_Add}</span>}
                                        />
                                    </li>
                                </ul>
                            </div>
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

export default ClarifyingTheOfferingSB