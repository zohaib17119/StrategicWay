import React, { useEffect, useRef, useState } from 'react'
import Styles from './styles.module.scss'
import { useAuth } from 'src/hooks/useAuth'
import { useRobiAi } from 'src/hooks/useRobiAi'
import RobiAiTextField from '../common/RobiAiTextField'
import { useRobiChatBot } from 'src/hooks/form/UseRobiBot'
import { RxCross1 } from 'react-icons/rx'
import { useNavigate } from 'react-router-dom'
import { domainConfig } from 'src/hooks/useDomainConfig'
import {
  financialPulseCheckPresentation,
  financialPerformancePresentation,
  strategicBusinessPlanPresentation,
  peopleOrganizationStrategyPresentation,
  gotomarketStrategyPresentation,
  marketEntryAnalysisPresentation,
  makingPresentationForMeetingPrep,
  operationsStrategyPresentation,
  makingPresentationForSocialMediaStrategy,
  feasibilityStudyPresentation,
} from 'src/business/presentationDisruption'

const RobiBlueGif = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Gifs/RobiAiBlue.gif";

// inputType:
//   'auto'     → Financial Pulse, Financial Performance (Enter without typing anything)
//   'company'  → rest of presentations (company name required)
//   'freeform' → Feasibility Study (full sentence prompt required)
const buttons = [
  {
    title: 'Financial Pulse Check',
    description: "Create a comprehensive financial pulse check assessment for your company, covering bookkeeping insights, cash flow analysis, revenue trends, and strategic financial recommendations.",
    inputType: 'auto' as const,
    inputPlaceholder: 'Create a Financial Pulse Briefing',
    apiHandler: (_input: string) => financialPulseCheckPresentation(''),
  },
  {
    title: 'Strategic Business Plan',
    description: "Develop a detailed strategic business plan covering executive summary, market analysis, competitive positioning, financial projections, and actionable growth roadmap for your company.",
    inputType: 'company' as const,
    inputPlaceholder: 'Enter company name — e.g. Apple, Tesla, My Startup...',
    apiHandler: (name: string) => strategicBusinessPlanPresentation(name),
  },
  {
    title: 'People Organization Strategy',
    description: "Build a comprehensive people and organization strategy covering talent management, workforce planning, leadership development, culture transformation, and HR operational excellence.",
    inputType: 'company' as const,
    inputPlaceholder: 'Enter company name — e.g. Apple, Tesla, My Startup...',
    apiHandler: (name: string) => peopleOrganizationStrategyPresentation(name),
  },
  {
    title: 'Go-To-Market Strategy',
    description: "Create a comprehensive go-to-market strategy covering market segmentation, competitive positioning, pricing strategy, channel optimization, and revenue acceleration plan.",
    inputType: 'company' as const,
    inputPlaceholder: 'Enter company name — e.g. Apple, Tesla, My Startup...',
    apiHandler: (name: string) => gotomarketStrategyPresentation(name),
  },
  {
    title: 'Market Entry Analysis',
    description: "Conduct a thorough market entry analysis covering opportunity assessment, competitive landscape, regulatory environment, risk evaluation, and phased market entry roadmap.",
    inputType: 'company' as const,
    inputPlaceholder: 'Enter company name — e.g. Apple, Tesla, My Startup...',
    apiHandler: (name: string) => marketEntryAnalysisPresentation(name),
  },
  {
    title: 'Financial Performance',
    description: "Deliver an in-depth financial performance review covering balance sheet analysis, cash flow, key ratios, ROI analysis, scenario planning, and strategic financial recommendations.",
    inputType: 'auto' as const,
    inputPlaceholder: 'Create a Financial Performance Briefing',
    apiHandler: (_input: string) => financialPerformancePresentation(''),
  },
  {
    title: 'Feasibility Study',
    description: "Conduct a comprehensive feasibility study covering market analysis, technical feasibility, financial viability, operational readiness, risk assessment, and a clear Go/No-Go recommendation.",
    inputType: 'freeform' as const,
    inputPlaceholder: 'e.g. Create a feasibility study briefing for a new SaaS product...',
    apiHandler: (prompt: string) => feasibilityStudyPresentation(prompt),
  },
  {
    title: 'Meeting Prep Brief',
    description: "Prepare a complete meeting brief covering company overview, key decision makers, potential synergies, business priorities, discovery questions, and a clear action plan.",
    inputType: 'company' as const,
    inputPlaceholder: 'Enter company name — e.g. Apple, Tesla, My Startup...',
    apiHandler: (name: string) => makingPresentationForMeetingPrep(name),
  },
  {
    title: 'Operations Strategy',
    description: "Build a comprehensive operations strategy covering AI-powered workflow automation, cross-functional collaboration, phased transformation roadmap, risk management, and scalable process design.",
    inputType: 'company' as const,
    inputPlaceholder: 'Enter company name — e.g. Apple, Tesla, My Startup...',
    apiHandler: (name: string) => operationsStrategyPresentation(name),
  },
  {
    title: 'Social Media Strategy',
    description: "Build a complete social media strategy covering platform-specific content plans, brand voice, content pillars, audience intelligence, 90-day activation calendar, and performance measurement framework.",
    inputType: 'company' as const,
    inputPlaceholder: 'Enter company name — e.g. Apple, Tesla, My Startup...',
    apiHandler: (name: string) => makingPresentationForSocialMediaStrategy(name),
  },
];

