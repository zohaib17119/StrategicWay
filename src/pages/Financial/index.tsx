
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BookkeepingService from "src/Services/bookkeeping.service";
import styles from "./styles.module.scss";
import CreateInvoiceForm from "./components/CreateInvoiceForm";
import InvoiceDetailView from "./components/InvoiceDetailView";
import SendFinalNotice from "./components/SendFinalNotice";
import CallCustomer from "./components/CallCustomer";
import CallCustomerRobiFinancial from "./components/CallCustomerRobiFinancial";
import FinancialEmailTab from "./components/FinancialEmailTab";
import { useDispatch } from "react-redux";
import { startCall } from "src/store/apps/CallClient";
import { CONTACTS_SOURCE } from "src/constants/crm";
import { useCrm } from "src/hooks/form/useCrm";
import { useAuth } from "src/hooks/useAuth";
import MakePaymentView from "./components/MakePaymentModal";
import ExceptionQueueView from "./components/ExceptionQueueView";
import FindMatchSidebar from "./components/FindMatchSidebar";
import ReviewMatchSidebar from "./components/ReviewMatchSidebar";
import {
  OverviewSkeleton, 
  AccountPayablesSkeleton, 
  AccountReceivablesSkeleton, 
  BankReconciliationSkeleton 
} from "./components/FinancialSkeletons";
import { jsPDF } from "jspdf";
const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/RobiAiColorfullIcon.png";

const moduleTabs = [
  { id: "overview", label: "Overview", permission: "financialOverview" },
  { id: "ap", label: "Account Payables", permission: "accountPayable" },
  { id: "ar", label: "Account Receivables", permission: "accountRecievables" },
  { id: "br", label: "Bank Reconciliation", permission: "bankReconciliation" },
];




const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const formatCurrency = (value: number) => currencyFormatter.format(Number.isFinite(value) ? value : 0);

const formatSignedCurrency = (value: number) => {
  const amount = Number.isFinite(value) ? value : 0;
  const formatted = currencyFormatter.format(Math.abs(amount));
  return amount < 0 ? `-${formatted}` : `+${formatted}`;
};

