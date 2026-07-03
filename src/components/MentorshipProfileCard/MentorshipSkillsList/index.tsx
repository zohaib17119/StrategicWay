import { useState } from "react";
import { IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";


interface IMentorshipSkillsList {
    optionsArr: [{ _id: string, title?: string, name?: string }]
    icon: any
}

const MentorshipSkillsList = ({ optionsArr, icon }: IMentorshipSkillsList) => {

    const [showAll, setShowAll] = useState(false)
    const slicedOptions = optionsArr.slice(0, 3);

    return (
        <>
            <ul>
                {
                    (showAll ? optionsArr : slicedOptions)?.map((skill) => {
                        return (
                            <li className='dflexCenter gap-3 graphik-reg f16 my-2' key={skill?._id}>
                                <img fetchPriority="high" decoding="async"src={icon} alt='icon' />
                                <span className='f14'>{skill?.title}</span>
                            </li>
                        )
                    })
                }
            </ul>
            {
                optionsArr?.length > 3 ?
                    <p className='f12 c-primary cursor-pointer d-inline-block' onClick={() => setShowAll(!showAll)}>
                        <span className='graphik-reg'> {showAll ? 'View Less' : 'View All'} </span>
                        <span> {showAll ? <IoChevronUpOutline /> : <IoChevronDownOutline />} </span>
                    </p>
                    : ''
            }
        </>
    )
}

export default MentorshipSkillsList