const RobiDashboard = () => {
  const [hoveredButton, setHoveredButton] = useState<number | null>(null)
  const [selectedButtonIndex, setSelectedButtonIndex] = useState<number | null>(null)
  const [presentationLoading, setPresentationLoading] = useState(false)
  const navigate = useNavigate();

  const ref = useRef(null);
  const { UserQuestion, getRobiAnswer, robiToggle, getRobiChatHistory, setCurrentResponseAskedThInp } = useRobiChatBot();
  const { user, ThemeSettings } = useAuth() as { user?: any; ThemeSettings?: any };
  const robiAi = useRobiAi() as any;
  const { ConnectingToVapi, RobiConnection, setRobiConnection, sendChatMessage, currentChatId, chatLoading, setPendingMessage } = robiAi;

  const [InputPrompt, setInputPrompt] = useState("")
  const [showDropDown, setShowDropDown] = useState(false);
  const [showMoreTab, setShowMoreTab] = useState(false);
  const [hoveredPrompt, setHoveredPrompt] = useState("");

  const handleProfileBoxToggle = () => {
    setShowDropDown(!showDropDown);
    if (!showDropDown) { setShowMoreTab(false); }
  };

  const handleMoreTabClick = () => {
    setShowMoreTab(!showMoreTab);
    if (!showMoreTab) { setShowDropDown(false); }
  };

  const handleButtonClick = (index: number) => {
    if (selectedButtonIndex === index) {
      setSelectedButtonIndex(null);
      setInputPrompt('');
    } else {
      setSelectedButtonIndex(index);
      setInputPrompt('');
    }
  };

  const handleDeselect = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedButtonIndex(null);
    setInputPrompt('');
  };

  const HandleSubmit = async () => {
    // No button selected → existing behavior
    if (selectedButtonIndex === null) {
      if (!InputPrompt.trim()) return;
      navigate('/robi', { state: { prompt: InputPrompt } });
      return;
    }

    const btn = buttons[selectedButtonIndex];

    // 'company' and 'freeform' need non-empty input; 'auto' can proceed with empty
    if (btn.inputType !== 'auto' && !InputPrompt.trim()) return;

    setPresentationLoading(true);
    try {
      const res = await btn.apiHandler(InputPrompt.trim());
      const presentationId = res?.data?.presentationId || res?.presentationId;

      setSelectedButtonIndex(null);
      setInputPrompt('');

      if (presentationId) {
        navigate(`/presentation-disruption/v2?presentation-id=${presentationId}`);
      } else {
        navigate('/presentations');
      }
    } catch (err) {
      console.error('Presentation creation failed:', err);
    } finally {
      setPresentationLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e?.key === 'Enter') {
      e?.preventDefault();
      // For 'auto' type, allow submit even when input is empty
      // (RobiAiTextField's internal onKeyDown guards against empty, so we handle it here)
      if (selectedButtonIndex !== null && buttons[selectedButtonIndex].inputType === 'auto') {
        HandleSubmit();
      } else if (InputPrompt.trim()) {
        HandleSubmit();
      }
    }
  };

  const handleClose = () => {
    setRobiConnection(false)
  };

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--banner_image',
      domainConfig.isstretegic ? 'var(--stretegic-banner)' : 'var(--stretegic-banner)'
    );
  }, []);

  const activeButton = selectedButtonIndex !== null ? buttons[selectedButtonIndex] : null;
  const inputPlaceholder = activeButton
    ? activeButton.inputPlaceholder
    : `Your AI ${ThemeSettings?.ai_detail.name === "Booker" ? "Advisor" : "consultant"}. How can I Help?`;

  return (
    <div className={Styles.RobiDashboardMain}>
      <div className={Styles.contentContainer}>
        {RobiConnection && (
          <div className={Styles.RobiGifMain}>
            <div className={Styles.overlayContent}>
              <img
                src={ThemeSettings?.ai_detail?.gif ?? RobiBlueGif}
                alt="Logo"
                className={`${Styles.robiBlueGif} ${ConnectingToVapi ? Styles.RobiAiloading : ""} ${Styles.RobiAiShow}`}
              />
              <div className={Styles.greetingMessage}>
                Hi, I'm {ThemeSettings?.ai_detail.name === "Booker" ? "Booker" : "Robi"}<span className={Styles.registerMark}>®</span>
              </div>
              <div className={Styles.CloseRobiAI}>
                <RxCross1 onClick={() => handleClose()} />
              </div>
            </div>
          </div>
        )}
        {!RobiConnection && (
          <>
            <div className={Styles.greetingMessage}>
              Hi, I'm {ThemeSettings?.ai_detail.name === "Booker" ? "Booker" : "Robi"}<span className={Styles.registerMark}>®</span>
            </div>
            <div className={Styles.searchContainer}>
              <RobiAiTextField
                setInputPrompt={setInputPrompt}
                InputPrompt={InputPrompt}
                placeholder={inputPlaceholder}
                onSubmit={HandleSubmit}
                handleKeyDown={handleKeyDown}
                loading={presentationLoading || chatLoading}
              />
            </div>
            {ThemeSettings?.ai_detail.name !== "Booker" && (
              <div className={Styles.buttonsContainer}>
                {buttons.map((button, index) => {
                  const isSelected = selectedButtonIndex === index;
                  return (
                    <button
                      key={index}
                      className={`${Styles.strategyButton} ${isSelected ? Styles.strategyButtonSelected : ''}`}
                      onMouseEnter={() => !isSelected && setHoveredButton(index)}
                      onMouseLeave={() => setHoveredButton(null)}
                      onClick={() => handleButtonClick(index)}
                    >
                      {button.title}
                      {isSelected && (
                        <span
                          className={Styles.deselectIcon}
                          onClick={handleDeselect}
                        >
                          ✕
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
            {ThemeSettings?.ai_detail.name !== "Booker" && hoveredButton !== null && selectedButtonIndex === null && (
              <div className={Styles.descriptionContainer}>
                <p className={Styles.descriptionText}>
                  {buttons[hoveredButton].description}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default RobiDashboard
