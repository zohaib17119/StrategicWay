export const replaceTemplateVars = (html: string, vars: Record<string, string>) => {
  let output = html;
  Object.entries(vars).forEach(([key, value]) => {
    output = output.split(`{{${key}}}`).join(value);
  });
  return output;
};

// Mimic: the whole HTML for each form comes from DB/app configuration.
// In production these strings would be fetched from API/DB and rendered as-is.
export const EMPLOYEE_REVIEW_FORM_HTML = `<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Employee Review Form</title>
        <style>
            body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; color: #191919; }
            .container { padding: 24px 24px 32px; }

            h1 { margin: 0 0 6px; font-size: 20px; font-weight: 700; }
            .subtitle { margin: 0 0 18px; color: #6b6b6b; font-size: 13px; line-height: 1.4; }

            .score-box { margin: 0 0 20px; }
            .score-box h2 { margin: 0 0 10px; font-size: 13px; font-weight: 600; }
            .score-box p { margin: 6px 0; color: #6b6b6b; font-size: 13px; line-height: 1.4; }

            .section { margin-top: 22px; }
            .section h3 { margin: 0 0 12px; font-size: 14px; font-weight: 700; }

            .row { display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center; padding: 12px 0; border-bottom: 1px solid #f0f0f0; }
            .row:last-of-type { border-bottom: 1px solid #f0f0f0; }
            .label { font-size: 13px; color: #6b6b6b; }

            .scores { display: inline-flex; gap: 10px; }

            /* Figma-style number circles (hide default radio) */
            .scores label {
                position: relative;
                width: 30px;
                height: 30px;
                border-radius: 9999px;
                box-shadow: 0 0 5px #00000026;
                background: white;
                color: #6b6b6b;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 13px;
                line-height: 1;
                cursor: pointer;
                user-select: none;
            }
            .scores label input {
                position: absolute;
                inset: 0;
                opacity: 0;
                margin: 0;
            }
            .scores label:has(input:checked) {
                background: #2394ae;
                border-color: #2394ae;
                color: #ffffff;
            }

            .overall-row { border-bottom: 0; padding-bottom: 0; }
            .overall-label { font-weight: 600; color: #191919; }
            .overall-value { font-size: 13px; font-weight: 600; color: #191919; }

            .total-row { margin-top: 22px; padding-top: 18px; border-top: 1px solid #f0f0f0; display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center; }
            .total-label { font-weight: 700; color: #191919; }
            .total-value { font-size: 14px; font-weight: 700; color: #191919; }

            .notes { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #eeeeee; border-radius: 6px; margin-top: 12px; font-size: 13px; color: #191919; resize: vertical; min-height: 46px; }
            .notes::placeholder { color: #9b9b9b; }

            .section-footer { margin-top: 12px; font-size: 13px; color: #6b6b6b; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Form Preview</h1>
            <p class="subtitle">This is the form that will be sent to {{recipientName}}. You will have the chance to fill it out later.</p>

            <div class="score-box">
                <h2>Score the performance in each job factor below on a scale of 5 - 1, as follows:</h2>
                <p><strong>5</strong> = Outstanding, consistently exceeds this job factor expectation and is recognized by peers and/or customers as a leader and positive example for others.</p>
                <p><strong>4</strong> = Above Expectations, consistently meets and occasionally exceeds this job factor expectation.</p>
                <p><strong>3</strong> = Meets Expectations, consistently meets this job factor expectation.</p>
                <p><strong>2</strong> = Below Expectations, occasionally fails to meet this job factor expectation.</p>
                <p><strong>1</strong> = Needs Improvement, consistently fails to meet this job factor expectation and a job performance improvement plan is recommended.</p>
            </div>

            <div class="section">
                <h3>Section 1 - Job Performance (60% of total score)</h3>
                <div class="row">
                    <div class="label">Quality of Work</div>
                    <div class="scores">
                        <label><input type="radio" name="score_0_0" value="5" />5</label>
                        <label><input type="radio" name="score_0_0" value="4" />4</label>
                        <label><input type="radio" name="score_0_0" value="3" />3</label>
                        <label><input type="radio" name="score_0_0" value="2" />2</label>
                        <label><input type="radio" name="score_0_0" value="1" />1</label>
                    </div>
                </div>
                <div class="row">
                    <div class="label">Quantity of Work</div>
                    <div class="scores">
                        <label><input type="radio" name="score_0_1" value="5" />5</label>
                        <label><input type="radio" name="score_0_1" value="4" />4</label>
                        <label><input type="radio" name="score_0_1" value="3" />3</label>
                        <label><input type="radio" name="score_0_1" value="2" />2</label>
                        <label><input type="radio" name="score_0_1" value="1" />1</label>
                    </div>
                </div>
                <div class="row overall-row">
                    <div class="label overall-label">Overall Score</div>
                    <div class="overall-value" data-overall-for="0">0</div>
                </div>
                <textarea class="notes" name="notes_0" rows="2" placeholder="Enter notes here"></textarea>
            </div>

            <div class="section">
                <h3>Section 2 - Personal Performance (20% of total score)</h3>
                <div class="row"><div class="label">Dependability</div><div class="scores">
                    <label><input type="radio" name="score_1_0" value="5" />5</label><label><input type="radio" name="score_1_0" value="4" />4</label><label><input type="radio" name="score_1_0" value="3" />3</label><label><input type="radio" name="score_1_0" value="2" />2</label><label><input type="radio" name="score_1_0" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Attendance and Punctuality</div><div class="scores">
                    <label><input type="radio" name="score_1_1" value="5" />5</label><label><input type="radio" name="score_1_1" value="4" />4</label><label><input type="radio" name="score_1_1" value="3" />3</label><label><input type="radio" name="score_1_1" value="2" />2</label><label><input type="radio" name="score_1_1" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Interpersonal Skills</div><div class="scores">
                    <label><input type="radio" name="score_1_2" value="5" />5</label><label><input type="radio" name="score_1_2" value="4" />4</label><label><input type="radio" name="score_1_2" value="3" />3</label><label><input type="radio" name="score_1_2" value="2" />2</label><label><input type="radio" name="score_1_2" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Flexibility</div><div class="scores">
                    <label><input type="radio" name="score_1_3" value="5" />5</label><label><input type="radio" name="score_1_3" value="4" />4</label><label><input type="radio" name="score_1_3" value="3" />3</label><label><input type="radio" name="score_1_3" value="2" />2</label><label><input type="radio" name="score_1_3" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Communication Skills</div><div class="scores">
                    <label><input type="radio" name="score_1_4" value="5" />5</label><label><input type="radio" name="score_1_4" value="4" />4</label><label><input type="radio" name="score_1_4" value="3" />3</label><label><input type="radio" name="score_1_4" value="2" />2</label><label><input type="radio" name="score_1_4" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Teamwork</div><div class="scores">
                    <label><input type="radio" name="score_1_5" value="5" />5</label><label><input type="radio" name="score_1_5" value="4" />4</label><label><input type="radio" name="score_1_5" value="3" />3</label><label><input type="radio" name="score_1_5" value="2" />2</label><label><input type="radio" name="score_1_5" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Customer Service</div><div class="scores">
                    <label><input type="radio" name="score_1_6" value="5" />5</label><label><input type="radio" name="score_1_6" value="4" />4</label><label><input type="radio" name="score_1_6" value="3" />3</label><label><input type="radio" name="score_1_6" value="2" />2</label><label><input type="radio" name="score_1_6" value="1" />1</label>
                </div></div>
                <div class="row overall-row">
                    <div class="label overall-label">Overall Score</div>
                    <div class="overall-value" data-overall-for="1">0</div>
                </div>
                <textarea class="notes" name="notes_1" rows="2" placeholder="Enter notes here"></textarea>
            </div>

            <div class="section">
                <h3>Section 3 - Personal Improvement (20% of total score)</h3>
                <div class="row"><div class="label">Change environmental support</div><div class="scores">
                    <label><input type="radio" name="score_2_0" value="5" />5</label><label><input type="radio" name="score_2_0" value="4" />4</label><label><input type="radio" name="score_2_0" value="3" />3</label><label><input type="radio" name="score_2_0" value="2" />2</label><label><input type="radio" name="score_2_0" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Quality improvement support</div><div class="scores">
                    <label><input type="radio" name="score_2_1" value="5" />5</label><label><input type="radio" name="score_2_1" value="4" />4</label><label><input type="radio" name="score_2_1" value="3" />3</label><label><input type="radio" name="score_2_1" value="2" />2</label><label><input type="radio" name="score_2_1" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Professional Growth</div><div class="scores">
                    <label><input type="radio" name="score_2_2" value="5" />5</label><label><input type="radio" name="score_2_2" value="4" />4</label><label><input type="radio" name="score_2_2" value="3" />3</label><label><input type="radio" name="score_2_2" value="2" />2</label><label><input type="radio" name="score_2_2" value="1" />1</label>
                </div></div>
                <div class="row"><div class="label">Developmental goal accomplishment</div><div class="scores">
                    <label><input type="radio" name="score_2_3" value="5" />5</label><label><input type="radio" name="score_2_3" value="4" />4</label><label><input type="radio" name="score_2_3" value="3" />3</label><label><input type="radio" name="score_2_3" value="2" />2</label><label><input type="radio" name="score_2_3" value="1" />1</label>
                </div></div>
                <div class="row overall-row">
                    <div class="label overall-label">Overall Score</div>
                    <div class="overall-value" data-overall-for="2">0</div>
                </div>
                <textarea class="notes" name="notes_2" rows="2" placeholder="Enter notes here"></textarea>
            </div>

            <div class="total-row">
                <div class="label total-label">Total Score</div>
                <div class="total-value" data-total-score>0</div>
            </div>
        </div>

        <script>
            (function () {
                function computeScores() {
                    var checked = document.querySelectorAll('input[type="radio"][name^="score_"]:checked');
                    var sectionTotals = {};
                    var total = 0;

                    checked.forEach(function (input) {
                        var name = input.getAttribute('name') || '';
                        var parts = name.split('_');
                        // score_{section}_{item}
                        var sectionIdx = parts.length >= 3 ? parts[1] : '';
                        var val = parseInt(input.value, 10);
                        if (!isNaN(val)) {
                            total += val;
                            if (sectionIdx !== '') {
                                sectionTotals[sectionIdx] = (sectionTotals[sectionIdx] || 0) + val;
                            }
                        }
                    });

                    Object.keys(sectionTotals).forEach(function (sectionIdx) {
                        var el = document.querySelector('[data-overall-for="' + sectionIdx + '"]');
                        if (el) el.textContent = String(sectionTotals[sectionIdx]);
                    });

                    // Ensure empty sections show 0
                    document.querySelectorAll('[data-overall-for]').forEach(function (el) {
                        var idx = el.getAttribute('data-overall-for') || '';
                        if (!Object.prototype.hasOwnProperty.call(sectionTotals, idx)) {
                            el.textContent = '0';
                        }
                    });

                    var totalEl = document.querySelector('[data-total-score]');
                    if (totalEl) totalEl.textContent = String(total);
                }

                document.addEventListener('change', function (e) {
                    var target = e.target;
                    if (target && target.matches && target.matches('input[type="radio"][name^="score_"]')) {
                        computeScores();
                    }
                });

                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', computeScores);
                } else {
                    computeScores();
                }
            })();
        </script>
    </body>
</html>`;

