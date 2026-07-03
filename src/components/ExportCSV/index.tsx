import Papa from "papaparse";

import Button from "../common/Button";


interface IExportCSV{
    data: any
    label?: string
}

const ExportCSV = ({ data, label }: IExportCSV) => {

    const exportDataToCSV = () => {
        const csv = Papa.unparse(data);
        // Create a Blob containing the CSV data
        const csvBlob = new Blob([csv], { type: "text/csv" });

        // Create a URL for the Blob
        const csvUrl = URL.createObjectURL(csvBlob);

        // Create an invisible link element to trigger the download
        const link = document.createElement("a");
        link.href = csvUrl;
        link.download = "employee_data.csv";

        link.click();

        // Clean up by revoking the URL to release resources
        URL.revokeObjectURL(csvUrl);
    };

    return (
        <Button
            onClick={() => exportDataToCSV()}
            label={label || "Export to CSV"}
            color="secondary"
        />
    );
};

export default ExportCSV;