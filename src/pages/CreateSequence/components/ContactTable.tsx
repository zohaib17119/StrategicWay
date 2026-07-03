import { memo, useMemo, useState } from 'react'
import { FaLinkedin } from 'react-icons/fa6';
import { MdOutlineCall, MdOutlineEmail } from 'react-icons/md';
import { RxCross2 } from 'react-icons/rx';
import RenderAvatar from 'src/components/common/RenderAvatar';
import TooltipCustom from 'src/components/common/TooltipCustom';
const image = "https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2"

const ContactTable = ({ data, handleRemovePeopleFromSequence, Styles, }) => {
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
                <td width={20}>
                    <input type="checkbox" name={data?._id} id={data?._id} className={Styles.checkbox} />
                </td>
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
                        {data?.phone_numbers && data?.phone_numbers[0]?.sanitized_number?.length ?
                            <TooltipCustom
                                icon={<MdOutlineCall onClick={() => {
                                    if (data?.phone_numbers[0]) {
                                        window.open(`tel:${data?.phone_numbers[0]?.sanitized_number}`, "_blank");
                                    }
                                }} />}
                                content={data?.phone_numbers[0]?.sanitized_number}
                                key='PhoneNumber'
                                placement='top-start'
                                contentColor={'c-primary'}
                            />
                            : null}
                        <TooltipCustom
                            icon={<FaLinkedin onClick={() => window.open(data?.linkedin_url, "_blank")} />}
                            content={data?.linkedin_url}
                            key='LinkedinUrl'
                            placement='top-start'
                            contentColor={'c-primary'}
                        />
                    </div>
                </td>
                <td>
                    <div className={Styles.removeBtn}>
                        <span onClick={() => handleRemovePeopleFromSequence(data)}><RxCross2 /></span>
                    </div>
                </td>
            </tr>
        </>
    )
}

export default memo(ContactTable)