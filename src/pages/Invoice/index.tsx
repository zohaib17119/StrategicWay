import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import Heading from 'src/components/common/Heading'
import RobiAiTextEditor from 'src/components/common/RobiAITextEditor'

const Invoice = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve invoice data from state
  const invoiceData = location.state?.invoice;

  // Redirect to selection page if no data is provided
  if (!invoiceData) {
    return (
      <div>
        <p>No invoice data provided. Redirecting...</p>
      </div>
    );
  }
  const tableHtml = `
<p><strong><span style="font-size: 18pt;">Invoice&nbsp;</span></strong></p>
<table style="border-collapse: collapse; width: 99.1456%; height: 172.359px; border: 1px none rgb(255, 255, 255);" border="1">
  <tbody>
    <tr>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;"><strong>${invoiceData.company}</strong></span></td>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;"><strong>Invoice</strong></span></td>
    </tr>
    <tr>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;">${invoiceData.address}</span></td>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;">Date: ${invoiceData.date}</span></td>
    </tr>
    <tr>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;">${invoiceData.city}</span></td>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;">Invoice #: ${invoiceData.invoiceId}</span></td>
    </tr>
    <tr>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;">Phone: ${invoiceData.phone}</span></td>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;">Customer ID: ${invoiceData.customerID}</span></td>
    </tr>
    <tr>
      <td style="border-color: #ffffff; padding: 0px;"><span style="font-size: 14pt;">Fax: ${invoiceData.fax}</span></td>
      <td style="border-color: #ffffff; padding: 0px;">&nbsp;</td>
    </tr>
  </tbody>
</table>
<p><strong><span style="font-size: 18pt;">Bill To</span></strong><br>
<span style="font-size: 14pt;">${invoiceData.billToName}</span><br>
<span style="font-size: 14pt;">${invoiceData.billToCompanyName}</span><br>
<span style="font-size: 14pt;">${invoiceData.billToStreetAddress}</span><br>
<span style="font-size: 14pt;">${invoiceData.billToCityStateZip}</span><br>
<span style="font-size: 14pt;">Phone: ${invoiceData.billToPhone}</span></p>
<table style="border-collapse: collapse; width: 100%; border-width: 1px; border-color: #000000;" border="1">
  <tbody>
    <tr>
      <td style="border-color: #000000;"><span style="font-size: 14pt;">Dates Worked</span></td>
      <td style="border-color: #000000;"><span style="font-size: 14pt;">Shift Worked</span></td>
      <td style="border-color: #000000;"><span style="font-size: 14pt;">Kronos ID</span></td>
      <td style="border-color: #000000;"><span style="font-size: 14pt;">Employee Name</span></td>
      <td style="border-color: #000000;"><span style="font-size: 14pt;">Facility</span></td>
      <td style="border-color: #000000;"><span style="font-size: 14pt;">Rate</span></td>
      <td style="border-color: #000000;"><span style="font-size: 14pt;">Hours</span></td>
      <td style="border-color: #000000;"><span style="font-size: 14pt;">Amount</span></td>
    </tr>
    <tr>
      <td style="border-color: #000000;">${invoiceData.serviceDate}</td>
      <td style="border-color: #000000;">${invoiceData.shiftWorked}</td>
      <td style="border-color: #000000;">${invoiceData.kronosId}</td>
      <td style="border-color: #000000;">${invoiceData.employeeName}</td>
      <td style="border-color: #000000;">${invoiceData.facility}</td>
      <td style="border-color: #000000;">${invoiceData.rate}</td>
      <td style="border-color: #000000;">${invoiceData.hours}</td>
      <td style="border-color: #000000;">${invoiceData.amount}</td>
    </tr>
  </tbody>
</table>
<table style="border-collapse: collapse; width: 100%; border-width: 1px; border-color: #ffffff; margin-left: auto; margin-right: auto;" border="1">
  <tbody>
    <tr>
      <td style="text-align: center; border-color: #ffffff;"><span style="font-size: 18pt;">Week Ending ${invoiceData.weekEnding}</span></td>
    </tr>
  </tbody>
</table>
<table style="border-collapse: collapse; width: 100%; border-width: 1px; border-color: #ffffff;" border="1">
  <tbody>
    <tr>
      <td style="border-color: #ffffff; width: 50%; vertical-align: top;">
        <table style="border-collapse: collapse; width: 100%; border-width: 1px; border-color: #000000;" border="1">
          <tbody>
            <tr>
              <td style="border-color: #000000;"><span style="font-size: 14pt;">Other Comments</span></td>
            </tr>
            <tr>
              <td style="border-color: #000000;"><span style="font-size: 14pt;">${invoiceData.comments}</span></td>
            </tr>
          </tbody>
        </table>
      </td>
      <td style="border-color: #ffffff; width: 50%; vertical-align: top;">
        <table style="border-collapse: collapse; width: 100%; border-width: 1px; border-color: #ffffff;" border="1">
          <tbody>
            <tr>
              <td style="border-color: #ffffff;"><span style="font-size: 18pt;">Subtotal</span></td>
              <td style="border-color: #ffffff;"><span style="font-size: 18pt;">${invoiceData.subtotal}</span></td>
            </tr>
            <tr>
              <td style="border-color: #ffffff;"><span style="font-size: 18pt;">Other</span></td>
              <td style="border-color: #ffffff;"><span style="font-size: 18pt;">${invoiceData.other}</span></td>
            </tr>
            <tr>
              <td style="border-color: #ffffff;"><span style="font-size: 18pt;">Total</span></td>
              <td style="border-color: #ffffff;"><span style="font-size: 18pt;">${invoiceData.subtotal}</span></td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
  </tbody>
</table>
<p style="text-align: center;"><span style="font-size: 18pt;">If you have any questions about this invoice, please contact</span></p>
<p style="text-align: center;"><span style="font-size: 18pt;">${invoiceData.contactName}, ${invoiceData.contactPhone}, ${invoiceData.contactEmail}</span></p>
<p style="text-align: center;"><span style="font-size: 18pt;">Thank You For Your Business!</span></p>`

  return (
    <>
      <Heading label="Invoice" variant="heading1" className="my-4" />
      <RobiAiTextEditor placeholder={tableHtml} setPlaceholder={() => { }} />
    </>
  )
}

export default Invoice