const parseSignedCurrency = (value: string) => {
  const cleaned = value.replace(/[$,]/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
};

const formatShortDate = (value?: string | Date) => {
  if (!value) return "-";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const daysUntil = (value?: string | Date) => {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const diffMs = date.getTime() - Date.now();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
};

const statusLabelMap: Record<string, string> = {
  open: "Open",
  due_soon: "Due Soon",
  overdue: "Overdue",
  scheduled: "Scheduled",
  paid: "Paid",
  written_off: "Written Off",
  partially_paid: "Partially Paid",
};

const statusToneMap: Record<string, string> = {
  overdue: "danger",
  due_soon: "warning",
  scheduled: "info",
  paid: "success",
  written_off: "neutral",
  partially_paid: "warning",
  open: "neutral",
};

const statusRowToneMap: Record<string, string> = {
  overdue: "toneDanger",
  due_soon: "toneWarning",
  scheduled: "toneInfo",
  paid: "toneNeutral",
  written_off: "toneNeutral",
  partially_paid: "toneWarning",
  open: "toneNeutral",
};

const fallbackReconciliation = {
  discrepancies: 0,
  matched: 0,
  unmatched: 0,
  matchRate: 0,
};

const extractId = (value: any) => String(value?._id ?? value?.id ?? "");
const Financial = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  // @ts-ignore
  const { permission } = useAuth();
  
  // Filter tabs based on permissions
  const visibleTabs = useMemo(() => {
    return moduleTabs.filter(tab => permission[tab.permission]);
  }, [permission]);
  
  // Set default active tab to first visible tab
  const defaultTab = visibleTabs.length > 0 ? visibleTabs[0].id : "overview";
  const requestedTab = searchParams.get("tab");
  const initialTab = requestedTab && visibleTabs.some((tab) => tab.id === requestedTab) ? requestedTab : defaultTab;
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isTabTransitionLoading, setIsTabTransitionLoading] = useState(false);
  const tabTransitionTimeoutRef = useRef<number | null>(null);
  
  const [searchText, setSearchText] = useState("");
  const [overview, setOverview] = useState<any | null>(null);
  const [bills, setBills] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [unmatchedTransactionsData, setUnmatchedTransactionsData] = useState<any[]>([]);
  const [matchedTransactionsData, setMatchedTransactionsData] = useState<any[]>([]);
  const [reconciliation, setReconciliation] = useState<any | null>(null);
  const [arView, setArView] = useState<"list" | "create" | "detail" | "call" | "finalNotice">("list");
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);
  const [selectedInvoiceData, setSelectedInvoiceData] = useState<any | null>(null);
  const [arFilter, setArFilter] = useState<"active" | "current" | "overdue">("active");
  const [overviewView, setOverviewView] = useState<"summary" | "exceptions">("summary");
  const [apFilter, setApFilter] = useState<"all" | "due_soon" | "overdue" | "scheduled">("all");
  // AP Tab states
  const [apView, setApView] = useState<"list" | "payment" | "details">("list");
  const [selectedBillForPayment, setSelectedBillForPayment] = useState<any | null>(null);
  const [selectedBillForDetails, setSelectedBillForDetails] = useState<any | null>(null);
  const [brStartDate, setBrStartDate] = useState("");
  const [brEndDate, setBrEndDate] = useState("");
  const [appliedBrStartDate, setAppliedBrStartDate] = useState("");
  const [appliedBrEndDate, setAppliedBrEndDate] = useState("");
  // Bank Reconciliation sidebars
  const [showFindMatchSidebar, setShowFindMatchSidebar] = useState(false);
  const [showReviewMatchSidebar, setShowReviewMatchSidebar] = useState(false);
  const [selectedTransactionForMatch, setSelectedTransactionForMatch] = useState<any | null>(null);
  const [potentialMatches, setPotentialMatches] = useState<any[]>([]);
  const [isMatchLoading, setIsMatchLoading] = useState(false);
  const [isMatchSubmitting, setIsMatchSubmitting] = useState(false);
  const isMountedRef = useRef(true);
  // Loading states for each tab
  const [isOverviewLoading, setIsOverviewLoading] = useState(true);
  const [isApLoading, setIsApLoading] = useState(true);
  const [isArLoading, setIsArLoading] = useState(true);
  const [isBrLoading, setIsBrLoading] = useState(true);
  const lastHandledApBillIdRef = useRef<string | null>(null);

  const dispatch = useDispatch();
  const {
    getContactById
  } = useCrm(null);

  const updateFinancialQuery = useCallback((updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    setSearchParams(params, { replace: true });
  }, [searchParams, setSearchParams]);

  const changeActiveTab = useCallback((nextTab: string, withTransition = true) => {
    if (nextTab === activeTab) return;

    if (tabTransitionTimeoutRef.current !== null) {
      window.clearTimeout(tabTransitionTimeoutRef.current);
      tabTransitionTimeoutRef.current = null;
    }

    if (withTransition) {
      setIsTabTransitionLoading(true);
      tabTransitionTimeoutRef.current = window.setTimeout(() => {
        setIsTabTransitionLoading(false);
        tabTransitionTimeoutRef.current = null;
      }, 650);
    } else {
      setIsTabTransitionLoading(false);
    }

    setActiveTab(nextTab);
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (tabTransitionTimeoutRef.current !== null) {
        window.clearTimeout(tabTransitionTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const tabFromQuery = searchParams.get("tab");
    if (!tabFromQuery) return;
    if (!visibleTabs.some((tab) => tab.id === tabFromQuery)) return;
    if (tabFromQuery !== activeTab) {
      changeActiveTab(tabFromQuery, true);
    }
  }, [searchParams, visibleTabs, activeTab, changeActiveTab]);

  const loadData = useCallback(async () => {
    setIsOverviewLoading(true);
    setIsApLoading(true);
    setIsArLoading(true);
    setIsBrLoading(true);
    
    const results = await Promise.allSettled([
      BookkeepingService.getOverview(),
      BookkeepingService.listBills({ page: 1, limit: 50, status: "all" }),
      BookkeepingService.listInvoices({ page: 1, limit: 50, status: "all" }),
      BookkeepingService.listBankTransactions({ page: 1, limit: 100, status: "all" }),
      BookkeepingService.getReconciliationSummary(),
    ]);

    if (!isMountedRef.current) return;

    const [overviewRes, billsRes, invoicesRes, allBankRes, reconciliationRes] = results;

    if (overviewRes.status === "fulfilled") {
      setOverview(overviewRes.value?.data?.data ?? null);
    }
    setIsOverviewLoading(false);
    
    if (billsRes.status === "fulfilled") {
      setBills(billsRes.value?.data?.data?.items ?? []);
    }
    setIsApLoading(false);
    
    if (invoicesRes.status === "fulfilled") {
      setInvoices(invoicesRes.value?.data?.data?.items ?? []);
    }
    setIsArLoading(false);
    
    // Process bank transactions from allBankRes
    if (allBankRes.status === "fulfilled") {
      const bankData = allBankRes.value?.data?.data;
      const allTransactions = Array.isArray(bankData) ? bankData : bankData?.items ?? [];
      const unmatched = allTransactions.filter((t: any) => String(t?.status ?? "unmatched").toLowerCase() === "unmatched");
      const matched = allTransactions.filter((t: any) => String(t?.status ?? "").toLowerCase() === "matched");
      setUnmatchedTransactionsData(unmatched);
      setMatchedTransactionsData(matched);
    }
    if (reconciliationRes.status === "fulfilled") {
      setReconciliation(reconciliationRes.value?.data?.data ?? null);
    }
    setIsBrLoading(false);
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    loadData();
    return () => {
      isMountedRef.current = false;
    };
  }, [loadData]);

  const overviewCards = useMemo(() => {
    if (!overview?.cards) return [];
    return [
      {
        label: "Cash in Bank",
        value: formatCurrency(overview.cards.cashInBank ?? 0),
        subtext: "Updated from bank balances",
        tone: "positive",
      },
      {
        label: "Revenue MTD",
        value: formatCurrency(overview.cards.revenueMTD ?? 0),
        subtext: "Based on open invoices",
        tone: "positive",
      },
      {
        label: "Profit MTD",
        value: formatCurrency(overview.cards.profitMTD ?? 0),
        subtext: "Revenue minus expenses",
        tone: "positive",
      },
      {
        label: "Needs Attention",
        value: String(overview.cards.needsAttention ?? 0),
        subtext: "Overdue or unmatched",
        tone: "warning",
      },
    ];
  }, [overview]);

  const exceptionQueue = useMemo(() => {
    if (!overview?.exceptionQueue?.length) return [];
    return overview.exceptionQueue.map((item: any) => {
      const dateLabel = formatShortDate(item.dueDate ?? item.date);
      const amountLabel = formatCurrency(item.amount ?? 0);
      const priorityTone = item.type === "bank_transaction" ? "warning" : "danger";
      return {
        title: `${item.title} - ${amountLabel}`,
        subtitle: `${dateLabel}`,
        tags: [],
        actions: [],
        priority: item.type === "bank_transaction" ? "Review" : "Overdue",
        priorityTone,
      };
    });
  }, [overview]);

  const exceptionQueueItems = useMemo(() => {
    if (!overview?.exceptionQueue?.length) return [];
    return overview.exceptionQueue.map((item: any, index: number) => ({
      id: item._id ?? `${item.type}-${index}`,
      type: item.type ?? "bill",
      title: item.title ?? "Exception",
      amount: formatCurrency(item.amount ?? 0),
      date: formatShortDate(item.dueDate ?? item.date),
      description: item.type === "bank_transaction" ? "Unmatched transaction" : "Overdue item",
      tags: [],
      actions: [],
    }));
  }, [overview]);

  const forecastSummary = useMemo(() => {
    if (!overview?.cashForecast?.length) return null;
    const items = overview.cashForecast.map((item: any) => {
      const dateLabel = formatShortDate(item.date);
      const inflow = Number(item.expectedInflow ?? 0);
      const outflow = Number(item.expectedOutflow ?? 0);
      const net = Number(item.netCash ?? inflow - outflow);
      return {
        dateLabel,
        date: item.date,
        inflow,
        outflow,
        net,
      };
    });

    const maxAbs = items.reduce((max: number, item: any) => Math.max(max, Math.abs(item.net)), 0) || 1;
    const roundedMax = Math.ceil(maxAbs / 1000) * 1000;
    const yLabels = [4, 3, 2, 1, 0].map((step) => formatCurrency((roundedMax * step) / 4));
    const startLabel = items[0]?.dateLabel;
    const endLabel = items[items.length - 1]?.dateLabel;
    return { yLabels, items, maxAbs, roundedMax, startLabel, endLabel };
  }, [overview]);
  const apBills = useMemo(() => {
    if (!bills.length) return [];
    return bills.map((bill: any) => {
      const diffDays = daysUntil(bill.dueDate);
      const dueMeta = diffDays === null
        ? ""
        : diffDays < 0
          ? `${Math.abs(diffDays)} days overdue`
          : diffDays === 0
            ? "due today"
            : `${diffDays} days left`;
      const status = statusLabelMap[bill.status] ?? "Open";
      const statusTone = statusToneMap[bill.status] ?? "neutral";
      const rowTone = statusRowToneMap[bill.status] ?? "toneNeutral";
      const balanceDue = Number(bill.balanceDue ?? bill.total ?? 0);
      const normalizedAmount = bill.status === "paid" ? Math.max(0, balanceDue) : balanceDue;
      return {
        id: bill._id,
        externalId: bill.externalId,
        vendor: bill.vendorName || "Vendor",
        description: bill.memo || bill.description || "Payable",
        invoice: bill.billNumber || bill.invoiceNumber || String(bill._id ?? "").slice(-6) || "-",
        dueDate: formatShortDate(bill.dueDate),
        dueMeta: bill.status === "paid" ? "" : dueMeta,
        amount: formatCurrency(normalizedAmount),
        amountValue: normalizedAmount,
        status,
        statusCode: bill.status,
        statusTone,
        rowTone,
        primaryCta: bill.status === "paid" ? "" : (bill.status === "overdue" ? "Pay Now" : "Pay"),
        detailsCta: bill.status === "paid" ? "View Details" : "",
        secondaryCta: bill.secondaryCta || "",
        secondaryMeta: bill.secondaryMeta || "",
        raw: bill,
      };
    });
  }, [bills]);

  const apCounts = useMemo(() => {
    const byStatus = {
      all: apBills.length,
      due_soon: apBills.filter((bill) => bill.statusTone === "warning" && bill.status === "Due Soon").length,
      overdue: apBills.filter((bill) => bill.statusTone === "danger" || bill.status === "Overdue").length,
      scheduled: apBills.filter((bill) => bill.status === "Scheduled").length,
    };
    return byStatus;
  }, [apBills]);

  const apFilteredBills = useMemo(() => {
    if (apFilter === "due_soon") {
      return apBills.filter((bill) => bill.status === "Due Soon");
    }
    if (apFilter === "overdue") {
      return apBills.filter((bill) => bill.status === "Overdue");
    }
    if (apFilter === "scheduled") {
      return apBills.filter((bill) => bill.status === "Scheduled");
    }
    return apBills;
  }, [apBills, apFilter]);

  const arSummaryCards = useMemo(() => {
    if (!invoices.length) return [];
    const now = new Date();
    const openInvoices = invoices.filter((invoice: any) => (invoice.balanceDue ?? invoice.total ?? 0) > 0);
    const totalOutstanding = openInvoices.reduce((sum: number, invoice: any) => sum + (invoice.balanceDue ?? invoice.total ?? 0), 0);
    const overdue = openInvoices.filter((invoice: any) => invoice.dueDate && new Date(invoice.dueDate) < now);
    const current = openInvoices.filter((invoice: any) => !invoice.dueDate || new Date(invoice.dueDate) >= now);
    return [
      { label: "Total Outstanding", value: formatCurrency(totalOutstanding), subtext: `${openInvoices.length} open invoices`, bg: "neutral" },
      { label: "Current (Not Due)", value: formatCurrency(current.reduce((sum: number, inv: any) => sum + (inv.balanceDue ?? inv.total ?? 0), 0)), subtext: `${current.length} invoices`, bg: "neutral" },
      { label: "Overdue", value: formatCurrency(overdue.reduce((sum: number, inv: any) => sum + (inv.balanceDue ?? inv.total ?? 0), 0)), subtext: `${overdue.length} invoices`, bg: "toneDanger", subTone: "danger" },
      { label: "Expected This Week", value: formatCurrency(current.reduce((sum: number, inv: any) => sum + (inv.balanceDue ?? inv.total ?? 0), 0)), subtext: "Upcoming collections", bg: "toneInfo", subTone: "info" },
    ];
  }, [invoices]);

  const arInvoices = useMemo(() => {
    if (!invoices.length) return [];
    return invoices.map((invoice: any) => {
      console.log("invoice?.customerId ", invoice?.customerId)
      const diffDays = daysUntil(invoice.dueDate);
      const daysValue = diffDays === null ? "-" : `${Math.abs(diffDays)} days`;
      const daysMeta = diffDays === null ? "" : diffDays < 0 ? "overdue" : diffDays === 0 ? "due today" : "until due";
      const normalizedStatus = invoice.collectionStatus === "written_off" ? "written_off" : invoice.status;
      const status = statusLabelMap[normalizedStatus] ?? "Open";
      const statusTone = statusToneMap[normalizedStatus] ?? "neutral";
      const rowTone = statusRowToneMap[normalizedStatus] ?? "toneNeutral";
      const isClosedInvoice = normalizedStatus === "paid" || normalizedStatus === "written_off";
      return {
        customer: invoice.customerName || "Customer",
        description: invoice.memo || invoice.description || "Receivable",
        invoice: invoice.invoiceNumber || String(invoice._id ?? "").slice(-6) || "-",
        externalId: invoice.externalId,
        customerId: invoice.customerId || "6977f5f46f7411505951af76",
        daysValue,
        daysMeta,
        amount: formatCurrency(invoice.balanceDue ?? invoice.total ?? 0),
        status,
        statusTone,
        rowTone,
        primaryCta: isClosedInvoice ? "" : (statusTone === "danger" ? "Call Now" : "Follow Up"),
        secondaryCta: isClosedInvoice ? "Transaction Details" : "View",
      };
    });
  }, [invoices]);

  const arCounts = useMemo(() => {
    const overdue = arInvoices.filter((inv) => inv.statusTone === "danger");
    const current = arInvoices.filter((inv) => inv.statusTone !== "danger");
    return {
      active: arInvoices.length,
      current: current.length,
      overdue: overdue.length,
    };
  }, [arInvoices]);

  const arFilteredInvoices = useMemo(() => {
    if (arFilter === "overdue") {
      return arInvoices.filter((inv) => inv.statusTone === "danger");
    }
    if (arFilter === "current") {
      return arInvoices.filter((inv) => inv.statusTone !== "danger");
    }
    return arInvoices;
  }, [arInvoices, arFilter]);
  const brStats = useMemo(() => {
    const source = reconciliation ?? fallbackReconciliation;
    return [
      { label: "Discrepancies", value: String(source.discrepancies ?? 0) },
      { label: "Matched Records", value: String(source.matched ?? 0) },
      { label: "Match Rate", value: `${source.matchRate ?? 0}%` },
    ];
  }, [reconciliation]);

  const unmatchedTransactions = useMemo(() => {
    return unmatchedTransactionsData.map((row: any) => ({
      id: extractId(row),
      date: formatShortDate(row.date),
      description: row.description || row.merchant || "Transaction",
      amount: formatSignedCurrency(row.amount ?? 0),
      amountValue: Number(row.amount ?? 0),
      bankAccountId: row.bankAccountId,
      merchant: row.merchant,
      matchedEntity: row.matchedEntity,
      rawDate: row.date,
      raw: row,
    }));
  }, [unmatchedTransactionsData]);

  const matchedTransactions = useMemo(() => {
    return matchedTransactionsData.map((row: any) => ({
      id: extractId(row),
      entry: row.matchedEntity?.kind ? `Matched ${row.matchedEntity.kind}` : row.description || "Matched Entry",
      date: formatShortDate(row.date),
      amount: formatSignedCurrency(row.amount ?? 0),
      amountValue: Number(row.amount ?? 0),
      rawDate: row.date,
      bank: row.description || row.merchant || "Bank Transaction",
      qbo: row.matchedEntity?.kind ? `QBO ${row.matchedEntity.kind}` : row.qbo || "QBO Entry",
      bankAccountId: row.bankAccountId,
      merchant: row.merchant,
      matchedEntity: row.matchedEntity,
      raw: row,
    }));
  }, [matchedTransactionsData]);

  const isWithinDateRange = (value?: string | Date, start?: string, end?: string) => {
    if (!start && !end) return true;
    const date = value instanceof Date ? value : value ? new Date(value) : null;
    if (!date || Number.isNaN(date.getTime())) return false;
    const startDate = start ? new Date(start) : null;
    const endDate = end ? new Date(end) : null;
    if (startDate) startDate.setHours(0, 0, 0, 0);
    if (endDate) endDate.setHours(23, 59, 59, 999);
    if (startDate && date < startDate) return false;
    if (endDate && date > endDate) return false;
    return true;
  };

  const filteredUnmatchedTransactions = useMemo(() => {
    return unmatchedTransactions.filter((row) =>
      isWithinDateRange(row.rawDate, appliedBrStartDate, appliedBrEndDate)
    );
  }, [unmatchedTransactions, appliedBrStartDate, appliedBrEndDate]);

  const filteredMatchedTransactions = useMemo(() => {
    return matchedTransactions.filter((row) =>
      isWithinDateRange(row.rawDate, appliedBrStartDate, appliedBrEndDate)
    );
  }, [matchedTransactions, appliedBrStartDate, appliedBrEndDate]);

  const matchingResults = useMemo(() => {
    const matchedRows = filteredMatchedTransactions.map((row) => ({
      transactionId: row.id,
      bank: row.bank,
      qbo: row.qbo,
      amount: row.amount,
      amountValue: row.amountValue,
      status: "Matched",
      statusTone: "info",
      action: "Review",
      date: row.date,
      rawDate: row.rawDate,
      bankAccountId: row.bankAccountId,
      merchant: row.merchant,
      matchedEntity: row.matchedEntity,
      raw: row.raw,
    }));

    const unmatchedRows = filteredUnmatchedTransactions.map((row) => ({
      transactionId: row.id,
      bank: row.description,
      qbo: "No match found",
      amount: row.amount,
      amountValue: row.amountValue,
      status: "Needs Match",
      statusTone: "warning",
      action: "Find Match",
      date: row.date,
      rawDate: row.rawDate,
      bankAccountId: row.bankAccountId,
      merchant: row.merchant,
      matchedEntity: row.matchedEntity,
      raw: row.raw,
    }));

    return [...unmatchedRows, ...matchedRows];
  }, [filteredMatchedTransactions, filteredUnmatchedTransactions]);

  const getAvatarColor = (vendor: string) => {
    if (vendor.toLowerCase().includes("home depot")) return "#d15c32";
    if (vendor.toLowerCase().includes("duke")) return "#000000";
    return "#233849";
  };

  const getMatchConfidence = (transactionAmount: number, candidateAmount: number) => {
    const difference = Math.abs(Math.abs(transactionAmount) - Math.abs(candidateAmount));
    if (difference <= 1) return "high";
    if (difference <= 50) return "medium";
    return "low";
  };

  const fetchPotentialMatches = useCallback(
    async (query = "", transactionOverride?: any) => {
      const transaction = transactionOverride ?? selectedTransactionForMatch;
      if (!transaction) return;

      const transactionAmount = Number(transaction.amountValue ?? parseSignedCurrency(transaction.amount ?? "0"));
      setIsMatchLoading(true);
      try {
        const shouldFetchBills = transactionAmount <= 0;
        const shouldFetchInvoices = transactionAmount >= 0;

        const [billsRes, invoicesRes] = await Promise.all([
          shouldFetchBills
            ? BookkeepingService.listBills({ page: 1, limit: 25, status: "all", search: query || "" })
            : Promise.resolve(null),
          shouldFetchInvoices
            ? BookkeepingService.listInvoices({ page: 1, limit: 25, status: "all", search: query || "" })
            : Promise.resolve(null),
        ]);

        const billItems = billsRes?.data?.data?.items ?? [];
        const invoiceItems = invoicesRes?.data?.data?.items ?? [];

        const billMatches = billItems.map((bill: any) => {
          const amount = -Math.abs(Number(bill.balanceDue ?? bill.total ?? 0));
          return {
            id: String(bill._id),
            matchType: "bill",
            name: bill.vendorName || "Vendor",
            description: bill.notes || bill.billNumber || bill.invoiceNumber || "Bill",
            amount: formatSignedCurrency(amount),
            amountValue: amount,
            date: formatShortDate(bill.dueDate ?? bill.issueDate),
            account: "Accounts Payable",
            category: bill.lineItems?.[0]?.category || "Bill",
            confidence: getMatchConfidence(transactionAmount, amount),
          };
        });

        const invoiceMatches = invoiceItems.map((invoice: any) => {
          const amount = Math.abs(Number(invoice.balanceDue ?? invoice.total ?? 0));
          return {
            id: String(invoice._id),
            matchType: "invoice",
            name: invoice.customerName || "Customer",
            description: invoice.notes || invoice.invoiceNumber || "Invoice",
            amount: formatSignedCurrency(amount),
            amountValue: amount,
            date: formatShortDate(invoice.dueDate ?? invoice.issueDate),
            account: "Accounts Receivable",
            category: invoice.collectionStatus || "Invoice",
            confidence: getMatchConfidence(transactionAmount, amount),
          };
        });

        const merged = [...billMatches, ...invoiceMatches].sort((a, b) => {
          const score = { high: 0, medium: 1, low: 2 } as Record<string, number>;
          const scoreDiff = score[a.confidence] - score[b.confidence];
          if (scoreDiff !== 0) return scoreDiff;
          return Math.abs(Math.abs(transactionAmount) - Math.abs(a.amountValue))
            - Math.abs(Math.abs(transactionAmount) - Math.abs(b.amountValue));
        });

        setPotentialMatches(merged);
      } catch (error) {
        console.error("Failed to load potential matches", error);
        setPotentialMatches([]);
      } finally {
        setIsMatchLoading(false);
      }
    },
    [selectedTransactionForMatch]
  );

  const buildInvoiceDetailData = useCallback((invoice: any, fallbackInvoiceNumber?: string) => {
    const amount = Number.isFinite(invoice.balanceDue) ? invoice.balanceDue : (Number.isFinite(invoice.total) ? invoice.total : 0);
    const totalAmount = Number.isFinite(invoice.total) ? invoice.total : amount;
    const computedStatus = invoice.collectionStatus === "written_off" ? "written_off" : (invoice.status || "open");
    const isClosedStatus = computedStatus === "paid" || computedStatus === "written_off";
    const amountDue = isClosedStatus ? 0 : amount;
    const dueDateObj = invoice.dueDate ? new Date(invoice.dueDate) : null;
    const isOverdue = !isClosedStatus && dueDateObj && !Number.isNaN(dueDateObj.getTime()) && dueDateObj.getTime() < Date.now();
    const computedDaysOverdue = isOverdue
      ? Math.floor((Date.now() - dueDateObj.getTime()) / (1000 * 60 * 60 * 24))
      : 0;
    const normalizedStatus = computedStatus === "open" && isOverdue ? "overdue" : computedStatus;
    const computedStatusLabel = statusLabelMap[normalizedStatus] ?? (isOverdue ? "Overdue" : "Open");

    const safeLineItems = (invoice.lineItems && invoice.lineItems.length > 0)
      ? invoice.lineItems.map((item: any) => ({
        description: item.description || "Service",
        details: item.details || "",
        quantity: Number.isFinite(item.quantity) ? item.quantity : 1,
        rate: Number.isFinite(item.rate ?? item.unitPrice) ? (item.rate ?? item.unitPrice) : 0,
        amount: Number.isFinite(item.amount) ? item.amount : 0,
      }))
      : [
        {
          description: invoice.description || "Service",
          details: "Labor and materials",
          quantity: 1,
          rate: totalAmount,
          amount: totalAmount,
        },
      ];

    const invoiceNumber = invoice.invoiceNumber || fallbackInvoiceNumber || String(invoice._id ?? "").slice(-6);

    return {
      invoiceNumber,
      customer: {
        name: invoice.customerName || "Customer",
        customerId: invoice.customerId || "-",
        email: invoice.email || "contact@customer.com",
        phone: invoice.phone || "(555) 123-4567",
        project: invoice.project || invoice.description || "Project",
        initials: (invoice.customerName || "C")
          .split(" ")
          .map((n: string) => n[0])
          .join("")
          .toUpperCase(),
      },
      invoiceDetails: {
        invoiceNumber,
        customerId: invoice.customerId || "-",
        issueDate: invoice.issueDate || "-",
        dueDate: invoice.dueDate || "-",
        paymentTerms: invoice.paymentTerms || "Net 30",
      },
      lineItems: safeLineItems,
      subtotal: Number.isFinite(invoice.subtotal) ? invoice.subtotal : totalAmount,
      tax: Number.isFinite(invoice.tax) ? invoice.tax : 0,
      total: totalAmount,
      amountDue,
      status: normalizedStatus,
      collectionStatus: invoice.collectionStatus,
      statusLabel: computedStatusLabel,
      daysOverdue: computedDaysOverdue,
      isOverdue: !!isOverdue,
      payments: invoice.payments ?? [],
      activityTimeline: invoice.activityTimeline || [
        {
          type: "issued",
          title: "Invoice Issued",
          date: formatShortDate(invoice.issueDate),
        },
      ],
    };
  }, []);

  const openInvoiceDetail = useCallback(
    (invoice: any, fallbackInvoiceNumber?: string, options?: { externalId?: string }) => {
      const detailData = buildInvoiceDetailData(invoice, fallbackInvoiceNumber);
      setSelectedInvoice(String(invoice._id ?? detailData.invoiceNumber));
      setSelectedInvoiceData(detailData);
      setArView("detail");
      updateFinancialQuery({
        tab: "ar",
        billId: null,
        ...(options?.externalId != null ? { externalId: options.externalId } : {}),
      });
    },
    [buildInvoiceDetailData, updateFinancialQuery]
  );

  const handleViewInvoice = (inv: any) => {
    console.log("inv.externalId ", inv.customerId);
    const externalId = inv.customerId;
    const invoiceNumber = inv.invoice;
    const invoice = invoices.find(
      (inv: any) => inv.invoiceNumber === invoiceNumber || String(inv._id ?? "").slice(-6) === invoiceNumber
    );
    if (!invoice) {
      console.error("Invoice not found:", invoiceNumber);
      return;
    }
    openInvoiceDetail(invoice, invoiceNumber, { externalId });
  };

  const handleCreateInvoice = async (invoiceData: any) => {
    const mappedLineItems = (invoiceData?.lineItems ?? []).map((item: any) => {
      const quantity = Number(item.quantity ?? 1);
      const unitPrice = Number(item.rate ?? item.unitPrice ?? 0);
      const amount = Number.isFinite(item.amount) ? Number(item.amount) : quantity * unitPrice;
      return {
        description: item.description,
        quantity,
        unitPrice,
        amount,
      };
    });

    await BookkeepingService.createInvoice({
      invoiceNumber: invoiceData.invoiceNumber,
      issueDate: invoiceData.issueDate,
      dueDate: invoiceData.dueDate,
      customerName: invoiceData.customerName || invoiceData.customer,
      customerId: invoiceData.customerId|| "-",
      lineItems: mappedLineItems,
      subTotal: invoiceData.subtotal,
      tax: invoiceData.tax,
      total: invoiceData.total,
    });

    loadData();
    setArView("list");
  };

  const handleBackToList = () => {
    setArView("list");
    setSelectedInvoice(null);
    setSelectedInvoiceData(null);
  };

  const handleCallCustomer = () => {
    console.log("handleCallCustomer called - navigating to call view");
    setArView("call");
  };

  const handleSendFinalNotice = () => {
    console.log("handleSendFinalNotice called - navigating to finalNotice view");
    setArView("finalNotice");
  };

  const applyInvoiceStatusLocally = useCallback((invoiceId: string, status: string, balanceDueOverride?: number) => {
    let nextSelectedInvoiceData: any = null;
    setInvoices((previous) => previous.map((invoice: any) => {
      const currentId = String(invoice?._id ?? invoice?.id ?? "");
      if (currentId !== String(invoiceId)) return invoice;

      const nextBalanceDue = typeof balanceDueOverride === "number"
        ? balanceDueOverride
        : (status === "paid" || status === "written_off" ? 0 : Number(invoice.balanceDue ?? invoice.total ?? 0));

      const updatedInvoice = {
        ...invoice,
        status,
        balanceDue: nextBalanceDue,
        ...(status === "written_off" ? { collectionStatus: "written_off" } : {}),
        ...(status === "paid" ? { collectionStatus: undefined } : {}),
      };
      nextSelectedInvoiceData = buildInvoiceDetailData(
        updatedInvoice,
        selectedInvoiceData?.invoiceNumber || updatedInvoice.invoiceNumber
      );
      return updatedInvoice;
    }));

    if (nextSelectedInvoiceData) {
      setSelectedInvoiceData(nextSelectedInvoiceData);
      return;
    }

    if (selectedInvoiceData) {
      const nextAmountDue = typeof balanceDueOverride === "number"
        ? balanceDueOverride
        : (status === "paid" || status === "written_off" ? 0 : Number(selectedInvoiceData.amountDue ?? 0));
      setSelectedInvoiceData({
        ...selectedInvoiceData,
        status,
        statusLabel: statusLabelMap[status] ?? selectedInvoiceData.statusLabel,
        amountDue: nextAmountDue,
        isOverdue: status === "overdue",
        ...(status === "written_off" ? { collectionStatus: "written_off" } : {}),
      });
    }
  }, [buildInvoiceDetailData, selectedInvoiceData]);

  const handleMarkInvoiceAsPaid = useCallback(async () => {
    if (!selectedInvoice) return;
    const invoiceId = String(selectedInvoice);
    const currentInvoice = invoices.find(
      (invoice: any) => String(invoice?._id ?? invoice?.id ?? "") === invoiceId
    );
    const amountDue = Number(currentInvoice?.balanceDue ?? currentInvoice?.total ?? selectedInvoiceData?.amountDue ?? 0);
    if (!(amountDue > 0)) return;

    await BookkeepingService.markInvoiceAsPaid(invoiceId, {
      amount: amountDue > 0 ? amountDue : undefined,
      paymentDate: new Date().toISOString(),
    });

    applyInvoiceStatusLocally(invoiceId, "paid", 0);
    await loadData();
  }, [selectedInvoice, invoices, selectedInvoiceData, applyInvoiceStatusLocally, loadData]);

  const handleWriteOffInvoice = useCallback(async () => {
    if (!selectedInvoice) return;
    const invoiceId = String(selectedInvoice);
    const currentInvoice = invoices.find(
      (invoice: any) => String(invoice?._id ?? invoice?.id ?? "") === invoiceId
    );
    const amountDue = Number(currentInvoice?.balanceDue ?? currentInvoice?.total ?? selectedInvoiceData?.amountDue ?? 0);
    if (!(amountDue > 0)) return;

    await BookkeepingService.writeOffInvoice(invoiceId, {
      amount: amountDue > 0 ? amountDue : undefined,
      reason: "manual_write_off",
      writeOffDate: new Date().toISOString(),
    });

    applyInvoiceStatusLocally(invoiceId, "written_off", 0);
    await loadData();
  }, [selectedInvoice, invoices, selectedInvoiceData, applyInvoiceStatusLocally, loadData]);

  const handlePrintBillDetails = useCallback(() => {
    window.print();
  }, []);

  const handleDownloadBillDetails = useCallback(() => {
    if (!selectedBillForDetails) return;
    const doc = new jsPDF();
    let y = 20;
    doc.setFontSize(16);
    doc.text("Bill Payment Details", 14, y);
    y += 10;
    doc.setFontSize(12);
    doc.text(`Vendor: ${selectedBillForDetails.vendor || "-"}`, 14, y); y += 7;
    doc.text(`Invoice #: ${selectedBillForDetails.invoice || "-"}`, 14, y); y += 7;
    doc.text(`Amount: ${selectedBillForDetails.amount || "-"}`, 14, y); y += 7;
    doc.text(`Status: ${selectedBillForDetails.status || "-"}`, 14, y); y += 10;
    doc.text("Transactions:", 14, y); y += 7;

    const payments = selectedBillForDetails?.raw?.payments ?? [];
    if (!payments.length) {
      doc.text("No payment transactions available.", 14, y);
    } else {
      payments.forEach((payment: any, index: number) => {
        const amount = formatCurrency(Number(payment?.amount ?? 0));
        const date = formatShortDate(payment?.date);
        doc.text(
          `${index + 1}. ${date} | ${payment?.method || "-"} | ${payment?.reference || "-"} | ${amount}`,
          14,
          y
        );
        y += 7;
      });
    }

    doc.save(`bill-${selectedBillForDetails.invoice || selectedBillForDetails.id || "details"}.pdf`);
  }, [selectedBillForDetails]);


  const handleCall = async (inv: any) => {
    const externalId = inv?.customerId;
    console.log(" handleCall customerId ", inv?.customerId)
    let conatcInfo = null;
    if (externalId) {
      const reposne: any = await getContactById(externalId);
      if (reposne?.payload?.status === 200) {
        conatcInfo = reposne?.payload?.data;
      }
      dispatch(startCall(conatcInfo))
    } else {
      console.warn("No externalId on invoice - cannot start call");
    }
  }
  // AP Tab handlers
  const openBillPayment = useCallback((bill: any) => {
    setSelectedBillForPayment({
      billId: bill.id,
      externalId: bill.externalId,
      vendor: bill.vendor,
      description: bill.description,
      invoice: bill.invoice,
      dueDate: bill.dueDate,
      amount: bill.amount,
      amountValue: bill.amountValue,
      avatarColor: getAvatarColor(bill.vendor),
    });
    setApView("payment");
    updateFinancialQuery({ tab: "ap", billId: String(bill.id) });
  }, [updateFinancialQuery]);

  const handlePayNow = (bill: any) => {
    openBillPayment(bill);
  };

  const handleViewBillDetails = (bill: any) => {
    setSelectedBillForDetails(bill);
    setApView("details");
    updateFinancialQuery({ tab: "ap", billId: String(bill.id) });
  };

  const handleBackToApList = () => {
    const currentBillId =
      selectedBillForPayment?.billId
      ?? selectedBillForDetails?.id
      ?? searchParams.get("billId")
      ?? null;
    if (currentBillId) {
      lastHandledApBillIdRef.current = String(currentBillId);
    }
    setApView("list");
    setSelectedBillForPayment(null);
    setSelectedBillForDetails(null);
    updateFinancialQuery({ billId: null });
  };

  useEffect(() => {
    const tabFromQuery = searchParams.get("tab");
    const billIdFromQuery = searchParams.get("billId");
    if (!billIdFromQuery) {
      lastHandledApBillIdRef.current = null;
      return;
    }
    if (tabFromQuery === "ap"
      && apView === "list"
      && apBills.length > 0
      && lastHandledApBillIdRef.current !== billIdFromQuery) {
      const bill = apBills.find((item) => String(item.id) === billIdFromQuery);
      if (bill) {
        lastHandledApBillIdRef.current = billIdFromQuery;
        changeActiveTab("ap", false);
        openBillPayment(bill);
        return;
      }
    }

  }, [searchParams, apBills, apView, openBillPayment, changeActiveTab]);

  const handleConfirmPayment = async (paymentData: any) => {
    if (!selectedBillForPayment?.billId) {
      setApView("list");
      setSelectedBillForPayment(null);
      return;
    }

    const scheduledDate = paymentData?.isScheduled && paymentData?.paymentDate
      ? paymentData.paymentDate.toISOString()
      : undefined;

    const paymentResponse = await BookkeepingService.payBillWithStripe(selectedBillForPayment.billId, {
      amount: selectedBillForPayment.amountValue,
      paymentMethodId: paymentData.paymentMethodId,
      memo: paymentData.memo,
      scheduledDate,
      quickbooksAccountId: paymentData.quickbooksAccountId,
    });

    const savedBill = paymentResponse?.data?.data?.bill;
    if (savedBill?._id) {
      setBills((previous) => previous.map((entry) => (
        String(entry?._id ?? entry?.id) === String(savedBill._id) ? { ...entry, ...savedBill } : entry
      )));
    }

    // Mark this bill as handled to prevent reopening
    if (selectedBillForPayment?.billId) {
      lastHandledApBillIdRef.current = String(selectedBillForPayment.billId);
    }

    setApView("list");
    setSelectedBillForPayment(null);
    changeActiveTab("ap", false);
    updateFinancialQuery({ tab: "ap", billId: null });
    await loadData();
  };

  // Overview tab handlers
  const handleViewAllExceptions = () => {
    setOverviewView("exceptions");
  };

  const handleBackFromExceptions = () => {
    setOverviewView("summary");
  };

  // Bank Reconciliation handlers
  const handleFindMatch = async (transaction: any) => {
    const transactionId = transaction.transactionId || transaction.id || transaction.raw?._id || transaction.raw?.id;
    const bankLabel = transaction.bank || transaction.description || transaction.entry || transaction.bankTransaction || "Bank Transaction";
    const qboLabel = transaction.qbo || transaction.qboEntry || "No match found";
    const selected = {
      id: transactionId,
      bankTransaction: bankLabel,
      description: bankLabel,
      qboEntry: qboLabel,
      amount: transaction.amount,
      amountValue: transaction.amountValue,
      date: transaction.date,
      rawDate: transaction.rawDate,
      bankAccountId: transaction.bankAccountId,
      merchant: transaction.merchant,
      matchedEntity: transaction.matchedEntity,
      raw: transaction.raw,
    };
    setSelectedTransactionForMatch(selected);
    await fetchPotentialMatches("", selected);
    setShowFindMatchSidebar(true);
  };

  const handleReview = async (transaction: any) => {
    const transactionId = transaction.transactionId || transaction.id || transaction.raw?._id || transaction.raw?.id;
    const bankLabel = transaction.bank || transaction.description || transaction.entry || transaction.bankTransaction || "Bank Transaction";
    const qboLabel = transaction.qbo || transaction.qboEntry || "No match found";
    const selected = {
      id: transactionId,
      bankTransaction: bankLabel,
      description: bankLabel,
      qboEntry: qboLabel,
      amount: transaction.amount,
      amountValue: transaction.amountValue,
      date: transaction.date,
      rawDate: transaction.rawDate,
      bankAccountId: transaction.bankAccountId,
      merchant: transaction.merchant,
      matchedEntity: transaction.matchedEntity,
      raw: transaction.raw,
    };
    setSelectedTransactionForMatch(selected);
    await fetchPotentialMatches("", selected);
    setShowReviewMatchSidebar(true);
  };

  const handleCloseFindMatch = () => {
    setShowFindMatchSidebar(false);
    setSelectedTransactionForMatch(null);
    setPotentialMatches([]);
  };

  const handleCloseReviewMatch = () => {
    setShowReviewMatchSidebar(false);
    setSelectedTransactionForMatch(null);
    setPotentialMatches([]);
  };

  const handleConfirmMatch = async (matchId: string, matchType: "invoice" | "bill") => {
    const transactionId = selectedTransactionForMatch?.id
      || selectedTransactionForMatch?.raw?._id
      || selectedTransactionForMatch?.raw?.id;
    if (!transactionId) return;
    setIsMatchSubmitting(true);
    try {
      await BookkeepingService.matchBankTransaction({
        transactionId,
        matchType,
        matchId,
      });
      setShowFindMatchSidebar(false);
      setShowReviewMatchSidebar(false);
      setSelectedTransactionForMatch(null);
      setPotentialMatches([]);
      await loadData();
    } catch (error) {
      console.error("Failed to confirm match", error);
    } finally {
      setIsMatchSubmitting(false);
    }
  };

  const handleCreateNewEntry = async () => {
    const transactionId = selectedTransactionForMatch?.id
      || selectedTransactionForMatch?.raw?._id
      || selectedTransactionForMatch?.raw?.id;
    if (!transactionId) {
      console.error("Create New Entry: missing transaction id");
      return;
    }

    const amount = Number(selectedTransactionForMatch.amountValue ?? parseSignedCurrency(selectedTransactionForMatch.amount ?? "0"));
    const absoluteAmount = Math.abs(amount);
    const entryDate = selectedTransactionForMatch.rawDate || new Date().toISOString();
    const description = selectedTransactionForMatch.description || selectedTransactionForMatch.bankTransaction || "Bank transaction entry";

    setIsMatchSubmitting(true);
    try {
      let createdId = "";
      let matchType: "invoice" | "bill" = "bill";

      if (amount < 0) {
        const billRes = await BookkeepingService.createBill({
          vendorName: selectedTransactionForMatch.merchant || description,
          issueDate: entryDate,
          dueDate: entryDate,
          lineItems: [{ description, quantity: 1, unitPrice: absoluteAmount, amount: absoluteAmount }],
          total: absoluteAmount,
        });
        createdId = billRes?.data?.data?._id;
        matchType = "bill";
      } else {
        const invoiceRes = await BookkeepingService.createInvoice({
          customerName: selectedTransactionForMatch.merchant || description,
          issueDate: entryDate,
          dueDate: entryDate,
          lineItems: [{ description, quantity: 1, unitPrice: absoluteAmount, amount: absoluteAmount }],
          total: absoluteAmount,
        });
        createdId = invoiceRes?.data?.data?._id;
        matchType = "invoice";
      }

      if (createdId) {
        await BookkeepingService.matchBankTransaction({
          transactionId,
          matchType,
          matchId: createdId,
        });
      }

      setShowFindMatchSidebar(false);
      setShowReviewMatchSidebar(false);
      setSelectedTransactionForMatch(null);
      setPotentialMatches([]);
      await loadData();
    } catch (error) {
      console.error("Failed to create and match entry", error);
    } finally {
      setIsMatchSubmitting(false);
    }
  };

  const handleSplitTransaction = async () => {
    if (!selectedTransactionForMatch?.id) return;
    const amount = Number(selectedTransactionForMatch.amountValue ?? parseSignedCurrency(selectedTransactionForMatch.amount ?? "0"));
    const absoluteAmount = Math.abs(amount);
    if (!absoluteAmount) return;

    const splitOne = Math.round((absoluteAmount / 2) * 100) / 100;
    const splitTwo = Math.round((absoluteAmount - splitOne) * 100) / 100;
    const sign = amount < 0 ? -1 : 1;
    const type = amount < 0 ? "debit" : "credit";
    const description = selectedTransactionForMatch.description || selectedTransactionForMatch.bankTransaction || "Split transaction";

    setIsMatchSubmitting(true);
    try {
      await Promise.all([
        BookkeepingService.createBankTransaction({
          bankAccountId: selectedTransactionForMatch.bankAccountId,
          date: selectedTransactionForMatch.rawDate || new Date().toISOString(),
          description: `${description} (Split 1/2)`,
          amount: sign * splitOne,
          type,
          status: "unmatched",
          merchant: selectedTransactionForMatch.merchant,
        }),
        BookkeepingService.createBankTransaction({
          bankAccountId: selectedTransactionForMatch.bankAccountId,
          date: selectedTransactionForMatch.rawDate || new Date().toISOString(),
          description: `${description} (Split 2/2)`,
          amount: sign * splitTwo,
          type,
          status: "unmatched",
          merchant: selectedTransactionForMatch.merchant,
        }),
      ]);

      await BookkeepingService.updateBankTransaction(selectedTransactionForMatch.id, {
        status: "ignored",
        notes: "Split into two transactions from reconciliation.",
      });

      setShowFindMatchSidebar(false);
      setShowReviewMatchSidebar(false);
      setSelectedTransactionForMatch(null);
      setPotentialMatches([]);
      await loadData();
    } catch (error) {
      console.error("Failed to split transaction", error);
    } finally {
      setIsMatchSubmitting(false);
    }
  };

  const handleSkipMatch = async () => {
    const transactionId = selectedTransactionForMatch?.id
      || selectedTransactionForMatch?.raw?._id
      || selectedTransactionForMatch?.raw?.id;
    try {
      if (transactionId) {
        await BookkeepingService.unmatchBankTransaction({ transactionId });
      }
      await loadData();
    } catch (error) {
      console.error("Skip for now failed", error);
    } finally {
      setShowReviewMatchSidebar(false);
      setSelectedTransactionForMatch(null);
      setPotentialMatches([]);
    }
  };

  return (
    <div className={styles.financialPage}>
      <div className={styles.financialHeader}>
        <header className={styles.pageTitle}>
          <div className={styles.titleRow}>
            <h1>Financial</h1>
          </div>
        </header>

        <div className={styles.moduleTabsWrapper}>
          <div className={styles.moduleTabs} role="tablist">
            {visibleTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`${styles.tabButton} ${activeTab === tab.id ? styles.tabButtonActive : ""}`}
                onClick={() => {
                  if (activeTab === tab.id) return;
                  if (tab.id !== "ap") {
                    setApView("list");
                    setSelectedBillForPayment(null);
                  }
                  changeActiveTab(tab.id, true);
                  updateFinancialQuery({
                    tab: tab.id,
                    ...(tab.id !== "ap" ? { billId: null } : {}),
                  });
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.financialBody}>

      {activeTab === "overview" && permission['financialOverview'] && (
        <div className={styles.overviewContent}>
          {isTabTransitionLoading || isOverviewLoading ? (
            <OverviewSkeleton />
          ) : overviewView === "summary" ? (
            <>
              <div className={styles.promptBar}>
                <div className={styles.promptInput}>
                  <img src={RobiIcon} alt="Robi" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="Ask Robi a specific question about your data (optional)"
                  />
                </div>
                <button type="button" className={styles.primaryCta}>Analyze Data</button>
              </div>

              <div className={styles.metricsGrid}>
                {overviewCards.map((card) => (
                  <div className={styles.metricCard} key={card.label}>
                    <div className={styles.metricLabel}>{card.label}</div>
                    <div className={styles.metricValue}>{card.value}</div>
                    <div className={`${styles.metricSubtext} ${styles[card.tone]}`}>{card.subtext}</div>
                  </div>
                ))}
              </div>

              <section className={styles.exceptionSection}>
                <div className={styles.sectionHeader}>
                  <h2>Exception Queue</h2>
                  <button type="button" className={styles.linkButton} onClick={handleViewAllExceptions}>View All</button>
                </div>
                <div className={styles.exceptionCard}>
                  {exceptionQueue.map((item) => (
                    <div className={styles.exceptionRow} key={item.title}>
                      <div className={styles.exceptionCopy}>
                        <div className={styles.exceptionTitle}>{item.title}</div>
                        <div className={styles.exceptionSubtitle}>{item.subtitle}</div>
                      </div>
                      <div className={styles.exceptionActions}>
                        {item.tags.length > 0 && (
                          <div className={styles.tagRow}>
                            {item.tags.map((tag) => (
                              <span className={styles.tag} key={tag}>{tag}</span>
                            ))}
                          </div>
                        )}
                        {item.actions.length > 0 && (
                          <div className={styles.actionRow}>
                            {item.actions.map((action) => (
                              <button type="button" className={styles.ghostButton} key={action}>{action}</button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className={styles.forecastSection}>
                <div className={styles.sectionHeader}>
                  <h2>30-Day Cash Forecast</h2>
                </div>
                <div className={styles.forecastCard}>
                  <div className={styles.forecastGrid}>
                    {(forecastSummary?.yLabels ?? ["$40k", "$30k", "$20k", "$10k", "$0"]).map((label) => (
                      <div className={styles.forecastLine} key={label}>
                        <span className={styles.yLabel}>{label}</span>
                        <span className={styles.dashedLine} />
                      </div>
                    ))}
                  </div>

                  {forecastSummary?.items?.length ? (
                    <div className={styles.forecastChart}>
                      <svg viewBox="0 0 600 160" preserveAspectRatio="none" className={styles.forecastSvg}>
                        <polyline
                          className={styles.forecastLinePath}
                          points={forecastSummary.items
                            .map((item: any, index: number) => {
                              const x = (600 / Math.max(forecastSummary.items.length - 1, 1)) * index;
                              const normalized = (item.net + forecastSummary.maxAbs) / (forecastSummary.maxAbs * 2);
                              const y = 160 - normalized * 160;
                              return `${x},${y}`;
                            })
                            .join(" ")}
                        />
                        <polyline
                          className={styles.forecastArea}
                          points={`${forecastSummary.items
                            .map((item: any, index: number) => {
                              const x = (600 / Math.max(forecastSummary.items.length - 1, 1)) * index;
                              const normalized = (item.net + forecastSummary.maxAbs) / (forecastSummary.maxAbs * 2);
                              const y = 160 - normalized * 160;
                              return `${x},${y}`;
                            })
                            .join(" ")} 600,160 0,160`}
                        />
                      </svg>
                      <div className={styles.forecastXAxis}>
                        <span>{forecastSummary.startLabel}</span>
                        <span>{forecastSummary.endLabel}</span>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.forecastEmpty}>No forecast data available yet.</div>
                  )}
                </div>
              </section>
            </>
          ) : (
            <ExceptionQueueView onBack={handleBackFromExceptions} exceptions={exceptionQueueItems} />
          )}
        </div>
      )}

      {activeTab === "ap" && permission['accountPayable'] && (
        <div className={styles.tabPanel}>
          {isTabTransitionLoading || isApLoading ? (
            <AccountPayablesSkeleton />
          ) : apView === "list" ? (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2>Open Bills</h2>
                <div className={styles.apFilterTabs}>
                  <button
                    type="button"
                    className={`${styles.apFilterTab} ${apFilter === "all" ? styles.apFilterTabActive : ""}`}
                    onClick={() => setApFilter("all")}
                  >
                    All ({apCounts.all})
                  </button>
                  <button
                    type="button"
                    className={`${styles.apFilterTab} ${apFilter === "due_soon" ? styles.apFilterTabActive : ""}`}
                    onClick={() => setApFilter("due_soon")}
                  >
                    Due Soon ({apCounts.due_soon})
                  </button>
                  <button
                    type="button"
                    className={`${styles.apFilterTab} ${apFilter === "overdue" ? styles.apFilterTabActive : ""}`}
                    onClick={() => setApFilter("overdue")}
                  >
                    Overdue ({apCounts.overdue})
                  </button>
                  <button
                    type="button"
                    className={`${styles.apFilterTab} ${apFilter === "scheduled" ? styles.apFilterTabActive : ""}`}
                    onClick={() => setApFilter("scheduled")}
                  >
                    Scheduled ({apCounts.scheduled})
                  </button>
                </div>
              </div>

              <div className={styles.apTableCard}>
                <div className={styles.apHeaderRow}>
                  <span>Vendor</span>
                  <span>Invoice #</span>
                  <span>Due Date</span>
                  <span>Amount</span>
                  <span>Status</span>
                </div>

                <div className={styles.apRows}>
                  {apFilteredBills.map((bill) => {
                    const initials = bill.vendor
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("");

                    const avatarColor = getAvatarColor(bill.vendor);

                    return (
                      <div
                        key={`${bill.vendor}-${bill.invoice}`}
                        className={`${styles.apRow} ${bill.rowTone ? styles[bill.rowTone] : ""}`}
                      >
                        <div className={styles.vendorCell}>
                          <span className={styles.avatar} style={{ backgroundColor: avatarColor }}>
                            {initials}
                          </span>
                          <div className={styles.vendorText}>
                            <span className={styles.vendorName}>{bill.vendor}</span>
                            <span className={styles.vendorSub}>{bill.description}</span>
                          </div>
                        </div>

                        <div className={styles.invoiceCell}>
                          <span className={styles.primaryText}>{bill.invoice}</span>
                          {bill.secondaryMeta && <span className={styles.infoText}>{bill.secondaryMeta}</span>}
                        </div>

                        <div className={styles.dueCell}>
                          <span className={styles.primaryText}>{bill.dueDate}</span>
                          <span className={`${styles.metaText} ${styles[bill.statusTone]}`}>{bill.dueMeta}</span>
                        </div>

                        <div className={styles.amountCell}>
                          <span className={styles.primaryText}>{bill.amount}</span>
                        </div>

                        <div className={styles.statusCell}>
                          <span className={`${styles.statusChip} ${styles[bill.statusTone]}`}>{bill.status}</span>
                          <div className={styles.apActions}>
                            {bill.detailsCta && (
                              <button
                                type="button"
                                className={styles.apOutlineButton}
                                onClick={() => handleViewBillDetails(bill)}
                              >
                                {bill.detailsCta}
                              </button>
                            )}
                            {bill.secondaryCta && (
                              <button type="button" className={styles.apOutlineButton}>{bill.secondaryCta}</button>
                            )}
                            {bill.primaryCta && (
                              <button
                                type="button"
                                //@ts-ignore
                                className={bill.primaryCtaVariant === "outline" ? styles.apOutlineButton : styles.apSolidButton}
                                onClick={() => handlePayNow(bill)}
                              >
                                {bill.primaryCta}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ) : apView === "payment" ? (
            selectedBillForPayment && (
              <MakePaymentView
                bill={selectedBillForPayment}
                onBack={handleBackToApList}
                onConfirm={handleConfirmPayment}
              />
            )
          ) : (
            selectedBillForDetails && (
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <h2>Bill Payment Details</h2>
                  <div className={styles.apActions}>
                    <button type="button" className={styles.apOutlineButton} onClick={handlePrintBillDetails}>
                      Print
                    </button>
                    <button type="button" className={styles.apOutlineButton} onClick={handleDownloadBillDetails}>
                      Download
                    </button>
                    <button type="button" className={styles.apOutlineButton} onClick={handleBackToApList}>
                      Back to List
                    </button>
                  </div>
                </div>
                <div className={styles.billDetailsCard}>
                  <div className={styles.billDetailsGrid}>
                    <div>
                      <span className={styles.billDetailsLabel}>Vendor</span>
                      <p className={styles.billDetailsValue}>{selectedBillForDetails.vendor}</p>
                    </div>
                    <div>
                      <span className={styles.billDetailsLabel}>Invoice #</span>
                      <p className={styles.billDetailsValue}>{selectedBillForDetails.invoice}</p>
                    </div>
                    <div>
                      <span className={styles.billDetailsLabel}>Amount</span>
                      <p className={styles.billDetailsValue}>{selectedBillForDetails.amount}</p>
                    </div>
                    <div>
                      <span className={styles.billDetailsLabel}>Status</span>
                      <p className={styles.billDetailsValue}>{selectedBillForDetails.status}</p>
                    </div>
                  </div>

                  <div className={styles.billPaymentsHeader}>
                    <h3>Transactions</h3>
                  </div>
                  <div className={styles.billPaymentsList}>
                    {(selectedBillForDetails?.raw?.payments ?? []).length > 0 ? (
                      selectedBillForDetails.raw.payments.map((payment: any, index: number) => (
                        <div key={`payment-${index}`} className={styles.billPaymentRow}>
                          <div>
                            <span className={styles.billDetailsLabel}>Date</span>
                            <p className={styles.billDetailsValue}>{formatShortDate(payment?.date)}</p>
                          </div>
                          <div>
                            <span className={styles.billDetailsLabel}>Method</span>
                            <p className={styles.billDetailsValue}>{payment?.method || "-"}</p>
                          </div>
                          <div>
                            <span className={styles.billDetailsLabel}>Reference</span>
                            <p className={styles.billDetailsValue}>{payment?.reference || "-"}</p>
                          </div>
                          <div>
                            <span className={styles.billDetailsLabel}>Account</span>
                            <p className={styles.billDetailsValue}>
                              {selectedBillForDetails?.raw?.bankAccountId || selectedBillForDetails?.raw?.quickbooksAccountId || "-"}
                            </p>
                          </div>
                          <div>
                            <span className={styles.billDetailsLabel}>Amount</span>
                            <p className={styles.billDetailsValue}>{formatCurrency(Number(payment?.amount ?? 0))}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className={styles.billPaymentEmpty}>No payment transactions available.</div>
                    )}
                  </div>
                </div>
              </section>
            )
          )}
        </div>
      )}
      {activeTab === "ar" && permission['accountRecievables'] && (
        <div className={styles.tabPanel}>
          {isTabTransitionLoading || isArLoading ? (
            <AccountReceivablesSkeleton />
          ) : arView === "list" ? (
            <>
              <div className={styles.arMetricsGrid}>
                {arSummaryCards.map((card) => (
                  <div
                    className={`${styles.arMetricCard} ${card.bg ? styles[card.bg] : ""}`}
                    key={card.label}
                  >
                    <div className={styles.arMetricLabel}>{card.label}</div>
                    <div className={styles.arMetricValue}>{card.value}</div>
                    <div className={`${styles.arMetricSub} ${card.subTone ? styles[card.subTone] : ""}`}>{card.subtext}</div>
                  </div>
                ))}
              </div>

              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <div className={styles.sectionTitleWithButton}>
                    <h2>Open Invoices</h2>
                    <button
                      type="button"
                      className={styles.createInvoiceBtn}
                      onClick={() => setArView("create")}
                    >
                      + Create Invoice
                    </button>
                  </div>
                  <div className={styles.arFilterTabs}>
                    <button
                      type="button"
                      className={`${styles.arFilterTab} ${arFilter === "active" ? styles.arFilterTabActive : ""}`}
                      onClick={() => setArFilter("active")}
                    >
                      Active ({arCounts.active})
                    </button>
                    <button
                      type="button"
                      className={`${styles.arFilterTab} ${arFilter === "current" ? styles.arFilterTabActive : ""}`}
                      onClick={() => setArFilter("current")}
                    >
                      Current ({arCounts.current})
                    </button>
                    <button
                      type="button"
                      className={`${styles.arFilterTab} ${arFilter === "overdue" ? styles.arFilterTabActive : ""}`}
                      onClick={() => setArFilter("overdue")}
                    >
                      Overdue ({arCounts.overdue})
                    </button>
                  </div>
                </div>

                <div className={styles.arTableCard}>
                  <div className={styles.arHeaderRow}>
                    <span>Customer</span>
                    <span>Invoice #</span>
                    <span>Days</span>
                    <span>Amount</span>
                    <span>Collection Status</span>
                  </div>

                  <div className={styles.arRows}>
                    {arFilteredInvoices.map((inv) => {
                      const initials = inv.customer
                        .split(" ")
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("");

                      return (
                        <div
                          key={inv.invoice}
                          className={`${styles.arRow} ${inv.rowTone ? styles[inv.rowTone] : ""}`}
                        >
                          <div className={styles.arCustomerCell}>
                            <span className={styles.avatar}>{initials}</span>
                            <div className={styles.arCustomerText}>
                              <span className={styles.arCustomerName}>{inv.customer}</span>
                              <span className={styles.arCustomerSub}>{inv.description}</span>
                            </div>
                          </div>

                          <div className={styles.arInvoiceCell}>
                            <span className={styles.primaryText}>{inv.invoice}</span>
                          </div>

                          <div className={styles.arDaysCell}>
                            <span className={styles.primaryText}>{inv.daysValue}</span>
                            <span className={`${styles.metaText} ${styles[inv.statusTone]}`}>{inv.daysMeta}</span>
                          </div>

                          <div className={styles.arAmountCell}>
                            <span className={styles.primaryText}>{inv.amount}</span>
                          </div>

                          <div className={styles.arStatusCell}>
                            <span className={`${styles.arStatusText} ${styles[inv.statusTone]}`}>{inv.status}</span>
                            <div className={styles.arStatusActions}>
                              {inv.secondaryCta && (
                                <button
                                  type="button"
                                  className={inv.statusTone === "warning" ? styles.arOutlineButtonWarning : styles.arOutlineButton}
                                  onClick={() => handleViewInvoice(inv)}
                                >
                                  {inv.secondaryCta}
                                </button>
                              )}
                              {inv.primaryCta && (
                                <button
                                  type="button"
                                  className={inv.statusTone === "danger" ? styles.arSolidDanger : styles.arSolidWarning}
                                  onClick={() => handleCall(inv)}
                                >
                                  {inv.primaryCta}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </>
          ) : null}

          {!isArLoading && arView === "create" && (
            <CreateInvoiceForm onBack={handleBackToList} onSave={handleCreateInvoice} />
          )}

          {!isArLoading && arView === "detail" && selectedInvoice && (
            <InvoiceDetailView
              invoiceId={selectedInvoice}
              onBack={handleBackToList}
              onCallCustomer={handleCallCustomer}
              onSendFinalNotice={handleSendFinalNotice}
              onMarkAsPaid={handleMarkInvoiceAsPaid}
              onWriteOff={handleWriteOffInvoice}
              invoiceData={selectedInvoiceData}
            />
          )}

          {!isArLoading && arView === "call" && selectedInvoiceData && (
            // <CallCustomer 
            //   invoiceData={selectedInvoiceData}
            //   onBack={() => setArView("detail")}
            //   onCallComplete={(notes) => {
            //     console.log("Call notes:", notes);
            //     // You can save call notes here
            //   }}
            // />
            <CallCustomerRobiFinancial check={false} setCheck={() => { }} onBack={() => setArView("detail")} />
          )}

          {!isArLoading && arView === "finalNotice" && selectedInvoiceData && (
            // <SendFinalNotice 
            //   invoiceData={selectedInvoiceData}
            //   onBack={() => setArView("detail")}
            //   onSend={(data) => {
            //     console.log("Sending final notice:", data);
            //     // You can send email here
            //   }}
            // />
            <FinancialEmailTab onBack={() => setArView("detail")} />
          )}
        </div>
      )}

      {activeTab === "br" && permission['bankReconciliation'] && (
        <div className={styles.tabPanel}>
          {isTabTransitionLoading || isBrLoading ? (
            <BankReconciliationSkeleton />
          ) : (
            <>
          <div className={styles.cardsGrid}>
            {brStats.map((card) => (
              <div className={styles.card} key={card.label}>
                <div className={styles.cardValue}>{card.value}</div>
                <div className={styles.cardLabel}>{card.label}</div>
              </div>
            ))}
          </div>

          <div className={styles.splitGrid}>
            <section className={styles.brTableCard}>
              <div className={styles.brHeaderRow}>
                <span>Date</span>
                <span>Description</span>
                <span>Amount</span>
                <span>Action</span>
              </div>
              <div className={styles.brRows}>
                {filteredUnmatchedTransactions.map((row) => (
                  <div className={styles.brRow} key={`${row.date}-${row.description}`}>
                    <span className={styles.brCell}>{row.date}</span>
                    <span className={styles.brCell}>{row.description}</span>
                    <span
                      className={`${styles.brAmount} ${row.amount.startsWith("-") ? styles.amountNegative : styles.amountPositive
                        }`}
                    >
                      {row.amount}
                    </span>
                    <div className={styles.brActions}>
                      <button type="button" className={styles.brGhostButton} onClick={() => handleFindMatch(row)}>View</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.brTableCard}>
              <div className={styles.brHeaderRow}>
                <span>QBO Entry</span>
                <span>Date</span>
                <span>Amount</span>
                <span>Action</span>
              </div>
              <div className={styles.brRows}>
                {filteredMatchedTransactions.map((row) => (
                  <div className={styles.brRow} key={`${row.entry}-${row.date}`}>
                    <span className={styles.brCell}>{row.entry}</span>
                    <span className={styles.brCell}>{row.date}</span>
                    <span
                      className={`${styles.brAmount} ${row.amount.startsWith("-") ? styles.amountNegative : styles.amountPositive
                        }`}
                    >
                      {row.amount}
                    </span>
                    <div className={styles.brActions}>
                      <button type="button" className={styles.brGhostButton} onClick={() => handleReview(row)}>View</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className={styles.sectionCard}>
            <div className={styles.filterBar}>
              <div className={styles.filterRow}>
                <input
                  className={styles.filterInput}
                  placeholder="mm/dd/yyyy"
                  type="date"
                  value={brStartDate}
                  onChange={(event) => setBrStartDate(event.target.value)}
                />
                <input
                  className={styles.filterInput}
                  placeholder="mm/dd/yyyy"
                  type="date"
                  value={brEndDate}
                  onChange={(event) => setBrEndDate(event.target.value)}
                />
                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={() => {
                    setAppliedBrStartDate(brStartDate);
                    setAppliedBrEndDate(brEndDate);
                  }}
                >
                  Submit
                </button>
              </div>

              {/* <select className={styles.filterInput} defaultValue="all">
                <option value="all">All Facilities</option>
                <option value="north">North Facility</option>
                <option value="south">South Facility</option>
              </select> */}
              {/* <input className={styles.filterInput} placeholder="Exam Group" /> */}
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>Matching Results</h2>
            </div>
            <div className={styles.brTableCard}>
              <div className={`${styles.brHeaderRow} ${styles.brHeaderRowWide}`}>
                <span>Bank Transaction</span>
                <span>QBO Entry</span>
                <span>Amount</span>
                <span>Status</span>
                <span>Action</span>
              </div>
              <div className={styles.brRows}>
                {matchingResults.map((row) => (
                  <div className={`${styles.brRow} ${styles.brRowWide}`} key={`${row.bank}-${row.amount}`}>
                    <span className={styles.brCell}>{row.bank}</span>
                    <span className={styles.brCell}>{row.qbo}</span>
                    <span
                      className={`${styles.brAmount} ${row.amount.startsWith("-") ? styles.amountNegative : styles.amountPositive
                        }`}
                    >
                      {row.amount}
                    </span>

                    <span className={`${styles.statusChip} ${styles[row.statusTone]}`}>{row.status}</span>
                    <div className={styles.brActions}>
                      {row.action === "Find Match" ? (
                        <button
                          type="button"
                          className={row.statusTone === "danger" ? styles.brDangerButton : styles.apOutlineButton}
                          onClick={() => handleFindMatch(row)}
                        >
                          {row.action}
                        </button>
                      ) : row.action === "Review" ? (
                        <button
                          type="button"
                          className={styles.apSolidButton}
                          onClick={() => handleReview(row)}
                        >
                          {row.action}
                        </button>
                      ) : (
                        <button type="button" className={styles.apSolidButton}>{row.action}</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
            </>
          )}
        </div>
      )}

      {/* Find Match Sidebar */}
      {showFindMatchSidebar && selectedTransactionForMatch && (
        <FindMatchSidebar
          transaction={selectedTransactionForMatch}
          matches={potentialMatches.map((match) => ({
            id: match.id,
            matchType: match.matchType,
            name: match.name,
            description: match.description,
            amount: match.amount,
            date: match.date,
            account: match.account,
            tag: match.matchType === "bill" ? "Bill" : "Invoice",
            tagColor: match.matchType === "bill" ? "yellow" : "blue",
          }))}
          isLoadingMatches={isMatchLoading}
          isSubmittingMatch={isMatchSubmitting}
          onClose={handleCloseFindMatch}
          onSearchMatches={fetchPotentialMatches}
          onConfirmMatch={handleConfirmMatch}
          onCreateNewEntry={handleCreateNewEntry}
          onSplitTransaction={handleSplitTransaction}
        />
      )}

      {/* Review Match Sidebar */}
      {showReviewMatchSidebar && selectedTransactionForMatch && (
        <ReviewMatchSidebar
          transaction={selectedTransactionForMatch}
          matches={potentialMatches.map((match) => ({
            id: match.id,
            matchType: match.matchType,
            name: match.name,
            category: match.category || (match.matchType === "bill" ? "Bill" : "Invoice"),
            date: match.date,
            amount: match.amount,
            confidence: match.confidence || "medium",
          }))}
          isLoadingMatches={isMatchLoading}
          isSubmittingMatch={isMatchSubmitting}
          onClose={handleCloseReviewMatch}
          onSearchMatches={fetchPotentialMatches}
          onConfirmMatch={handleConfirmMatch}
          onCreateNewEntry={handleCreateNewEntry}
          onSkip={handleSkipMatch}
        />
      )}
      </div>
    </div>
  );
};

export default Financial;



