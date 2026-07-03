/**
 * Q&A intro lines by presentation type.
 * Used when the avatar stream is ready (STREAM_READY) to speak a type-specific opening.
 * Keys must match backend PresentationNamesEnum values (e.g. "financial-pulse-check").
 */
export const PRESENTATION_INTROS: Record<string, string> = {
  "financial-pulse-check":
    "Thank you for going through your financial pulse. To start the Q and A, I'd like to ask: Was there a particular metric or insight that stood out? Perhaps cash flow, And is there anything on your end I should have on my radar heading into next week?",
  "student-future-readiness-assessment":
    "Thank you for engaging with the student future readiness presentation. To start the Q and A, I'd like to ask: was there a particular topic or insight that stood out to you? Before we discuss the recommendation, I'd also like to understand what outcome the team is hoping for. That tells me whether we're looking for a way to make this work or whether you're genuinely open to hearing no.",
  "financial-performance":
    "Thank you for reviewing your financial performance. To start the Q and A, I'd like to ask: Was there a particular area or insight that stood out? Perhaps revenue, margins, or something you'd like to explore further? I'd be happy to help tailor next steps to your goals.",
  "student-engagement-and-retention":
    "Thank you for engaging with the student engagement and retention presentation. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out? Perhaps something you'd like to improve or explore with AI? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "social-media-strategy":
    "Thank you for going through the social media strategy. To start the Q and A, I'd like to ask: Was there a particular channel, metric, or insight that stood out? Perhaps something you feel AI could help address or enhance? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "feasibility-study":
    "Thank you for engaging with the feasibility study. To start the Q and A, I'd like to ask: Was there a particular finding or insight that stood out to you? Perhaps something you'd like to explore further or validate? I'd love to explore how we can tailor next steps to your goals.",
  "operation-strategy":
    "Thank you for reviewing the operations strategy. To start the Q and A, I'd like to ask: Was there a particular area or insight that stood out? Perhaps process, efficiency, or something you'd like to enhance with AI? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "go-to-market-strategy":
    "Thank you for going through the go to market strategy. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you feel AI could help address or enhance within your organization? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "stretegic-demo-presentation":
    "Thank you for engaging with the demo. To start the Q and A, I'd like to ask: Was there a particular topic or capability that stood out to you? Perhaps something you'd like to explore further or implement? I'd love to explore how we can tailor these solutions to meet your goals.",
  "meeting-prep-brief":
    "Thank you for reviewing the meeting prep brief. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out? Perhaps something you'd like to refine or explore further before the meeting? I'd love to help tailor next steps to your goals.",
  "sales-and-marketing":
    "Thank you for going through the sales and marketing presentation. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you feel AI could help address or enhance? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "scouting-brief":
    "Thank you for engaging with the scouting brief. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you'd like to explore further? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "strategic-business-plan":
    "Thank you for reviewing the strategic business plan. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you feel AI could help address or enhance within your organization? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "market-analysis":
    "Thank you for going through the market analysis. To start the Q and A, I'd like to ask: Was there a particular finding or insight that stood out? Perhaps something you'd like to dig into or act on? I'd love to explore how we can tailor next steps to your goals.",
  "graduation-status":
    "Thank you for engaging with the graduation status presentation. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you'd like to improve or explore further? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "market-entry-analysis":
    "Thank you for reviewing the market entry analysis. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out? Perhaps something you'd like to validate or act on? I'd love to explore how we can tailor next steps to your goals.",
  "business-case":
    "Thank you for going through the business case. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you feel AI could help address or enhance? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "people-organization-strategy":
    "Thank you for engaging with the people and organization strategy. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out? Perhaps something you'd like to enhance or implement? I'd love to explore how we can tailor these solutions further to meet your goals.",
  "ai-brand-audit":
    "Thank you for going through the AI brand audit. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out to you? Perhaps visibility, positioning, or something you'd like to act on? I'd love to explore how we can tailor these solutions further to meet your goals.",
};

/** Default intro when presentation type is unknown or missing */
export const DEFAULT_PRESENTATION_INTRO =
  "Thank you for engaging with the presentation. To start the Q and A, I'd like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you feel AI could help address or enhance within your organization? I'd love to explore how we can tailor these solutions further to meet your goals.";

/**
 * Returns the intro line for the given presentation type.
 */
export function getIntroForPresentationType(presentationType: string | undefined): string {
  if (!presentationType || typeof presentationType !== "string") return DEFAULT_PRESENTATION_INTRO;
  const key = presentationType.trim().toLowerCase();
  return PRESENTATION_INTROS[key] ?? DEFAULT_PRESENTATION_INTRO;
}