export const INTERIM_306090_REVIEW_FORM_HTML = `<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Interim (30/60/90 Day) Evaluation</title>
        <style>
            body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; color: #191919; }
            .container { padding: 24px 24px 32px; }

            h1 { margin: 0 0 6px; font-size: 20px; font-weight: 700; }
            .subtitle { margin: 0 0 18px; color: #6b6b6b; font-size: 13px; line-height: 1.4; }

            .intro { margin: 0 0 16px; color: #6b6b6b; font-size: 13px; line-height: 1.4; }
            .muted { color: #6b6b6b; }

            .section { margin-top: 22px; }
            .section h3 { margin: 0 0 12px; font-size: 14px; font-weight: 700; }
            .section p { margin: 0 0 10px; color: #6b6b6b; font-size: 13px; line-height: 1.4; }

            .row { display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center; padding: 12px 0; border-bottom: 1px solid #f0f0f0; }
            .label { font-size: 13px; color: #6b6b6b; font-weight: 600; }
            .help { margin-top: 4px; font-size: 12px; color: #9b9b9b; font-weight: 400; }

            .scores { display: inline-flex; gap: 10px; }
            .scores label {
                position: relative;
                width: 30px;
                height: 30px;
                border-radius: 9999px;
                box-shadow: 0 0 5px #00000026;
                background: white;
                color: #6b6b6b;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                line-height: 1;
                cursor: pointer;
                user-select: none;
            }
            .scores label input { position: absolute; inset: 0; opacity: 0; margin: 0; }
            .scores label:has(input:checked) { background: #2394ae; border-color: #2394ae; color: #ffffff; }

            .notes { width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #eeeeee; border-radius: 6px; margin-top: 12px; font-size: 13px; color: #191919; resize: vertical; min-height: 90px; }
            .notes::placeholder { color: #9b9b9b; }

            .meta { margin-top: 18px; font-size: 12px; color: #6b6b6b; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Form Preview</h1>
            <p class="subtitle">This is the form that will be sent to {{recipientName}}. You will have the chance to fill it out later.</p>

            <p class="intro">
                Employees are evaluated on each of the factors listed below. Please use the comment fields for comments on the rating selected.
            </p>

            <div class="section">
                <h3>Section 1 - Performance Review</h3>

                <div class="row">
                    <div>
                        <div class="label">Customer Service</div>
                        <div class="help">Provides prompt, high-quality service to members, staff, vendors and internal/external customers.</div>
                    </div>
                    <div class="scores">
                        <label><input type="radio" name="s1_customer" value="O" />O</label>
                        <label><input type="radio" name="s1_customer" value="P" />P</label>
                        <label><input type="radio" name="s1_customer" value="C" />C</label>
                        <label><input type="radio" name="s1_customer" value="D" />D</label>
                        <label><input type="radio" name="s1_customer" value="U" />U</label>
                    </div>
                </div>

                <div class="row">
                    <div>
                        <div class="label">Communication</div>
                        <div class="help">Creates effective working relationships by information sharing.</div>
                    </div>
                    <div class="scores">
                        <label><input type="radio" name="s1_comm" value="O" />O</label>
                        <label><input type="radio" name="s1_comm" value="P" />P</label>
                        <label><input type="radio" name="s1_comm" value="C" />C</label>
                        <label><input type="radio" name="s1_comm" value="D" />D</label>
                        <label><input type="radio" name="s1_comm" value="U" />U</label>
                    </div>
                </div>

                <div class="row">
                    <div>
                        <div class="label">Teamwork</div>
                        <div class="help">Consensus building and using active listening skills.</div>
                    </div>
                    <div class="scores">
                        <label><input type="radio" name="s1_team" value="O" />O</label>
                        <label><input type="radio" name="s1_team" value="P" />P</label>
                        <label><input type="radio" name="s1_team" value="C" />C</label>
                        <label><input type="radio" name="s1_team" value="D" />D</label>
                        <label><input type="radio" name="s1_team" value="U" />U</label>
                    </div>
                </div>

                <div class="row">
                    <div>
                        <div class="label">Achievement</div>
                        <div class="help">Ability and willingness to achieve organizational and individual goals.</div>
                    </div>
                    <div class="scores">
                        <label><input type="radio" name="s1_ach" value="O" />O</label>
                        <label><input type="radio" name="s1_ach" value="P" />P</label>
                        <label><input type="radio" name="s1_ach" value="C" />C</label>
                        <label><input type="radio" name="s1_ach" value="D" />D</label>
                        <label><input type="radio" name="s1_ach" value="U" />U</label>
                    </div>
                </div>

                <div class="row">
                    <div>
                        <div class="label">Flexibility/Innovation</div>
                        <div class="help">Initiates new ideas, exhibits creative thinking and grasps new concepts.</div>
                    </div>
                    <div class="scores">
                        <label><input type="radio" name="s1_flex" value="O" />O</label>
                        <label><input type="radio" name="s1_flex" value="P" />P</label>
                        <label><input type="radio" name="s1_flex" value="C" />C</label>
                        <label><input type="radio" name="s1_flex" value="D" />D</label>
                        <label><input type="radio" name="s1_flex" value="U" />U</label>
                    </div>
                </div>

                <div class="row" style="border-bottom: 0;">
                    <div>
                        <div class="label">Technical Excellence</div>
                        <div class="help">Develops and applies technical and role specific skills and organizational knowledge.</div>
                    </div>
                    <div class="scores">
                        <label><input type="radio" name="s1_tech" value="O" />O</label>
                        <label><input type="radio" name="s1_tech" value="P" />P</label>
                        <label><input type="radio" name="s1_tech" value="C" />C</label>
                        <label><input type="radio" name="s1_tech" value="D" />D</label>
                        <label><input type="radio" name="s1_tech" value="U" />U</label>
                    </div>
                </div>

                <div class="muted" style="font-size: 12px; margin-top: 12px;">Comments</div>
                <textarea class="notes" name="s1_comments" rows="4" placeholder="Enter notes here"></textarea>
            </div>

            <div class="section">
                <h3>Section 2 - Overall Performance Rating</h3>
                <p>Overall performance rating represents a composite of the reviewer’s opinion, judgment and impressions.</p>
                <div class="row" style="border-bottom: 0;">
                    <div class="label">Overall Rating</div>
                    <div class="scores">
                        <label><input type="radio" name="s2_overall" value="O" />O</label>
                        <label><input type="radio" name="s2_overall" value="P" />P</label>
                        <label><input type="radio" name="s2_overall" value="C" />C</label>
                        <label><input type="radio" name="s2_overall" value="D" />D</label>
                        <label><input type="radio" name="s2_overall" value="U" />U</label>
                    </div>
                </div>
            </div>

            <div class="section">
                <h3>Section 3 - Key Development Areas</h3>
                <p>Identify two or three key developmental areas the employee should focus on over the next year.</p>
                <textarea class="notes" name="s3_dev" rows="4" placeholder="Enter notes here"></textarea>
            </div>

            <div class="meta">Review Period: {{reviewPeriodStart}} to {{reviewPeriodEnd}} &nbsp; | &nbsp; Due: {{dueDate}}</div>
        </div>
    </body>
</html>`;

