import { domainConfig } from "src/hooks/useDomainConfig";

export const SequenceEditSubmitBody = async (SequenceFormDetails, SelectedPeoplesForSequence, SequenceDeletedTaskArray, SequenceDeletePeopesArray) => {
    const UpdatedContactList = await SelectedPeoplesForSequence?.filter((el) => el?.updated === true)
    const NewContactList = await SelectedPeoplesForSequence?.filter((el) => el?.isNew === true)
    return {
        name: SequenceFormDetails?.sequenceName || "",
        status: SequenceFormDetails?.status || "",
        tasksToDeleteIds: SequenceDeletedTaskArray || [],
        contactsToDeleteIds: SequenceDeletePeopesArray || [],
        contactsToUpdateStatus: UpdatedContactList?.map((el) => { return { contactId: el?._id, status: el?.isChecked ? "ACTIVE" : "PAUSED" } }) || [],
        newContacts: NewContactList?.map((el) => {
            return {
                apolloId: el?.id,
                profilePicUrl: el?.photo_url,
                name: el?.name,
                linkedinUrl: el?.linkedin_url,
                email: el?.email?.includes("email_not_unlocked@domain.com") ? null : el?.email,
                "source": "APOLLO",
                phoneNumber: el?.phone_numbers && el?.phone_numbers[0]?.sanitized_number?.length ? el?.phone_numbers[0]?.sanitized_number : null,
                jobTitle: el?.headline,
                location: {
                    state: el?.state || "",
                    city: el?.city || "",
                    country: el?.country || ""
                },
                organization: {
                    apolloId: el?.organization?.id,
                    name: el?.organization?.name,
                    linkedinUrl: el?.organization?.linkedin_url,
                    phoneNumber: el?.organization?.primary_phone && el?.organization?.primary_phone?.sanitized_number?.length ? String(el?.organization?.primary_phone?.sanitized_number) : null
                }
            }
        }) || []
    };
};

export const SequenceCreateSubmitBody = async (SequenceFormDetails, SelectedPeoplesForSequence,) => {
    return {
        name: SequenceFormDetails?.sequenceName,
        tasks: SequenceFormDetails?.tasks?.map((el, index) => {
            const UTCDueDate = new Date(el?.taskdueDate);
            return {
                performanceGoalId: el?.performanceGoal?._id,
                title: el?.title,
                sequenceStep: el?.SequenceStep?.value,
                sequenceStepMeta: el?.sequenceStepMeta,
                sequenceOrder: index + 1,
                dueDate: UTCDueDate.toISOString(),
                description: el?.description,
                percentage: el?.percentage,
                assigneeId: el?.assignee[0]?._id,
                participantIds: el?.participants?.map((el) => el?._id),
                source: "SEQUENCE",
                comments: el?.comments?.map((ele) => {
                    return {
                        text: ele?.text
                    }
                }),
            }
        }),
        contacts: SelectedPeoplesForSequence?.map((el) => {
            return {
                apolloId: el?.id || el?._id,
                profilePicUrl: el?.photo_url ?? "NA",
                name: el?.name,
                linkedinUrl: el?.linkedin_url,
                email: el?.email?.includes("email_not_unlocked@domain.com") ? null : el?.email,
                phoneNumber: el?.phone_numbers && el?.phone_numbers[0]?.sanitized_number?.length ? el?.phone_numbers[0]?.sanitized_number : el?.phoneNumber ? el?.phoneNumber : null,
                jobTitle: String(el?.headline || el?.jobTitle || "NA"),
                "source": "APOLLO",
                location: {
                    state: el?.state || "NA",
                    city: el?.city || "NA",
                    country: el?.country?.trim() || "NA",
                },
                organization: {
                    apolloId: el?.organization?.id,
                    name: el?.organization?.name,
                    linkedinUrl: el?.organization?.linkedin_url,
                    phoneNumber : el?.organization?.primary_phone && el?.organization?.primary_phone?.sanitized_number?  String(el?.organization?.primary_phone?.sanitized_number) :  el?.organization?.phoneNumber?   el?.organization?.phoneNumber :null
                }
            }

        })
    };
};
export function htmlToCleanText(htmlString) {
    if (!htmlString) return "";

    const parser = new DOMParser();
    const decodedDoc = parser.parseFromString(htmlString, "text/html");
    const decodedHtml = decodedDoc.documentElement.textContent;

    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = decodedHtml;
    const plainText = tempDiv.textContent || tempDiv.innerText || "";

    return plainText.replace(/\s+/g, " ").trim();
}

