import { SelfAssessmentJSON } from "../types/selfAssessment";

export const buildDefaultSelfAssessment = ({
  developerName,
  date,
  ticketShortId,
}: {
  developerName: string;
  date: string;
  ticketShortId: string;
}): SelfAssessmentJSON => ({
  developerName,
  date,
  ticketNumber: ticketShortId,
  specificAreasTested: "",
  howQAReproduce: "",
  functionalTesting: {
    coreFunctionalityWorks: false,
    acceptanceCriteriaMet: false,
    edgeCasesTested: false,
    errorHandlingVerified: false,
  },
  integrationAndEnvironment: {
    testedInCorrectEnvironment: false,
    integrationsVerified: false,
    configurationVerified: false,
    authenticationFlowTested: false,
  },
  uiux: {
    visualReviewCompleted: false,
    brandingCorrect: false,
    responsiveCrossBrowser: false,
    noDebugContentVisible: false,
  },
  codeQuality: {
    selfCodeReviewDone: false,
    noConsoleErrors: false,
    todosRemoved: false,
    testsUpdated: false,
  },
  documentation: {
    testingNotesProvided: false,
    knownIssuesFlagged: false,
    configurationChangesDocumented: false,
  },
});