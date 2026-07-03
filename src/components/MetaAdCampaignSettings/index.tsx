import { Col, Form, Row } from "react-bootstrap";
import type { MetaAdSetting } from "src/types/metaAdCampaign";
import { META_AUDIENCE_OPTIONS, META_OBJECTIVE_OPTIONS } from "src/types/metaAdCampaign";
import Styles from "./styles.module.scss";

export type MetaAdSettingErrors = Partial<Record<keyof MetaAdSetting, string>>;

export interface MetaAdCampaignSettingsProps {
    value: MetaAdSetting;
    onChange: (next: MetaAdSetting) => void;
    errors?: MetaAdSettingErrors;
    /** When true, budget/objective/audience only (use main campaign name field elsewhere). */
    hideCampaignName?: boolean;
    /** Optional class on outer wrapper (e.g. embedded detail page). */
    wrapperClassName?: string;
    /** Prefix for input ids (avoid duplicates across routes). */
    fieldIdPrefix?: string;
}

export default function MetaAdCampaignSettings({
    value,
    onChange,
    errors = {},
    hideCampaignName = false,
    wrapperClassName = "",
    fieldIdPrefix = "",
}: MetaAdCampaignSettingsProps) {
    const patch = (partial: Partial<MetaAdSetting>) => onChange({ ...value, ...partial });
    const hasAnyError = Object.keys(errors).some((k) => errors[k as keyof MetaAdSetting]);
    const id = (base: string) => `${fieldIdPrefix}${base}`;

    return (
        <div className={`mt-3 pt-3 border-top ${wrapperClassName}`.trim()}>
            <div className={Styles.sectionTitle}>Meta Campaign Settings</div>
            {hasAnyError && (
                <div className={Styles.errorSummary} role="alert">
                    Please complete the required Meta campaign fields below (see messages in red).
                </div>
            )}
            <Row className="g-3 mb-3">
                {!hideCampaignName && (
                    <Col md={6}>
                        <label className={Styles.fieldLabel} htmlFor={id("meta-campaign-name")}>
                            Campaign Name
                        </label>
                        <Form.Control
                            id={id("meta-campaign-name")}
                            type="text"
                            placeholder="Campaign Name"
                            value={value.campaignName}
                            onChange={(e) => patch({ campaignName: e.target.value })}
                            className="graphik-reg f14"
                            isInvalid={!!errors.campaignName}
                            aria-invalid={!!errors.campaignName}
                        />
                        {errors.campaignName && (
                            <div className={Styles.errorText} id={id("meta-campaign-name-error")}>
                                {errors.campaignName}
                            </div>
                        )}
                    </Col>
                )}
                <Col md={hideCampaignName ? 12 : 6}>
                    <label className={Styles.fieldLabel} htmlFor={id("meta-campaign-budget")}>
                        Budget
                    </label>
                    <div className={Styles.budgetWrap}>
                        <span className={Styles.budgetPrefix}>$</span>
                        <Form.Control
                            id={id("meta-campaign-budget")}
                            type="text"
                            inputMode="decimal"
                            placeholder="0.00"
                            value={value.budget}
                            onChange={(e) => patch({ budget: e.target.value.replace(/[^0-9.]/g, "") })}
                            className={`graphik-reg f14 ${Styles.budgetInput}`}
                            isInvalid={!!errors.budget}
                            aria-invalid={!!errors.budget}
                        />
                    </div>
                    {errors.budget && (
                        <div className={Styles.errorText} id={id("meta-campaign-budget-error")}>
                            {errors.budget}
                        </div>
                    )}
                </Col>
            </Row>

            <div className={Styles.subsectionTitle}>Campaign Objective</div>
            <div
                className={`d-flex flex-column gap-2 mb-3 ${errors.campaignObjectives ? Styles.sectionHasError : ""}`}
                role={errors.campaignObjectives ? "group" : undefined}
                aria-describedby={errors.campaignObjectives ? id("meta-objective-error") : undefined}
            >
                {META_OBJECTIVE_OPTIONS.map(({ value: v, label }) => (
                    <Form.Check
                        key={v}
                        type="checkbox"
                        id={id(`meta-objective-${v}`)}
                        label={label}
                        checked={value.campaignObjectives.includes(v)}
                        onChange={(e) => {
                            if (e.target.checked) {
                                if (!value.campaignObjectives.includes(v)) {
                                    patch({ campaignObjectives: [...value.campaignObjectives, v] });
                                }
                            } else {
                                patch({ campaignObjectives: value.campaignObjectives.filter((x) => x !== v) });
                            }
                        }}
                        className="graphik-reg f14"
                    />
                ))}
            </div>
            {errors.campaignObjectives && (
                <div className={`${Styles.errorText} mb-3`} id={id("meta-objective-error")}>
                    {errors.campaignObjectives}
                </div>
            )}

            <Form.Check
                type="checkbox"
                id={id("meta-special-category")}
                label="Yes, my ad relates to financial products and services, employment, or housing"
                checked={value.isSpecialCategory}
                onChange={(e) => patch({ isSpecialCategory: e.target.checked })}
                className="graphik-reg f14 mb-3"
            />

            <div className={Styles.subsectionTitle}>Audience</div>
            <div
                className={`d-flex flex-column gap-2 mb-3 ${errors.audienceType ? Styles.sectionHasError : ""}`}
                role={errors.audienceType ? "group" : undefined}
                aria-describedby={errors.audienceType ? id("meta-audience-error") : undefined}
            >
                {META_AUDIENCE_OPTIONS.map(({ value: v, label }) => (
                    <Form.Check
                        key={v}
                        type="radio"
                        id={id(`meta-audience-${v}`)}
                        name={id("meta-audience-type")}
                        label={label}
                        checked={value.audienceType === v}
                        onChange={() => patch({ audienceType: v })}
                        className="graphik-reg f14"
                    />
                ))}
            </div>
            {errors.audienceType && (
                <div className={`${Styles.errorText} mb-3`} id={id("meta-audience-error")}>
                    {errors.audienceType}
                </div>
            )}

            <Form.Check
                type="checkbox"
                id={id("meta-eu-target")}
                label="Yes, my ads target audiences in the EU"
                checked={value.isEUTarget}
                onChange={(e) => patch({ isEUTarget: e.target.checked })}
                className="graphik-reg f14"
            />
        </div>
    );
}