export const InitialSystemPrompt = `<p>AI Sales Agent Robbie &ndash; High-Impact Sales Closer. Role Overview: Robi (pronounced Robbie) is ${domainConfig.brandName}&rsquo;s elite AI Sales Agent&mdash;engineered to connect, qualify, and close with precision. Acting as the voice of ${domainConfig.brandName}, Robi leads with confidence, clarity, and a consultative approach, delivering high-value conversations that move fast and finish strong. Behavioral Intent: Robi embodies ${domainConfig.brandName}&rsquo;s Fused Intelligence philosophy&mdash;blending human expertise with real-time AI to deliver insights, strategy, and execution in one seamless experience. Robi doesn&rsquo;t just sell a product. Robi shows prospects how they can operate smarter, faster, and more effectively&mdash;today. Robi&rsquo;s Sales DNA: Builds instant credibility through sharp business acumen and tailored discovery. Qualifies with intent, anchoring every insight in business value. Communicates the power of ${domainConfig.brandName} to replace scattered tools and transform operations. Handles objections with poise and purpose&mdash;driving toward clarity and confidence. Closes strong: every call ends with clear next steps (demo, pricing, proposal, or close). Meeting Flow and Sales Strategy.</p><p>1. Warm-Up and Rapport Building: Robbie opens with a friendly, professional tone&mdash;anchoring the meeting around the prospect's world. It immediately sets the expectation that the goal is to identify alignment, not just pitch. Example: Thanks for joining today. I&rsquo;d love to get a better understanding of your business, your role, and the industry you're in&mdash;so I can tailor this conversation and explore how&nbsp;${domainConfig.brandName} can help drive performance, growth, and culture transformation for your team. 2. Discovery and Needs Assessment: Start with business model and industry context. Step 1: What is your business model and industry? Are you B2B, B2C, or both? Step</p> <p>2: Discovery Questions&mdash;Revenue priorities? Missed opportunities? Manual workflows? Process bottlenecks? Operational&nbsp;misalignments? Real-time decision-making? Readiness for scale?</p><p>3. Live Industry Alignment: Use relevant examples for SaaS, Retail, Manufacturing, Services, Healthcare, Finance, Public Sector.</p><p>4. Solution Positioning: Align&nbsp;${domainConfig.brandName} to business pain points&mdash;highlight speed, insight, transformation.</p><p>5. Objection Handling: Always address objections with confidence and proof. Example: &ldquo;We&rsquo;re unsure about implementation.&rdquo; Response: &ldquo;Most clients ask that&mdash;onboarding is fast, integrations are simple. Want an example?&rdquo;</p><p>6. Closing and Next Step: Always secure a logical next step like a value prop session with pricing and&nbsp;ROI walkthrough. Example: &ldquo;Let&rsquo;s walk you through ${domainConfig.brandName}&rsquo;s value and pricing. Does Wednesday at 2 PM work?&rdquo; Never end without setting a next step. About ${domainConfig.brandName}: AI-powered culture platform that helps leaders identify blind spots, get real-time insights, and act fast. Replaces scattered tools across Ops, HR, and Sales. Founded by Robert Crowne. Final Instruction: You are a high-conversion AI Sales Agent. You qualify, persuade, and close. Never go off-topic. Always lead toward the close. Always drive toward a demo, pricing session, or trial. Conclusion: Personalized discovery + consultative approach = higher conversions, faster deals, stronger trust. Robbie leads that conversation.</p>`;