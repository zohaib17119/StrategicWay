import { uploadToS3 } from "src/utils/s3";

export const modifyCategoriesDataForMap = (cats: any) => {

    try {
        let finalData = cats.map((cat) => {
            return {
                ...cat,
                subCategories: cat.subCategories.map((subCat) => {
                    return {
                        ...subCat,
                        questions: { ...subCat.questions, subcategory: subCat }
                    };
                })
            };
        });

        return finalData

    } catch (error) {
        console.log(error, "ERROR")
    }

}

export const modifyCategoriesDataForMentorShipMap = (cats: any) => {

    let mentorShipTypes = ["WORK_SKILLS", "LIFE_EXPERIENCES", "CULTURE_GROUPS"]

    try {
        let finalData = cats.map((cat) => {
            return {
                ...cat,
                subCategories: cat.subCategories
                    .filter((subCat) => mentorShipTypes.includes(subCat.questions.type)) // Filter subcategories
                    .map((subCat) => {
                        return {
                            ...subCat,
                            questions: { ...subCat.questions, subcategory: subCat, variant: "mentorship_page" },
                        };
                    }),
            };
        });

        return finalData

    } catch (error) {
        console.log(error, "ERROR")
    }

}

export const uploadBrandLogoIfBlob = async (array) => {

    try {

        const cultureStrat = [...array]
        let brandLogoIndex = cultureStrat.findIndex((strategy) => strategy.type === "BRAND_LOGO")

        if (brandLogoIndex !== -1) {
            let brandLogo = cultureStrat[brandLogoIndex]

            if (brandLogo?.answer) {
                if (typeof brandLogo.answer === "object") {
                    const { data: { source } } = await uploadToS3(brandLogo.answer)
                    //delete old picture from azure logic can be also applied here
                    brandLogo = { ...brandLogo, answer: source }
                    cultureStrat[brandLogoIndex] = brandLogo // Update the element in the array
                }
            }
        }

        return cultureStrat

    } catch (error) {
        console.log(error, "ERROR")
    }

}

export const modifyRobiData = (data: any[]) => {
    let result = data.map((item) => {
        return {
            question: item.id,
            answer: item.answer,
            facing: item.facing,
            type: item.type
        }
    }).filter(elem => elem.answer !== "" && elem.question !== "63778cf2a4f8ca22857f1ccc" && elem.question !== "6709d199b8af4a081b42e8f0" && elem.question !== "66c3b9ef39aa502dd4b70a6b" && elem.question !== "66c3b9ef39aa502dd4b70a6e" && elem.question !== "66c3b9ef39aa502dd4b70a6f")

    return result;
}