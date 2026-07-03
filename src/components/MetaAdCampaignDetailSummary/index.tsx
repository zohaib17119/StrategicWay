import { useEffect, useState } from "react";
import { Form, Modal } from "react-bootstrap";
import { toast } from "react-toastify";
import Button from "src/components/common/Button";
import {
    META_AUDIENCE_OPTIONS,
    META_OBJECTIVE_OPTIONS,
    formatMetaObjectiveLabels,
    metaAudienceLabel,
    type MetaAdSetting,
    type MetaAudienceType,
    type MetaCampaignObjective,
} from "src/types/metaAdCampaign";
import Styles from "./styles.module.scss";

function formatBudgetDisplay(budgetRaw: string): string {
    const n = parseFloat(budgetRaw);
    if (budgetRaw.trim() === "" || Number.isNaN(n)) return "—";
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(n);
}

export interface MetaAdCampaignDetailSummaryProps {
    campaignName: string;
    metaAdSetting: MetaAdSetting;
    onMetaAdSettingChange: (next: MetaAdSetting) => void;
    /** No section title, border, or column dividers — for inline use on campaign detail */
    embedded?: boolean;
}

export default function MetaAdCampaignDetailSummary({
    campaignName,
    metaAdSetting,
    onMetaAdSettingChange,
    embedded = false,
}: MetaAdCampaignDetailSummaryProps) {
    const [budgetOpen, setBudgetOpen] = useState(false);
    const [objectiveOpen, setObjectiveOpen] = useState(false);
    const [audienceOpen, setAudienceOpen] = useState(false);

    const [draftBudget, setDraftBudget] = useState(metaAdSetting.budget);
    const [draftObjectives, setDraftObjectives] = useState<MetaCampaignObjective[]>(metaAdSetting.campaignObjectives);
    const [draftSpecial, setDraftSpecial] = useState(metaAdSetting.isSpecialCategory);
    const [draftEu, setDraftEu] = useState(metaAdSetting.isEUTarget);
    const [draftAudience, setDraftAudience] = useState<MetaAudienceType | "">(metaAdSetting.audienceType);

    useEffect(() => {
        if (budgetOpen) setDraftBudget(metaAdSetting.budget);
    }, [budgetOpen, metaAdSetting.budget]);

    useEffect(() => {
        if (objectiveOpen) {
            setDraftObjectives([...metaAdSetting.campaignObjectives]);
            setDraftSpecial(metaAdSetting.isSpecialCategory);
        }
    }, [objectiveOpen, metaAdSetting.campaignObjectives, metaAdSetting.isSpecialCategory]);

    useEffect(() => {
        if (audienceOpen) {
            setDraftAudience(metaAdSetting.audienceType);
            setDraftEu(metaAdSetting.isEUTarget);
        }
    }, [audienceOpen, metaAdSetting.audienceType, metaAdSetting.isEUTarget]);

    const toggleObjective = (v: MetaCampaignObjective) => {
        setDraftObjectives((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
    };

    const saveBudget = () => {
        const n = parseFloat(draftBudget);
        if (!draftBudget.trim() || Number.isNaN(n) || n < 0) {
            toast.error("Enter a valid budget.");
            return;
        }
        onMetaAdSettingChange({ ...metaAdSetting, budget: draftBudget });
        setBudgetOpen(false);
    };

    const saveObjective = () => {
        if (draftObjectives.length === 0) {
            toast.error("Select at least one campaign objective.");
            return;
        }
        onMetaAdSettingChange({
            ...metaAdSetting,
            campaignObjectives: draftObjectives,
            isSpecialCategory: draftSpecial,
        });
        setObjectiveOpen(false);
    };

    const saveAudience = () => {
        if (!draftAudience) {
            toast.error("Select an audience option.");
            return;
        }
        onMetaAdSettingChange({
            ...metaAdSetting,
            audienceType: draftAudience,
            isEUTarget: draftEu,
        });
        setAudienceOpen(false);
    };

    const rootClass = [Styles.wrapper, embedded && Styles.wrapperPlain].filter(Boolean).join(" ");

    return (
        <div className={rootClass}>
            {!embedded && <div className={Styles.title}>Meta Campaign Settings</div>}

            <div className={Styles.gridRow}>
                <div className={Styles.cell}>
                    <div className={Styles.label}>Campaign Name</div>
                    <div className={Styles.value}>{campaignName?.trim() || "—"}</div>
                </div>
                <div className={Styles.cell}>
                    <div className={Styles.label}>Budget</div>
                    <div className={Styles.valueRow}>
                        <span className={Styles.value}>{formatBudgetDisplay(metaAdSetting.budget)}</span>
                        <button type="button" className={Styles.changeLink} onClick={() => setBudgetOpen(true)}>
                            Change
                        </button>
                    </div>
                </div>
            </div>

            <div className={Styles.gridRow}>
                <div className={Styles.cell}>
                    <div className={Styles.label}>Campaign Objective</div>
                    <div className={Styles.valueRow}>
                        <span className={Styles.value}>{formatMetaObjectiveLabels(metaAdSetting.campaignObjectives)}</span>
                        <button type="button" className={Styles.changeLink} onClick={() => setObjectiveOpen(true)}>
                            Change
                        </button>
                    </div>
                </div>
                <div className={Styles.cell}>
                    <div className={Styles.label}>Audience</div>
                    <div className={Styles.valueRow}>
                        <span className={Styles.value}>{metaAudienceLabel(metaAdSetting.audienceType)}</span>
                        <button type="button" className={Styles.changeLink} onClick={() => setAudienceOpen(true)}>
                            Change
                        </button>
                    </div>
                </div>
            </div>

            <Modal show={budgetOpen} onHide={() => setBudgetOpen(false)} centered>
                <Modal.Header closeButton className={Styles.modalHeader}>
                    <Modal.Title as="div">Budget</Modal.Title>
                </Modal.Header>
                <Modal.Body className={Styles.modalBody}>
                    <label className="graphik-reg f14 mb-2 d-block" htmlFor="meta-detail-budget-input">
                        Daily or lifetime budget (USD)
                    </label>
                    <div className="position-relative">
                        <span
                            className="position-absolute graphik-reg f14"
                            style={{ left: 12, top: "50%", transform: "translateY(-50%)", zIndex: 1 }}
                        >
                            $
                        </span>
                        <Form.Control
                            id="meta-detail-budget-input"
                            type="text"
                            inputMode="decimal"
                            className="graphik-reg f14"
                            style={{ paddingLeft: 28 }}
                            value={draftBudget}
                            onChange={(e) => setDraftBudget(e.target.value.replace(/[^0-9.]/g, ""))}
                        />
                    </div>
                </Modal.Body>
                <Modal.Footer className={Styles.modalFooter}>
                    <Button label="Cancel" variant="outlined" color="primary" size="medium" onClick={() => setBudgetOpen(false)} />
                    <Button label="Save Changes" variant="filled" color="primary" size="medium" onClick={saveBudget} />
                </Modal.Footer>
            </Modal>

            <Modal show={objectiveOpen} onHide={() => setObjectiveOpen(false)} centered size="lg">
                <Modal.Header closeButton className={Styles.modalHeader}>
                    <Modal.Title as="div">Campaign Objective</Modal.Title>
                </Modal.Header>
                <Modal.Body className={Styles.modalBody}>
                    <div className={Styles.checkList}>
                        {META_OBJECTIVE_OPTIONS.map(({ value: v, label }) => (
                            <Form.Check
                                key={v}
                                type="checkbox"
                                id={`detail-summary-obj-${v}`}
                                className={Styles.checkItem}
                                label={label}
                                checked={draftObjectives.includes(v)}
                                onChange={() => toggleObjective(v)}
                            />
                        ))}
                    </div>
                    <div className={Styles.dividerModal} />
                    <Form.Check
                        type="checkbox"
                        id="detail-summary-special"
                        className={Styles.checkItem}
                        label="Yes, my ad relates to financial products and services, employment, or housing"
                        checked={draftSpecial}
                        onChange={(e) => setDraftSpecial(e.target.checked)}
                    />
                </Modal.Body>
                <Modal.Footer className={Styles.modalFooter}>
                    <Button
                        label="Cancel"
                        variant="outlined"
                        color="primary"
                        size="medium"
                        onClick={() => setObjectiveOpen(false)}
                    />
                    <Button label="Save Changes" variant="filled" color="primary" size="medium" onClick={saveObjective} />
                </Modal.Footer>
            </Modal>

            <Modal show={audienceOpen} onHide={() => setAudienceOpen(false)} centered>
                <Modal.Header closeButton className={Styles.modalHeader}>
                    <Modal.Title as="div">Audience</Modal.Title>
                </Modal.Header>
                <Modal.Body className={Styles.modalBody}>
                    <div className={Styles.checkList}>
                        {META_AUDIENCE_OPTIONS.map(({ value: v, label }) => (
                            <Form.Check
                                key={v}
                                type="radio"
                                name="detail-summary-audience"
                                id={`detail-summary-aud-${v}`}
                                className={Styles.checkItem}
                                label={label}
                                checked={draftAudience === v}
                                onChange={() => setDraftAudience(v)}
                            />
                        ))}
                    </div>
                    <div className={Styles.dividerModal} />
                    <Form.Check
                        type="checkbox"
                        id="detail-summary-eu-aud"
                        className={Styles.checkItem}
                        label="Yes, my ads target audiences in the EU"
                        checked={draftEu}
                        onChange={(e) => setDraftEu(e.target.checked)}
                    />
                </Modal.Body>
                <Modal.Footer className={Styles.modalFooter}>
                    <Button
                        label="Cancel"
                        variant="outlined"
                        color="primary"
                        size="medium"
                        onClick={() => setAudienceOpen(false)}
                    />
                    <Button label="Save Changes" variant="filled" color="primary" size="medium" onClick={saveAudience} />
                </Modal.Footer>
            </Modal>
        </div>
    );
}
