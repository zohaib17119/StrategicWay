import SynthesiaService from "src/Services/synthesia.service"
import { uploadToS3 } from "src/utils/s3"

export const convertSynthesiaUrlTOS3 = async (synthesiaSrc: string) => {

    const { data: blob } = await SynthesiaService.getBlobFromUrl(synthesiaSrc)

    const { data: { source } } = await uploadToS3(blob)

    return source

}

//Dragable component array logic
export const handleLearningDraggableArray = (result, arr) => {

    const sourceCategoryId = result.source.droppableId;
    const destinationCategoryId = result.destination.droppableId;
    const sourceIndex = result.source.index;
    const destinationIndex = result.destination.index;

    const updatedCategories = JSON.parse(JSON.stringify(arr));

    const sourceCategoryIndex = updatedCategories.findIndex((category) => category._id === sourceCategoryId);
    const destinationCategoryIndex = updatedCategories.findIndex((category) => category._id === destinationCategoryId);

    const updatedSourceCourses = [...updatedCategories[sourceCategoryIndex].courses];
    const [movedCourse] = updatedSourceCourses.splice(sourceIndex, 1);

    updatedCategories[sourceCategoryIndex].courses = updatedSourceCourses;

    updatedCategories[destinationCategoryIndex].courses.splice(destinationIndex, 0, movedCourse);

    return { updatedCategories, destinationCategoryIndex }

}