export const ANNUAL_REVIEW_FORM_HTML = `<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Annual Performance Review</title>
        <style>
            body { margin: 0; font-family: Arial, sans-serif; color: #191919; }
            .container { padding: 20px; }
            h1 { margin: 0 0 6px; font-size: 20px; }
            .subtitle { margin: 0 0 16px; color: #666; font-size: 14px; }
            .intro { margin: 0; color: #666; font-size: 14px; line-height: 1.5; }
            .empty { margin-top: 16px; padding: 14px; border: 1px dashed #ddd; border-radius: 8px; color: #666; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Annual Performance Review</h1>
            <p class="subtitle">Full Year Evaluation</p>
            <p class="intro">This is the form that will be sent to {{recipientName}}.</p>
            <div class="empty">No sections configured for this form yet.</div>
        </div>
    </body>
</html>`;

export const QUARTERLY_REVIEW_FORM_HTML = `<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Quarterly Review Form</title>
        <style>
            body { margin: 0; font-family: Arial, sans-serif; color: #191919; }
            .container { padding: 20px; }
            h1 { margin: 0 0 6px; font-size: 20px; }
            .subtitle { margin: 0 0 16px; color: #666; font-size: 14px; }
            .intro { margin: 0; color: #666; font-size: 14px; line-height: 1.5; }
            .empty { margin-top: 16px; padding: 14px; border: 1px dashed #ddd; border-radius: 8px; color: #666; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Quarterly Review Form</h1>
            <p class="subtitle">Q1/Q2/Q3/Q4 Evaluation</p>
            <p class="intro">This is the form that will be sent to {{recipientName}}.</p>
            <div class="empty">No sections configured for this form yet.</div>
        </div>
    </body>
</html>`;
