import { AxiosResponse } from "axios";
import requests from "./http.service";
import { ServerlessSharedBookkeeping } from "./httpServerless.service";
const BookkeepingService = {
  getOverview(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/bookkeeping/overview");
  },

  getFinancialDashboard(params?: { period?: string; start?: string; end?: string }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/bookkeeping/financial-dashboard", { params });
  },
  
  listBills(params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
  }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/bookkeeping/ap/bills", { params });
  },

  listInvoices(params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
  }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/bookkeeping/ar/invoices", { params });
  },

  listCustomers(params?: { page?: number; limit?: number; search?: string }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/bookkeeping/ar/customers", { params });
  },

  createInvoice(payload: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/v1/bookkeeping/ar/invoices", payload);
  },

  updateInvoice(invoiceId: string, payload: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.patch(`/v1/bookkeeping/ar/invoices/${invoiceId}`, payload);
  },

  recordInvoicePayment(
    invoiceId: string,
    payload: { amount: number; date?: string; method?: string; reference?: string; notes?: string }
  ): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post(`/v1/bookkeeping/ar/invoices/${invoiceId}/record-payment`, payload);
  },

  markInvoiceAsPaid(
    invoiceId: string,
    payload?: { amount?: number; paymentDate?: string; memo?: string }
  ): Promise<AxiosResponse<any, any>> {
    return this.recordInvoicePayment(invoiceId, {
      amount: Number(payload?.amount ?? 0),
      date: payload?.paymentDate,
      method: "manual",
      notes: payload?.memo,
    });
  },

  async writeOffInvoice(
    invoiceId: string,
    payload?: { amount?: number; reason?: string; memo?: string; writeOffDate?: string }
  ): Promise<AxiosResponse<any, any>> {
    const paymentResponse = await this.recordInvoicePayment(invoiceId, {
      amount: Number(payload?.amount ?? 0),
      date: payload?.writeOffDate,
      method: "write_off",
      notes: payload?.memo || payload?.reason || "Invoice written off",
    });
    await this.updateInvoice(invoiceId, { collectionStatus: "written_off" });
    return paymentResponse;
  },

  listBankTransactions(params?: {
    page?: number;
    limit?: number;
    status?: string;
    bankAccountId?: string;
  }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/bookkeeping/bank/transactions", { params });
  },

  listBankAccounts(params?: { source?: string }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/bookkeeping/bank/accounts", { params });
  },

  payBillWithStripe(
    billId: string,
    payload: { amount?: number; paymentMethodId?: string; memo?: string; scheduledDate?: string; quickbooksAccountId?: string }
  ): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post(`/v1/bookkeeping/ap/bills/${billId}/pay`, payload);
  },

  createStripeBankSession(payload?: { accountHolderName?: string }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/v1/bookkeeping/bank/stripe/session", payload ?? {});
  },

  attachStripeBankAccount(payload: { accountId: string }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/v1/bookkeeping/bank/stripe/attach", payload);
  },

  getReconciliationSummary(params?: { bankAccountId?: string }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/bookkeeping/bank/reconcil/summary", { params });
  },

  matchBankTransaction(payload: { transactionId: string; matchType: "invoice" | "bill"; matchId: string }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/v1/bookkeeping/bank/reconcile/match", payload);
  },

  unmatchBankTransaction(payload: { transactionId: string }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/v1/bookkeeping/bank/reconcile/unmatch", payload);
  },

  createBill(payload: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/v1/bookkeeping/ap/bills", payload);
  },

  createBankTransaction(payload: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/bookkeeping/bank/transactions", payload);
  },

  updateBankTransaction(transactionId: string, payload: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.patch(`/bookkeeping/bank/transactions${transactionId}`, payload);
  },

  exportFinancialPulse(): Promise<AxiosResponse<Blob, any>> {
    return ServerlessSharedBookkeeping.get("/v1/financial-pulse/export", {
      responseType: "blob",
    });
  },
};

export default BookkeepingService;
