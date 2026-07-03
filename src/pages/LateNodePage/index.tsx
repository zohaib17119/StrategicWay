import React, { useEffect, useRef } from "react";
import { useAuth } from "src/hooks/useAuth";
import { domainConfig } from "src/hooks/useDomainConfig";

const RobiGlowIcon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/Robi+Button.png";

const CONTAINER_ID = "lowCodeDivContainer";

const LateNodePage: React.FC = () => {
  const { lateNodeBusinessToken: lateNodeToken } = useAuth();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const initializedRef = useRef(false); // ⬅️  ensures iframe is created only once

  useEffect(() => {
    if (!lateNodeToken || initializedRef.current) return;
    initializedRef.current = true;

    // @ts-ignore  – global SDK
    const sdk = new LatenodeEmbeddedSDK();
    sdk
      .configure({
        token: lateNodeToken,
        container: CONTAINER_ID, // could also pass containerRef.current
        /* -------------- UI CONFIG UNCHANGED -------------- */
        ui: {
          scenarios: {
            hideEmptyScenariosGreetings: true,
            hideExploreAppsButton: true,
            logo: {
              src: domainConfig.logos.favicon,
              style: { width: 150, height: 150, margin: "" },
            },
          },
          scenario: {
            showGrid: true,
            nodeTypeList: {
              requestNewAppURL: domainConfig.urls.helpAndSupport || domainConfig.urls.mainWebsite,
            },
          },
        main: {
          hideSideMenu: true,
          documentationURL: `${window.location.origin}/ai-agents/docs`,
          documentationUrl: `${window.location.origin}/ai-agents/docs`,
        },
          theme: {
            primaryColor: "#2394ae",
            button: {
              default: {
                default: {
                  backgroundColor: "white",
                  textColor: "#2394ae",
                  borderColor: "#2394ae",
                },
                active: {
                  backgroundColor: "white",
                  textColor: "#1c768b",
                  borderColor: "#1c768b",
                },
                hover: {
                  backgroundColor: "white",
                  textColor: "#4fa9be",
                  borderColor: "#4fa9be",
                },
                disabled: {
                  backgroundColor: "white",
                  textColor: "#7bbfce",
                  borderColor: "#7bbfce",
                },
                borderWidth: "2px",
                borderRadius: "20px",
              },
              primary: {
                default: {
                  backgroundColor: "#2394ae",
                  textColor: "white",
                  borderColor: "#2394ae",
                },
                active: {
                  backgroundColor: "#1c768b",
                  textColor: "white",
                  borderColor: "#1c768b",
                },
                hover: {
                  backgroundColor: "#4fa9be",
                  textColor: "white",
                  borderColor: "#4fa9be",
                },
                disabled: {
                  backgroundColor: "#7bbfce",
                  textColor: "white",
                  borderColor: "#7bbfce",
                },
                borderWidth: "2px",
                borderRadius: "20px",
              },
              action: {
                default: {
                  backgroundColor: "#233849",
                  textColor: "white",
                  borderColor: "#233849",
                },
                active: {
                  backgroundColor: "#1c2d3a",
                  textColor: "white",
                  borderColor: "#1c2d3a",
                },
                hover: {
                  backgroundColor: "#4f606d",
                  textColor: "white",
                  borderColor: "#4f606d",
                },
                disabled: {
                  backgroundColor: "#7b8892",
                  textColor: "white",
                  borderColor: "#7b8892",
                },
                borderWidth: "2px",
                borderRadius: "20px",
              },
              success: {
                default: {
                  backgroundColor: "#233849",
                  textColor: "white",
                  borderColor: "#233849",
                },
                active: {
                  backgroundColor: "#1c2d3a",
                  textColor: "white",
                  borderColor: "#1c2d3a",
                },
                hover: {
                  backgroundColor: "#4f606d",
                  textColor: "white",
                  borderColor: "#4f606d",
                },
                disabled: {
                  backgroundColor: "#7b8892",
                  textColor: "white",
                  borderColor: "#7b8892",
                },
                borderWidth: "2px",
                borderRadius: "20px",
              },
              danger: {
                default: {
                  backgroundColor: "#bf161f",
                  textColor: "white",
                  borderColor: "#bf161f",
                },
                active: {
                  backgroundColor: "#991219",
                  textColor: "white",
                  borderColor: "#991219",
                },
                hover: {
                  backgroundColor: "#cc454c",
                  textColor: "white",
                  borderColor: "#cc454c",
                },
                disabled: {
                  backgroundColor: "#d97379",
                  textColor: "white",
                  borderColor: "#d97379",
                },
                borderWidth: "2px",
                borderRadius: "20px",
              },
              subtle: {
                default: {
                  backgroundColor: "white",
                  textColor: "#2394ae",
                  borderColor: "#2394ae",
                },
                active: {
                  backgroundColor: "white",
                  textColor: "#1c768b",
                  borderColor: "#1c768b",
                },
                hover: {
                  backgroundColor: "white",
                  textColor: "#4fa9be",
                  borderColor: "#4fa9be",
                },
                disabled: {
                  backgroundColor: "white",
                  textColor: "#7bbfce",
                  borderColor: "#7bbfce",
                },
                borderWidth: "2px",
                borderRadius: "20px",
              },
            },
            input: {
              borderRadius: "20px",
            },
            scenario: {
              backgroundColor: "#f1f1f1",
            },
          },
        },
        navigation: {
          handler: ({ route }: { route: string }) =>
            console.log("user navigated to", route),
        },
      })
      .then(() => {
        /* ----- add header *inside* iframe (one-time) ----- */
        setTimeout(() => {
          const iframe = containerRef.current?.querySelector("iframe") ?? null;
          if (!iframe) return;

          try {
            const doc =
              iframe.contentDocument || iframe.contentWindow?.document;
            if (doc && !doc.getElementById("robi-agents-header")) {
              doc.body.insertAdjacentHTML(
                "afterbegin",
                `
                <div id="robi-agents-header"
                     style="display:flex;align-items:center;gap:12px;
                            padding:20px;border-bottom:1px solid #e5e7eb;
                            margin-bottom:20px;background:white;">
                  <div style="width:40px;height:40px;border-radius:8px;
                              background:linear-gradient(135deg,#0ea5e9,#06b6d4);
                              display:flex;align-items:center;justify-content:center;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                         xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L2 7L12 12L22 7L12 2Z"
                            stroke="white" stroke-width="2"
                            stroke-linejoin="round"/>
                      <path d="M2 17L12 22L22 17"
                            stroke="white" stroke-width="2"
                            stroke-linejoin="round"/>
                      <path d="M2 12L12 17L22 12"
                            stroke="white" stroke-width="2"
                            stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <h1 style="font-size:24px;font-weight:600;color:#1f2937;
                             margin:0;font-family:-apple-system,BlinkMacSystemFont,
                             'Segoe UI',Roboto,sans-serif;">
                    Robi Agents
                  </h1>
                </div>`
              );
            }
          } catch {
            console.log("iframe CORS: header injection skipped");
          }
        }, 1000);
      });
  }, [lateNodeToken]);

  return (
    <div
      style={{
        width: "100%",
        height: "80vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header outside the iframe */}
      <div
        className="robi-header-outside"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "16px 8px",
          background: "white",
          zIndex: 10,
          flexShrink: 0,
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            background: "#2394AE",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <img
            src={RobiGlowIcon}
            alt="Robi Icon"
            style={{ width: "32px", height: "32px", objectFit: "contain" }}
          />
        </div>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 600,
            color: "black",
            margin: 0,
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            lineHeight: 1.2,
            wordBreak: "break-word",
          }}
        >
          Robi Agents
        </h1>
      </div>

      {/* Latenode SDK injects its iframe here – never unmounted */}
      <div
        id={CONTAINER_ID}
        ref={containerRef}
        style={{ width: "100%", flex: 1, minHeight: 0 }}
      />

      {/* Responsive tweaks */}
      <style>
        {`
          @media (max-width: 600px) {
            #${CONTAINER_ID} { height: calc(100% - 56px) !important; }
            #robi-agents-header, .robi-header-outside {
              flex-direction: column !important;
              align-items: flex-start !important;
              gap: 8px !important;
              padding: 12px 4px !important;
            }
            .robi-header-outside h1 { font-size: 1.25rem !important; }
          }
        `}
      </style>
    </div>
  );
};

export default LateNodePage;
