import Styles from './styles.module.scss'
interface IProgressBarQa {
    progress: number
    variant?: 'small' | 'medium' | 'large' | 'responsiveHeight'
    color?: string
    defaultColor?: string
    customClass?: string
    min?: number
    max?: number
    striped?: boolean
    animated?: boolean
}

const ProgressBarQa = ({ 
    variant = 'small', 
    customClass = '', 
    color,
    defaultColor = 'primary',
    progress,
    min = 0,
    max = 100,
    striped = false,
    animated = false
}: IProgressBarQa) => {

    const percentage = Math.min(Math.max(((progress - min) / (max - min)) * 100, 0), 100)
    
    const colorVariableMap: Record<string, string> = {
        'primary': 'var(--primary)',
        'dark-primary': 'var(--dark-primary)',
        'secondary': 'var(--secondary)',
        'danger': 'var(--red)',
    }
    
    const getColor = (): string => {
        if (color) {
            return colorVariableMap[color] || color
        }
        
        if (defaultColor && defaultColor !== 'primary') {
            return colorVariableMap[defaultColor] || defaultColor
        }
        
        if (percentage <= 25) return colorVariableMap['danger']
        if (percentage <= 50) return colorVariableMap['secondary']
        if (percentage <= 75) return colorVariableMap['dark-primary']
        return colorVariableMap['primary']
    }
    
    const barColor = getColor()
    
    return (
        <div 
            className={`${Styles.ProgressBarQa_main} ${Styles[variant]} ${customClass}`}
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={min}
            aria-valuemax={max}
        >
            <div 
                className={`${Styles.ProgressBarQa_fill} ${striped ? Styles.striped : ''} ${animated ? Styles.animated : ''}`}
                style={{ 
                    width: `${percentage}%`,
                    backgroundColor: barColor
                }}
            />
        </div>
    )
}

export default ProgressBarQa