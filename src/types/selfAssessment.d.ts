export interface SelfAssessmentJSON {
  developerName: string;
  date: string;
  ticketNumber: string;
  specificAreasTested: string;
  howQAReproduce: string;

  functionalTesting: {
    coreFunctionalityWorks: boolean;
    acceptanceCriteriaMet: boolean;
    edgeCasesTested: boolean;
    errorHandlingVerified: boolean;
  };

  integrationAndEnvironment: {
    testedInCorrectEnvironment: boolean;
    integrationsVerified: boolean;
    configurationVerified: boolean;
    authenticationFlowTested: boolean;
  };

  // Optional – frontend devs will typically check these, backend may skip
  uiux?: {
    visualReviewCompleted: boolean;
    brandingCorrect: boolean;
    responsiveCrossBrowser: boolean;
    noDebugContentVisible: boolean;
  };

  codeQuality: {
    selfCodeReviewDone: boolean;
    noConsoleErrors: boolean;
    todosRemoved: boolean;
    testsUpdated: boolean;
  };

  documentation: {
    testingNotesProvided: boolean;
    knownIssuesFlagged: boolean;
    configurationChangesDocumented: boolean;
  };
}