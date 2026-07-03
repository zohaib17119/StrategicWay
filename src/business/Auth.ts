import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
// getRequiredPermission.js
import { matchPath } from "react-router-dom";
import { routeConstants } from 'src/constants/routerConst';


export const findRouteInArray = (permissons: { [key: string]: boolean }, requiredPermissons: string[]): boolean => {
    let hasPermisson = requiredPermissons.some(p => permissons[p]);
    return hasPermisson
}

export function getRequiredPermission(pathname, search) {
    let foundPermission = null;

    for (const routeConfig of routeConstants) {
        // 1) Attempt to match the pathname
        const match = matchPath(
            { path: routeConfig.path, end: routeConfig.end ?? false },
            pathname
        );

        if (match) {
            // 2) If there's a matchSearch function, parse the query string
            if (typeof routeConfig.matchSearch === "function") {
                const searchParams = new URLSearchParams(search);
                // If it fails the query check, skip it
                if (!routeConfig.matchSearch(searchParams)) {
                    continue;
                }
            }

            // If we got here, we have a valid match
            foundPermission = routeConfig.permission;
            break; // no need to keep checking
        }
    }

    return foundPermission;
}

export const makePDF = (ref: any, setLoading?: React.Dispatch<React.SetStateAction<boolean>>) => {
    setLoading(true);
    html2canvas(ref.current, {
        allowTaint: true,
        useCORS: true,
        scale: 3, // Increase the scale for better resolution
    }).then((canvas) => {
        let imgData = canvas.toDataURL('image/jpeg', 0.8); // Adjust quality (0.8 means 80% quality)

        let imgWidth = 180;
        let pageHeight = 240;
        let marginFromTop = 20;
        let imgHeight = (canvas.height * imgWidth) / canvas.width;
        let doc = new jsPDF('p', 'mm', 'a4');
        let positionX = (doc.internal.pageSize.width - imgWidth) / 2;
        let positionY = marginFromTop;

        if (imgHeight <= pageHeight - marginFromTop) {
            // If the content fits in one page
            doc.addImage(imgData, 'JPEG', positionX, positionY, imgWidth, imgHeight);
        } else {
            // If the content spans multiple pages
            let remainingHeight = imgHeight;
            let totalPages = Math.ceil((imgHeight + marginFromTop) / pageHeight);

            for (let i = 0; i < totalPages; i++) {
                let heightOnCurrentPage = Math.min(remainingHeight, pageHeight - marginFromTop);
                let canvasPage = document.createElement('canvas');
                let ctx = canvasPage.getContext('2d');
                canvasPage.width = canvas.width;
                canvasPage.height = heightOnCurrentPage / imgWidth * canvas.width;
                ctx.drawImage(canvas, 0, i * (pageHeight - marginFromTop) / imgWidth * canvas.width, canvas.width, canvasPage.height, 0, 0, canvasPage.width, canvasPage.height);
                let pageImgData = canvasPage.toDataURL('image/jpeg', 0.8);

                if (i > 0) doc.addPage();
                doc.addImage(pageImgData, 'JPEG', positionX, marginFromTop, imgWidth, heightOnCurrentPage);

                remainingHeight -= heightOnCurrentPage;
            }
        }

        doc.save('Dashboard.pdf');
        setLoading(false);
    });
}
export const BcsMakePDF = (ref: any, setLoading?: React.Dispatch<React.SetStateAction<boolean>>) => {
    setLoading(true);
    html2canvas(ref.current, {
        allowTaint: true,
        useCORS: true,
        scale: 3, // Increase the scale for better resolution
    }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png', 0.8);
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 180;
        const pageHeight = 297;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        pdf.save('Brand Culture Strategy.pdf');
        setLoading(false);
    });
}

export const BcsMakeWord = (ref: any, setLoading?: React.Dispatch<React.SetStateAction<boolean>>) => {
    setLoading(true);
    html2canvas(ref.current, {
        allowTaint: true,
        useCORS: true,
        scale: 3, // Increase the scale for better resolution
    }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png', 0.8);
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 180;
        const pageHeight = 297;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        pdf.save('Brand Culture Strategy.doc');
        setLoading(false);
    });
}

export const saveAsPNG = (ref: any, setLoading?: React.Dispatch<React.SetStateAction<boolean>>) => {
    setLoading(true);
    html2canvas(ref.current, {
        allowTaint: true,
        useCORS: true,
        scale: 3,
    }).then((canvas) => {
        let imgData = canvas.toDataURL('image/png');

        let link = document.createElement('a');
        link.href = imgData;
        link.download = 'DashBoard.png';
        link.click();
        setLoading(false);
    });
}