import { useEffect, useState } from 'react'
import { useLearningAI } from 'src/hooks/form/useLearningAI'
import { InteractiveAvatar } from '../avatarList'
import { Spinner } from 'react-bootstrap'
import Button from 'src/components/common/Button'
import Styles from './styles.module.scss'
import { useCourse } from 'src/hooks/form/useCourse';

const LessonComponent = ({ lessonDetails }) => {
    const { store: { course: courseDetails } } = useCourse(null)
    const { generateScripts } = useLearningAI(null)
    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(false);
    let avatarURL = InteractiveAvatar.filter((i: any) => i?.pose_id == courseDetails?.avatarId)
    const generateScriptsHandler = async () => {
        setLoader(true)
        setError(false);
        try {
            await generateScripts({
                moduleTitle: courseDetails?.title,
                courseDescription: courseDetails?.description,
                lessonTitle: lessonDetails?.title,
                lessonDescription: lessonDetails?.description,
                lessonContent: [...lessonDetails?.content],
                lessonId: lessonDetails?.id,
            });

            if (lessonDetails?.script?.length === 0) {
                throw new Error('Empty script returned');
            }

            setLoader(false);
        } catch (e) {
            console.error('Script generation failed:', e);
            setError(true);
            setLoader(false);
        }
    }

    useEffect(() => {
        generateScriptsHandler()
    }, [])

    useEffect(() => {
        if (lessonDetails?.script?.length > 0) {
            setLoader(false)
        }
    }, [lessonDetails?.script])

    return (
        <>
            <div className='d-flex align-items-center gap-3 my-2'>
                <div className={Styles.CourseTitleHeading}>Title:</div>
                <div className={Styles.CourseTitle}>{lessonDetails?.title}</div>
            </div>
            <div className='d-flex align-items-center gap-3 my-2'>
                <div className={Styles.CourseDescriptionHeading}>Description:</div>
                <div className={Styles.CourseDescription}>{lessonDetails?.description}</div>
            </div>
            <div className='my-2'>
                <div className={Styles.CourseContentHeading}>Content:</div>

                {lessonDetails?.content?.length > 0 ? lessonDetails?.content.map((i: any) => {
                    return <div className={Styles.CourseContent}>{`- ${i}`}</div>
                }) : null}
            </div>
            <div className={Styles.LessonPreviewMainWrapper}>
                <div className={Styles.LessonTeacherImage}>
                    <img fetchPriority="high" decoding="async"src={avatarURL[0]?.normal_preview} />
                </div>
                <div className={Styles.LessonScript}>
                    {lessonDetails?.script?.length > 0 ?
                        <div className={Styles.LessonScriptText}>{lessonDetails?.script?.length > 0 ? lessonDetails?.script.map((i: any) => { return i.paragraph }) : ''} </div>
                        : loader ? <div className={Styles.LessonScriptText}>Loading Scripts... <Spinner size="sm" /></div>
                            : error ? <div >❌ Failed to generate script please try to regenerate this script</div>
                                : <Button label="Generate Script" onClick={generateScriptsHandler} />
                    }
                </div>
            </div>
            <div className='d-flex w-100 justify-content-end'>
                <Button isLoading={loader} disabled={loader} type="submit" label={loader ? 'Loading...' : 'Re-Generate Script'} onClick={() => generateScriptsHandler()} />
            </div>
        </>
    )
}

export default LessonComponent