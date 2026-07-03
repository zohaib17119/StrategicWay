import { FiMonitor } from 'react-icons/fi'
import Styles from './styles.module.scss'
import { BsTablet } from 'react-icons/bs'
import { BiMobileAlt } from 'react-icons/bi'
import { useAuth } from 'src/hooks/useAuth'

interface IDudaCard {
    template_name: string
    template_img?: string
    template_tablet: string
    template_PC: string
    template_mobile: string
    template_preview: string
    navigate_to_start_create_site: any
    buttonName1: string
    buttonName2: string
}

const DudaCard = (props: IDudaCard) => {
  const { user } = useAuth();
    return (
        <div className={Styles.dudaCard_mian} style={{ marginBottom: '40px' }}>
            <div className={Styles.templateImg}>
                {user?.roleId && user?.roleId?.code == 'ADMIN' ? (
                    <div className={Styles.dudaCardHover} >
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginTop: '20px', flexDirection: 'column', width: '100%', height: '100%' }}>
                            <a style={{
                                backgroundColor: 'black',
                                padding: '0.8vh 1.6vw',
                                fontSize: '100%',
                                color: 'white',
                                minWidth: '200px',
                                borderRadius: '100px',
                                textAlign: 'center',
                                cursor: 'pointer',
                                textDecoration: 'none'
                            }}
                                onClick={props.navigate_to_start_create_site} >
                                {props.buttonName1}
                            </a>
                            <a
                                style={{
                                    backgroundColor: 'transparent',
                                    border: '1px solid white',
                                    padding: '0.8vh 1.6vw',
                                    fontSize: '100%',
                                    fontWeight: '800',
                                    color: 'white',
                                    textAlign: 'center',
                                    minWidth: '200px',
                                    borderRadius: '100px',
                                    cursor: 'pointer',
                                    textDecoration: 'none'
                                }}
                                href={props.template_preview} target='_blank' >
                                {props.buttonName2}
                            </a>
                        </div>

                    </div>
                ) : null}
                {

                    props.template_img &&
                    <img fetchPriority="high" decoding="async"loading="lazy" src={props.template_img} alt={props.template_name} />
                }

            </div>
            <div className={`${Styles.dudaCard_footer} dflexCenter`}>
                <p className='text-uppercase oneline-text'>{props.template_name} </p>
                <div className={`${Styles.dudaCard_icons} text-right`}>
                    <span className={`${Styles.active} cursor-pointer`}><a href={props.template_PC} target="_blank"><FiMonitor /></a></span>
                    <span className='cursor-pointer'> <a href={props.template_tablet} target="_blank"><BsTablet /></a></span>
                    <span className='cursor-pointer'><a href={props.template_mobile} target="_blank"><BiMobileAlt /></a></span>
                </div>
            </div>
        </div>
    )
}

export default DudaCard