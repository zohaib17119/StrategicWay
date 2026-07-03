import { useCallback, useEffect, useState } from "react";
import { FiX, FiPlus, FiCalendar } from "react-icons/fi";
import { loadStripe } from "@stripe/stripe-js";
import BookkeepingService from "src/Services/bookkeeping.service";
import styles from "./styles.module.scss";

interface PaymentMethod {
  id: string;
  type: "checking" | "credit" | "savings" | "wire";
  label: string;
  lastFour: string;
  isDefault?: boolean;
  source?: string;
  externalId?: string;
}

interface BillData {
  vendor: string;
  description: string;
  invoice: string;
  dueDate: string;
  amount: string;
  avatarColor?: string;
}

interface MakePaymentViewProps {
  bill: BillData;
  onBack: () => void;
  onConfirm: (paymentData: {
    paymentMethodId: string;
    paymentDate: Date | null;
    isScheduled: boolean;
    memo: string;
    quickbooksAccountId?: string;
  }) => void | Promise<void>;
}

const stripePromise = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string)
  : Promise.resolve(null);

  const MakePaymentView: React.FC<MakePaymentViewProps> = ({
    bill,
    onBack,
    onConfirm,
  }) => {
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("");
    const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
    const [isLoadingMethods, setIsLoadingMethods] = useState(false);
    const [isLinking, setIsLinking] = useState(false);
    const [isScheduled, setIsScheduled] = useState(false);
    const [scheduledDate, setScheduledDate] = useState<string>("");
    const [scheduleError, setScheduleError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [memo, setMemo] = useState("");
    const maxMemoLength = 200;
    
    console.log("VITE_STRIPE_PUBLISHABLE_KEY", import.meta?.env?.VITE_STRIPE_PUBLISHABLE_KEY);

  const getVendorInitials = (name: string) => {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  const handlePayToday = () => {
    setIsScheduled(false);
    setScheduledDate("");
    setScheduleError("");
  };

  const handleSchedulePayment = () => {
    setIsScheduled(true);
  };

  const loadPaymentMethods = useCallback(async () => {
    setIsLoadingMethods(true);
    try {
      const response = await BookkeepingService.listBankAccounts({ source: "stripe" });
      const accounts = response.data?.data ?? [];
      const methods = accounts.map((account: any) => {
        const rawType = account.accountType || "checking";
        const type = ["checking", "savings", "credit"].includes(rawType) ? rawType : "wire";
        return {
          id: account._id,
          type,
          label: account.name || "Bank Account",
          lastFour: account.accountNumberLast4 || "----",
          isDefault: account.status === "active",
          source: account.source,
          externalId: account.externalId,
        } as PaymentMethod;
      });
      setPaymentMethods(methods);
      setSelectedPaymentMethod((prev) => prev || methods[0]?.id || "");
    } finally {
      setIsLoadingMethods(false);
    }
  }, []);

  useEffect(() => {
    loadPaymentMethods();
  }, [loadPaymentMethods]);

  const handleAddPaymentMethod = async () => {
    if (!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY) {
      console.error("VITE_STRIPE_PUBLISHABLE_KEY is missing");
      return;
    }

    setIsLinking(true);
    try {
      const response = await BookkeepingService.createStripeBankSession();
      const clientSecret = response.data?.data?.clientSecret;
      if (!clientSecret) {
        console.error("Missing Stripe client secret");
        return;
      }

      const stripe = await stripePromise;
      if (!stripe) {
        console.error("Stripe failed to load");
        return;
      }

      const result: any = await (stripe as any).collectFinancialConnectionsAccounts({ clientSecret });
      if (result?.error) {
        console.error("Stripe link error", result.error);
        return;
      }

      const session = result?.financialConnectionsSession;
      const accountId =
        session?.accounts?.[0]?.id ||
        session?.accounts?.data?.[0]?.id ||
        result?.financial_connections_account?.id;

      if (accountId) {
        await BookkeepingService.attachStripeBankAccount({ accountId });
        await loadPaymentMethods();
      }
    } finally {
      setIsLinking(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (isScheduled && !scheduledDate) {
      setScheduleError("Please select a date for scheduled payment.");
      return;
    }
    setScheduleError("");
    const selectedMethod = paymentMethods.find((method) => method.id === selectedPaymentMethod);
    const fallbackQuickbooksAccount = paymentMethods.find((method) => method.source === "quickbooks")?.externalId;
    setIsSubmitting(true);
    try {
      await onConfirm({
        paymentMethodId: selectedMethod?.externalId || selectedMethod?.id || selectedPaymentMethod,
        paymentDate: isScheduled && scheduledDate ? new Date(scheduledDate) : null,
        isScheduled,
        memo,
        quickbooksAccountId: selectedMethod?.source === "quickbooks"
          ? selectedMethod.externalId
          : fallbackQuickbooksAccount,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatMaskedNumber = (lastFour: string, type: string) => {
    if (type === "wire") return lastFour;
    return `**** **** **** ${lastFour}`;
  };

  return (
    <div className={styles.paymentViewContainer}>
      <div className={styles.viewHeader}>
        <h2>Make Payment</h2>
        <button type="button" className={styles.closeButton} onClick={onBack}>
          <FiX size={20} />
        </button>
      </div>

      <div className={styles.viewContent}>
        <section className={styles.paymentDetailsSection}>
          <h3 className={styles.sectionLabel}>Payment Details</h3>
          <div className={styles.vendorCard}>
            <div className={styles.vendorInfo}>
              <span
                className={styles.vendorAvatar}
                style={{ backgroundColor: bill.avatarColor || "#233849" }}
              >
                {getVendorInitials(bill.vendor)}
              </span>
              <div className={styles.vendorText}>
                <span className={styles.vendorName}>{bill.vendor}</span>
                <span className={styles.vendorDescription}>{bill.description}</span>
              </div>
            </div>
            <div className={styles.invoiceInfo}>
              <span className={styles.invoiceLabel}>Invoice: {bill.invoice}</span>
              <span className={styles.dueLabel}>Due: {bill.dueDate}</span>
            </div>
          </div>
        </section>

        <section className={styles.amountSection}>
          <span className={styles.amountLabel}>Payment Amount</span>
          <span className={styles.amountValue}>{bill.amount}</span>
        </section>

        <section className={styles.methodSection}>
          <h3 className={styles.sectionLabel}>Payment Method</h3>
          <div className={styles.methodGrid}>
            {paymentMethods.length > 0 ? (
              paymentMethods.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  className={`${styles.methodCard} ${
                    selectedPaymentMethod === method.id ? styles.methodCardSelected : ""
                  }`}
                  onClick={() => setSelectedPaymentMethod(method.id)}
                >
                  <div className={styles.methodRadio}>
                    <span
                      className={`${styles.radioOuter} ${
                        selectedPaymentMethod === method.id ? styles.radioSelected : ""
                      }`}
                    >
                      {selectedPaymentMethod === method.id && (
                        <span className={styles.radioInner} />
                      )}
                    </span>
                  </div>
                  <div className={styles.methodDetails}>
                    <span className={styles.methodLabel}>{method.label}</span>
                    <span className={styles.methodNumber}>
                      {formatMaskedNumber(method.lastFour, method.type)}
                    </span>
                  </div>
                </button>
              ))
            ) : (
              <div className={styles.emptyState}>{isLoadingMethods ? "Loading..." : "No data to show"}</div>
            )}
          </div>
          <button
            type="button"
            className={styles.addMethodButton}
            onClick={handleAddPaymentMethod}
            disabled={isLinking}
          >
            <FiPlus size={16} />
            <span>{isLinking ? "Linking..." : "Add Payment Method"}</span>
          </button>
        </section>

        <section className={styles.dateSection}>
          <h3 className={styles.sectionLabel}>Payment Date</h3>
          <div className={styles.dateOptions}>
            <button
              type="button"
              className={`${styles.dateButton} ${!isScheduled ? styles.dateButtonPrimary : styles.dateButtonOutline}`}
              onClick={handlePayToday}
            >
              Pay Today
            </button>
            <button
              type="button"
              className={`${styles.dateButton} ${isScheduled ? styles.dateButtonPrimary : styles.dateButtonOutline}`}
              onClick={handleSchedulePayment}
            >
              <span>Schedule Payment</span>
              <FiCalendar size={16} />
            </button>
          </div>
          {isScheduled && (
            <div className={styles.scheduleDateInput}>
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => {
                  setScheduledDate(e.target.value);
                  if (e.target.value) setScheduleError("");
                }}
                min={new Date().toISOString().split("T")[0]}
                className={styles.dateInput}
              />
            </div>
          )}
          {scheduleError && <span className={styles.scheduleError}>{scheduleError}</span>}
        </section>

        <section className={styles.memoSection}>
          <h3 className={styles.sectionLabel}>Memo (Optional)</h3>
          <textarea
            className={styles.memoInput}
            placeholder="Add a note for this payment..."
            value={memo}
            onChange={(e) => setMemo(e.target.value.slice(0, maxMemoLength))}
            maxLength={maxMemoLength}
          />
          <span className={styles.memoCount}>
            {memo.length}/{maxMemoLength} characters
          </span>
        </section>
      </div>

      <div className={styles.viewFooter}>
        <button type="button" className={styles.cancelButton} onClick={onBack}>
          Cancel
        </button>
        <button
          type="button"
          className={styles.confirmButton}
          onClick={handleConfirmPayment}
          disabled={!selectedPaymentMethod || isSubmitting}
        >
          {isSubmitting ? (
            <span className={styles.buttonLoader}>
              <span className={styles.spinner} />
              Processing...
            </span>
          ) : (
            "Confirm Payment"
          )}
        </button>
      </div>
    </div>
  );
};

export default MakePaymentView;
