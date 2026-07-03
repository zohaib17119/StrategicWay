import { ISurveyReport } from "src/types/survey"

export const modifiedArr = (surveyreports: ISurveyReport[]): { survey: string, reports: { [key: string]: any }[] } => {
    try {
        const answers = []
        const arr = surveyreports.reduce((acc: any, curr: ISurveyReport) => {
            if (!acc.survey) {
                acc.survey = curr.surveyTemplateId.survey
            }
            if (curr.questions.length) {
                let obj = {}
                curr.questions.forEach((question) => {
                    obj[question.name] = question.answer;
                })
                answers.push(obj)
            }
            acc.reports = answers
            return acc
        }, {}) || []
        return arr
    } catch (error) {
        console.log(error, "error")
    }
}

export const handleSurveyDraggableArray = (result, arr) => {
    const sourceCategoryId = result.source.droppableId;
    const destinationCategoryId = result.destination.droppableId;
    const sourceIndex = result.source.index;
    const destinationIndex = result.destination.index;
    const updatedCategories = JSON.parse(JSON.stringify(arr));
    const sourceCategoryIndex = updatedCategories.findIndex((category) => category._id === sourceCategoryId);
    const destinationCategoryIndex = updatedCategories.findIndex((category) => category._id === destinationCategoryId);
    const updatedSourceCourses = [...updatedCategories[sourceCategoryIndex].surveyTemplates];
    const [movedCourse] = updatedSourceCourses.splice(sourceIndex, 1);
    updatedCategories[sourceCategoryIndex].surveyTemplates = updatedSourceCourses;
    updatedCategories[destinationCategoryIndex].surveyTemplates.splice(destinationIndex, 0, movedCourse);
    return { updatedCategories, destinationCategoryIndex }
}
