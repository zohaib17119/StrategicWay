import { useLocation } from "react-router-dom";
import RobiAiTextEditor from "src/components/common/RobiAITextEditor";
import Styles from "../styles.module.scss";
import Heading from "src/components/common/Heading";

const RobiDataMatchingEditorPage = () => {
  const location = useLocation();
  const {
    data,
    headers,
    alertMessage,
    alertPercentage,
    fromFacilityLog,
    fromVendorLog,
  } = location.state || {};

  const columnOrder = [
  "patient_id",
  "study_date",
  "patient_name",
  "facility_name",
  "exam_class",
  "exam_desc", // <-- add this
  "price"      // <-- keep this
];
  // Define the columns to show in facility log
  const facilityLogColumns = [
    "patient_id",
    "study_date", 
    "patient_name",
    "patient_dob",
    "exam_class",
    "exam_desc",
    "facility_name",
  ];

  // Create a mapping of column keys to display headers
  const getColumnDisplayName = (columnKey) => {
    const mapping = {
      'patient_id': 'Patient Id',
      'study_date': 'Study Date', 
      'patient_name': 'Patient Name',
      'patient_dob': 'Date of Birth',
      'exam_desc': 'Exam Code',
      'facility_name': 'Facility'
    };
    return mapping[columnKey] || columnKey;
  };

  // Generate headers that match the facility log columns
  const facilityLogHeaders = facilityLogColumns.map(col => getColumnDisplayName(col));

  const facilityLogHtml = fromFacilityLog
    ? `
    <h1>Facility Log</h1>
    <table style="border-collapse: collapse; width: 99.9973%; border-width: 1px; border-color: #ffffff;" border="1">
        <colgroup>
            <col style="width: 33.3049%;">
            <col style="width: 33.3049%;">
            <col style="width: 33.3049%;">
        </colgroup>
        <tbody>
            <tr>
                <td style="border-color: #ffffff;">&nbsp;</td>
                <td style="border-color: #ffffff;">
                    <span style="font-size: 14pt;">Global Diagnostic Services, Inc.</span><br>
                    <span style="font-size: 14pt;">P.O. Box 83526</span><br>
                    <span style="font-size: 14pt;">Conyers, GA 30013</span><br>
                    <span style="font-size: 14pt;"><a href="https://www.globaldiagnostic.net">www.globaldiagnostic.net</a></span><br>
                    <span style="font-size: 14pt;">Tel: 770-602-0502, Ext. 105</span><br>
                    <span style="font-size: 14pt;">Fax: 770-200-1571</span>
                </td>
                <td style="border-color: #ffffff;">
                    <span style="font-size: 14pt;">Site :</span><br>
                    <span style="font-size: 14pt;">Date :</span><br>
                    <span style="font-size: 14pt;">Rad Group:</span><br>
                    <span style="font-size: 14pt;">Tech:</span>
                </td>
            </tr>
        </tbody>
    </table>
    <table class="${Styles.dataTableWhole
    }" style="width: 100%; border-collapse: collapse; border: 1px solid #95a5a6;" border="1">
        <thead class="${Styles.dataTableHead}">
            <tr>
                ${facilityLogHeaders
      ?.map(
        (header) =>
          `<th class="py-2 px-4 border-b text-left" style="border-color: #95a5a6;">${header}</th>`
      )
      .join("")}
            </tr>
        </thead>
        <tbody>
           ${data
      ?.map(
        (row, rowIndex) => `
                <tr class="border-b" style="border-color: #95a5a6;">
                    ${facilityLogColumns
            .filter(key => row.hasOwnProperty(key))
            .map(
              (key) => `
                        <td class="py-2 px-4 text-gray-700" style="border-color: #95a5a6;">
                            ${typeof row[key] === "string" && row[key].length > 30
                  ? `${row[key].substring(0, 30)}...`
                  : row[key] || ''
                }
                        </td>
                    `
            )
            .join("")}
                </tr>
            `
      )
      .join("")}
        </tbody>
    </table>
    `
    : "";

  const vendorLogHtml = fromVendorLog
    ? `

  <h1>Vendor Log</h1>
    <table style="border-collapse: collapse; width: 99.9973%; border-width: 1px; border-color: #ffffff;" border="1">
        <colgroup>
            <col style="width: 33.3049%;">
            <col style="width: 33.3049%;">
            <col style="width: 33.3049%;">
        </colgroup>
        <tbody>
            <tr>
                <td style="border-color: #ffffff;">&nbsp;</td>
                <td style="border-color: #ffffff;">
                    <span style="font-size: 14pt;">Global Diagnostic Services, Inc.</span><br>
                    <span style="font-size: 14pt;">P.O. Box 83526</span><br>
                    <span style="font-size: 14pt;">Conyers, GA 30013</span><br>
                    <span style="font-size: 14pt;"><a href="https://www.globaldiagnostic.net">www.globaldiagnostic.net</a></span><br>
                    <span style="font-size: 14pt;">Tel: 770-602-0502, Ext. 105</span><br>
                    <span style="font-size: 14pt;">Fax: 770-200-1571</span>
                </td>
                <td style="border-color: #ffffff;">
                    <span style="font-size: 14pt;">Site :</span><br>
                    <span style="font-size: 14pt;">Date :</span><br>
                    <span style="font-size: 14pt;">Rad Group:</span><br>
                    <span style="font-size: 14pt;">Tech:</span>
                </td>
            </tr>
        </tbody>
    </table>
    <table class="${Styles.dataTableWhole
    }" style="width: 100%; border-collapse: collapse; border: 1px solid #95a5a6;" border="1">
        <thead class="${Styles.dataTableHead}">
            <tr>
                ${headers
      ?.map(
        (header) =>
          `<th class="py-2 px-4 border-b text-left" style="border-color: #95a5a6;">${header}</th>`
      )
      .join("")}
            </tr>
        </thead>
       <tbody>
  ${data
      ?.map(
        (row) => `
        <tr class="border-b" style="border-color: #95a5a6;">
          ${columnOrder
            .map((key) => {
              const cell = row[key];
              return `
                <td class="py-2 px-4 text-gray-700" style="border-color: #95a5a6;">
                  ${typeof cell === "string" && cell.length > 30
                  ? cell.substring(0, 30) + "..."
                  : cell
                }
                </td>
              `;
            })
            .join("")}
        </tr>
      `
      )
      .join("")}
</tbody>
    </table>
    `
    : "";

  const nonFacilityLogHtml =
    !fromFacilityLog && !fromVendorLog
      ? `
    <h2>Data</h2>
    <table class="${Styles.dataTableWhole
      }" style="width: 100%; border-collapse: collapse; border: 1px solid #95a5a6;" border="1">
        <thead class="${Styles.dataTableHead}">
            <tr>
                ${headers
        ?.map(
          (header) =>
            `<th class="py-2 px-4 border-b text-left" style="border-color: #95a5a6;">${header}</th>`
        )
        .join("")}
            </tr>
        </thead>
       <tbody>
    ${data
        ?.map(
          (row, rowIndex) => `
        <tr class="border-b" style="border-color: #95a5a6;">
            ${Object.entries(row)
              .filter(([key]) => key !== "id") // Exclude the 'id' column
              .map(
                ([key, cell], cellIndex) => `
                    <td class="py-2 px-4 ${cellIndex === headers.length - 2
                    ? "text-red-500 font-semibold"
                    : "text-gray-700"
                  }" style="border-color: #95a5a6;">
                        ${typeof cell === "string" && cell.length > 30
                    ? `${cell.substring(0, 30)}...`
                    : cell
                  }
                    </td>
                `
              )
              .join("")}
        </tr>
    `
        )
        .join("")}
</tbody>
    </table>
    `
      : "";

  const editorContent = fromFacilityLog
    ? facilityLogHtml
    : fromVendorLog
      ? vendorLogHtml
      : nonFacilityLogHtml;

  return (
    <div>
      <Heading label="Robi" variant="heading1" className="my-4" />
      <RobiAiTextEditor placeholder={editorContent} setPlaceholder={() => { }} />
    </div>
  );
};

export default RobiDataMatchingEditorPage;
