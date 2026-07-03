import React from "react";
import { domainConfig } from "src/hooks/useDomainConfig";

const RobiAgentsDocs: React.FC = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #e6f6fb 0%, #ffffff 45%, #f7f7f7 100%)",
        color: "#1f2937",
        padding: "48px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: 980,
          margin: "0 auto",
          background: "white",
          borderRadius: 16,
          boxShadow: "0 20px 40px rgba(15, 23, 42, 0.08)",
          padding: "32px 28px",
          border: "1px solid #e5e7eb",
        }}
      >
        <header style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 32, margin: 0, fontWeight: 700 }}>
            Robi Agents Documentation
          </h1>
          <p style={{ marginTop: 8, color: "#4b5563", lineHeight: 1.6 }}>
            This guide explains how Robi Agents works inside {domainConfig.brandName}, how to
            create and manage agents, and how to run them safely in production.
          </p>
        </header>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>What Robi Agents Is</h2>
          <p style={{ marginTop: 0, color: "#374151", lineHeight: 1.6 }}>
            Robi Agents is the workflow engine used to build agentic automations
            inside {domainConfig.brandName}. Each agent is a visual flow that connects data,
            tools, and decision logic to complete tasks on behalf of your team.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>Accessing Robi Agents</h2>
          <p style={{ marginTop: 0, color: "#374151", lineHeight: 1.6 }}>
            Open the Robi Agents page from the dashboard to access the builder
            and your saved scenarios.
          </p>
          <p style={{ marginTop: 0 }}>
            Path: <strong>/ai-agents</strong>
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>Core Concepts</h2>
          <ul style={{ marginTop: 0, color: "#374151", lineHeight: 1.7 }}>
            <li>
              <strong>Scenario:</strong> The full workflow that defines an
              agent’s behavior.
            </li>
            <li>
              <strong>Node:</strong> A single step in a scenario (action,
              decision, trigger, or integration).
            </li>
            <li>
              <strong>Connection:</strong> The path data takes between nodes.
            </li>
            <li>
              <strong>Environment:</strong> Dev and Prod versions for safe
              testing and deployment.
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>
            Creating a New Agent
          </h2>
          <ol style={{ marginTop: 0, color: "#374151", lineHeight: 1.7 }}>
            <li>Click “Add node” to start a new scenario.</li>
            <li>
              Add a trigger (manual, scheduled, webhook, or event-based).
            </li>
            <li>
              Connect action nodes to perform tasks like fetching data, sending
              messages, or updating records.
            </li>
            <li>
              Add decision nodes to branch logic based on conditions.
            </li>
            <li>Save and test in Dev before promoting to Prod.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>
            Testing and Deployment
          </h2>
          <p style={{ marginTop: 0, color: "#374151", lineHeight: 1.6 }}>
            Use the “Run once” button to validate behavior on sample data.
            When ready, deploy the scenario to make it available to live
            workflows. Always validate Dev output before moving to Prod.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>
            Data, Access, and Security
          </h2>
          <p style={{ marginTop: 0, color: "#374151", lineHeight: 1.6 }}>
            Agents run within your {domainConfig.brandName} tenant context. Access is scoped by
            user permissions and business configuration. Tokens are issued
            through the {domainConfig.brandName} backend to ensure secure access.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>
            Monitoring and Maintenance
          </h2>
          <p style={{ marginTop: 0, color: "#374151", lineHeight: 1.6 }}>
            Review run history and logs to validate outputs. Update nodes when
            integrations change, and keep scenarios versioned to avoid breaking
            production workflows.
          </p>
        </section>

        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>Troubleshooting</h2>
          <p style={{ marginTop: 0, color: "#374151", lineHeight: 1.6 }}>
            If a scenario fails, check the node where it stopped, verify input
            data, and re-run in Dev. For access issues, confirm the user role
            and that the session is active.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>Need Help</h2>
          <p style={{ marginTop: 0, color: "#374151", lineHeight: 1.6 }}>
            Reach out to your {domainConfig.brandName} admin or support team for access updates,
            onboarding, and integrations.
          </p>
        </section>
      </div>
    </div>
  );
};

export default RobiAgentsDocs;
