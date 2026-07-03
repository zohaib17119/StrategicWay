import { useMemo, useState } from 'react'
import { AiOutlineMail } from 'react-icons/ai';
import { FaLinkedin } from 'react-icons/fa6';
import { FiPhone } from 'react-icons/fi';
import { MdOutlineCall, MdOutlineEmail } from 'react-icons/md';
import { RxCross2 } from 'react-icons/rx';
import RenderAvatar from 'src/components/common/RenderAvatar';
import TooltipCustom from 'src/components/common/TooltipCustom';
import { useAuth } from 'src/hooks/useAuth';
import { useAppSelector } from 'src/store';
const image = "https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2"

const ContactTable = ({ data, handleRemovePeopleFromSequence, Styles, HandleStatusChange }) => {
    const { permission, user, } = useAuth();

    const [isImageValid, setIsImageValid] = useState(false);

    useMemo(() => {
        if (data?.photo_url) {
            const img = new Image();
            img.src = data?.photo_url;
            img.onload = () => setIsImageValid(true);
            img.onerror = () => setIsImageValid(false);
        } else {
            setIsImageValid(false);
        }
    }, [data?.photo_url]);

    return (
        <>
            <tr key={data._id}>
                {permission["sequencesAdmin"] ?
                    <td width={20}>
                        <input type="checkbox" onChange={() => HandleStatusChange(data)} checked={data?.isChecked} name={data?._id} id={data?._id} className={Styles.checkbox} />
                    </td>
                    : null}
                <td width={50} className={Styles.avatar}>
                    {!isImageValid ?
                        <RenderAvatar
                            image={image}

                            varaint="round"
                            size="m-small"
                        />
                        :
                        <RenderAvatar
                            image={data?.photo_url}
                            varaint="round"
                            size="m-small"
                        />
                    }
                </td>
                <td className="text-capitalize">{data?.name || "-"}</td>
                <td className="text-capitalize">{data?.organization?.name || "-"}</td>
                <td className={` text-capitalize`}>
                    <div className={Styles.JobTitle}>{data?.headline || "-"} </div>
                </td>
                <td>
                    <div className={Styles.SocialIcons}>
                        <TooltipCustom
                            icon={<MdOutlineEmail onClick={() => { window.open(`mailto:${data?.email}`, "_blank"); }} />}
                            content={data?.email?.includes("email_not_unlocked@domain.com") || !data?.email ? "N/A" : data?.email}
                            key='email'
                            placement='top-start'
                            contentColor={'c-primary'}
                        />
                        {data?.phoneNumber?.length
                            ? <TooltipCustom
                                icon={<MdOutlineCall onClick={() => {
                                    if (data?.phoneNumber) {
                                        window.open(`tel:${data?.phoneNumber}`, "_blank");
                                    }
                                }} />}
                                content={data?.phoneNumber}
                                key='PhoneNumber'
                                placement='top-start'
                                contentColor={'c-primary'}
                            /> : null}
                        <TooltipCustom
                            icon={<FaLinkedin onClick={() => window.open(data?.linkedinUrl, "_blank")} />}
                            content={data?.linkedinUrl}
                            key='LinkedinUrl'
                            placement='top-start'
                            contentColor={'c-primary'}
                        />
                    </div>
                </td>
                {permission["sequencesAdmin"] ?
                    <td>
                        <div className={Styles.removeBtn}>
                            <span onClick={() => handleRemovePeopleFromSequence(data)}><RxCross2 /></span>
                        </div>
                    </td> : null}
            </tr >
        </>
    )
}

export default ContactTable