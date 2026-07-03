import { usePresentationDisruption } from "src/hooks/form/usePresentationDisruption";
import { ManageTemplates } from "./slides/ManageTemplates";

export const ManageSlidesComponent = ({slideIndex}) => {
    const {
        store: { videosList, presentationType }
    } = usePresentationDisruption(null);
    console.log('type...presentation...', presentationType)
    if (videosList?.length > 0 && presentationType != '') {
        return ManageTemplates?.[presentationType]?.[slideIndex](
            videosList[videosList.findIndex((i: any) => i.slideNumber == slideIndex)]?.videoObj,
            videosList[videosList.findIndex((i: any) => i.slideNumber == slideIndex)]?.VisualExplaination
        )
    }
}