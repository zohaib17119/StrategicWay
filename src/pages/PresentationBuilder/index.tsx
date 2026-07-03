import { useState } from "react"
import Styles from "./styles.module.scss"
import { usePresentationDisruption } from "src/hooks/form/usePresentationDisruption"

interface Variable {
  name: string
  value: string
  asPrompt: boolean
}

interface Slide {
  title: string
  variables: Record<string, string | any>
  variablesList: Variable[]
  prompt: string
  templateId: string
}

export default function PresentationForm() {
  const { getTemplateVariables ,store: { allPresentations, status } } = usePresentationDisruption(null);
  const [presentationPrompt, setPresentationPrompt] = useState("")
  const [context, setContext] = useState("")
  const [slides, setSlides] = useState<Slide[]>([
    {
      title: "",
      templateId: "",
      variables: {},
      variablesList: [],
      prompt: "",
    },
  ])
  const [variableInput, setVariableInput] = useState("")
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [result, setResult] = useState<any>(null)

  const addSlide = () => {
    setSlides([
      ...slides,
      {
        title: "",
        variables: {},
        variablesList: [],
        prompt: "",
        templateId: ""
      },
    ])
    setCurrentSlideIndex(slides.length)
  }

  const updateSlide = (index: number, field: string, value: string) => {
    const updatedSlides = [...slides]
    updatedSlides[index] = { ...updatedSlides[index], [field]: value }
    if(updatedSlides[index].variablesList && field == "title") {
      updatedSlides[index].variablesList = updatedSlides[index].variablesList?.map(val => {
        if(val.name == "Title") {
          return {
            ...val,
            value: value
          }
        }else {
          return val
        }
      })
    }
    setSlides(updatedSlides)
  }

  const fetchVariables = async (index: number) => {
    if(!slides[index].templateId) {
      alert("Template Id is required")
      return
    }
    let res = await getTemplateVariables(slides[index].templateId)
    const mockVariables = res?.data?.data?.length > 0 ? res?.data?.data?.map(val => {
      return { name: val?.id, value: val?.id == "Title" ? slides[index].title : "", asPrompt: false };
    }) : []

    const updatedSlides = [...slides]
    updatedSlides[index].variablesList = mockVariables
    setSlides(updatedSlides)
  }

  const updateVariable = (slideIndex: number, varIndex: number, field: string, value: any) => {
    const updatedSlides = [...slides]
    updatedSlides[slideIndex].variablesList[varIndex] = {
      ...updatedSlides[slideIndex].variablesList[varIndex],
      [field]: value,
    }
    setSlides(updatedSlides)
  }

  const generateResult = () => {
    const slideDataArray = slides.map((slide) => {
      const variables: Record<string, string | any> = {}

      slide.variablesList.forEach((variable) => {
        if (variable.asPrompt) {
          variables[variable.name] = `\${${variable.value}}`
        } else {
          variables[variable.name] = variable.value
        }
      })

      return {
        slideInfo: `### Slide Information\nSlide Title: ${slide.title}`,
        variables: variables,
      }
    })

    const resultObject = {
      presentationPrompt,
      context,
      slideDataArray,
      templateIds: slides?.map(val => val.templateId)
    }

    setResult(resultObject)
  }

  const addCustomVariable = (slideIndex: number) => {
    if (!variableInput.trim()) return

    const updatedSlides = [...slides]
    updatedSlides[slideIndex].variablesList.push({
      name: variableInput,
      value: "",
      asPrompt: false,
    })

    setSlides(updatedSlides)
    setVariableInput("")
  }

  return (
    <div className={Styles.container}>
      <h1 className={Styles.title}>Presentation Builder</h1>

      <div className={Styles.formGrid}>
        <div className={Styles.card}>
          <div className={Styles.cardHeader}>
            <h2 className={Styles.cardTitle}>Presentation Details</h2>
          </div>
          <div className={Styles.cardContent}>
            <div className={Styles.formGroup}>
              <label htmlFor="presentationPrompt">Presentation Prompt</label>
              <textarea
                id="presentationPrompt"
                value={presentationPrompt}
                onChange={(e) => setPresentationPrompt(e.target.value)}
                placeholder="Enter presentation prompt..."
                className={Styles.textarea}
              />
            </div>

            <div className={Styles.formGroup}>
              <label htmlFor="context">Knowledge Base</label>
              <input
                id="context"
                type="text"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Enter context..."
                className={Styles.input}
              />
            </div>
          </div>
        </div>

        <div className={Styles.sectionHeader}>
          <h2 className={Styles.sectionTitle}>Slides</h2>
          <div className={Styles.buttonGroup}>
            <button onClick={addSlide} className={`${Styles.button} ${Styles.buttonOutline}`}>
              Add Slide
            </button>
          </div>
        </div>

        <div className={Styles.tabsContainer}>
          {slides.map((_, index) => (
            <button
              key={index}
              className={`${Styles.tabButton} ${currentSlideIndex === index ? Styles.tabButtonActive : ""}`}
              onClick={() => setCurrentSlideIndex(index)}
            >
              Slide {index + 1}
            </button>
          ))}
        </div>

        {slides.map((slide, slideIndex) => (
          <div key={slideIndex} className={`${slideIndex === currentSlideIndex ? Styles.slideCardVisible : Styles.slideCardHidden}`}>
            <div className={Styles.card}>
              <div className={Styles.cardHeader}>
                <h2 className={Styles.cardTitle}>Slide {slideIndex + 1}</h2>
              </div>
              <div className={Styles.cardContent}>
                <div className={Styles.formGroup}>
                  <label htmlFor={`slide-title-${slideIndex}`}>Slide Title</label>
                  <input
                    id={`slide-title-${slideIndex}`}
                    type="text"
                    value={slide.title}
                    onChange={(e) => updateSlide(slideIndex, "title", e.target.value)}
                    placeholder="Enter slide title..."
                    className={Styles.input}
                  />
                </div>
                <div className={Styles.formGroup}>
                  <label htmlFor={`slide-templateId-${slideIndex}`}>Slide Template Id</label>
                  <input
                    id={`slide-templateId-${slideIndex}`}
                    type="text"
                    value={slide.templateId}
                    onChange={(e) => updateSlide(slideIndex, "templateId", e.target.value)}
                    placeholder="Enter Template Id..."
                    className={Styles.input}
                  />
                </div>

                {/* <div className={Styles.formGroup}>
                  <label htmlFor={`slide-prompt-${slideIndex}`}>Slide Prompt</label>
                  <textarea
                    id={`slide-prompt-${slideIndex}`}
                    value={slide.prompt}
                    onChange={(e) => updateSlide(slideIndex, "prompt", e.target.value)}
                    placeholder="Enter slide prompt..."
                    className={Styles.textarea}
                  />
                </div> */}

                <div className={Styles.actionRow}>
                  <button onClick={() => fetchVariables(slideIndex)} className={`${Styles.button} ${Styles.buttonOutline}`}>
                    Fetch Variables
                  </button>

                  {/* <div className={Styles.variableInputGroup}>
                    <input
                      type="text"
                      value={variableInput}
                      onChange={(e) => setVariableInput(e.target.value)}
                      placeholder="Custom variable name"
                      className={Styles.input}
                    />
                    <button onClick={() => addCustomVariable(slideIndex)} className={`${Styles.button} ${Styles.buttonOutline}`}>
                      Add
                    </button>
                  </div> */}
                </div>

                {slide.variablesList.length > 0 && (
                  <div className={Styles.variablesContainer}>
                    <h3 className={Styles.variablesTitle}>Variables:</h3>
                    <div className={Styles.variablesList}>
                      {slide.variablesList.map((variable, varIndex) => (
                        <div key={varIndex} className={Styles.variableRow}>
                          <div className={Styles.variableName}>{variable.name}:</div>
                          <div className="variable-input">
                            <input
                              type="text"
                              value={variable.value}
                              onChange={(e) => updateVariable(slideIndex, varIndex, "value", e.target.value)}
                              placeholder={`Enter ${variable.name}...`}
                              className={Styles.input}
                              disabled={variable.name == "Title"}
                            />
                          </div>
                          <div className={Styles.variableCheckbox}>
                            <input
                              type="checkbox"
                              id={`as-prompt-${slideIndex}-${varIndex}`}
                              checked={variable.asPrompt}
                              onChange={(e) => updateVariable(slideIndex, varIndex, "asPrompt", e.target.checked)}
                              className={Styles.checkbox}
                              disabled={variable.name == "Title"}
                            />
                            <label htmlFor={`as-prompt-${slideIndex}-${varIndex}`}>As Prompt</label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        <button onClick={generateResult} className={`${Styles.button} ${Styles.buttonPrimary}`}>
          Generate Result
        </button>

        {result && (
          <div className={Styles.card}>
            <div className={Styles.cardHeader}>
              <h2 className={Styles.cardTitle}>Generated Result</h2>
            </div>
            <div className={Styles.cardContent}>
              <pre className={Styles.codeBlock}>
                {`{
  presentationPrompt: ${JSON.stringify(result.presentationPrompt, null, 2)},
  context: ${JSON.stringify(result.context, null, 2)},
  slideDataArray: [
${result.slideDataArray
  .map(
    (slide: any) => `    {
      ${slide.slideInfo.split("\n").join("\n      ")}
      
      Variables:
${Object.entries(slide.variables)
  .map(
    ([key, value]) =>
      `      '${key}': ${typeof value === "string" && value.startsWith("${") ? value?.replace("${", "")?.replace("}", "") : JSON.stringify(value)}`,
  )
  .join(",\n")}
    }`,
  )
  .join(",\n")}
  ],
  templateIds: ${JSON.stringify(result.templateIds, null, 2)}
}`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
