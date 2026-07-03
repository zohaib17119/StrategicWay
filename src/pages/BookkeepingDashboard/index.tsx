import { useCallback, useEffect, useMemo, useState } from "react";
import BookkeepingService from "src/Services/bookkeeping.service";
import styles from "./styles.module.scss";

const fallbackKpiCards = [
  { label: "Revenue Target", value: "$142K", icon: "RT" },
  { label: "Revenue Generated", value: "$124K", icon: "RG" },
  { label: "Cash Collected", value: "$98K", icon: "CC" },
  { label: "Cash Balance", value: "$847K", icon: "CB" },
];

const fallbackRevenuePerformance = {
  generated: 124000,
  target: 142000,
  percentOfTarget: 87,
  periodLabel: "January 2026",
};

const fallbackKpiTrends = [
  { label: "Profit Margin", value: 72 },
  { label: "Collection Rate", value: 64 },
  { label: "Revenue Growth", value: 58 },
  { label: "Expense Growth", value: 42 },
  { label: "Cash Coverage", value: 75 },
  { label: "Match Rate", value: 88 },
];

const fallbackSummaryTiles = [
  { label: "Burn Rate", value: "$62K", delta: "8% from last month", tone: "danger" },
  { label: "Runway", value: "13.6 mo", delta: "0.4 mo from last month", tone: "positive" },
  { label: "Gross Margin", value: "68%", delta: "3 pts from last month", tone: "positive" },
  { label: "Net Margin", value: "8%", delta: "2 pts from target", tone: "danger" },
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const formatCurrency = (value: number) => currencyFormatter.format(Number.isFinite(value) ? value : 0);
const clampPercent = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

const BookkeepingDashboard = () => {
  const [overview, setOverview] = useState<any | null>(null);
  const [reconciliation, setReconciliation] = useState<any | null>(null);
  const [financialDashboard, setFinancialDashboard] = useState<any | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isSwitchOpen, setIsSwitchOpen] = useState(false);
  const [selectedDashboard, setSelectedDashboard] = useState("Financial Dashboard");

  const dashboardOptions = [
    "Financial Dashboard",
    "Employer NPS",
    "Customer NPS",
    "Sports IQ",
    "RCM Dashboard",
  ];

  const fetchFinancialDashboard = useCallback(async () => {
    const response = await BookkeepingService.getFinancialDashboard();
    setFinancialDashboard(response?.data?.data ?? null);
  }, []);

  useEffect(() => {
    let isActive = true;
    const loadData = async () => {
      const results = await Promise.allSettled([
        BookkeepingService.getOverview(),
        BookkeepingService.getReconciliationSummary(),
        BookkeepingService.getFinancialDashboard(),
      ]);

      if (!isActive) return;
      const [overviewRes, reconciliationRes, financialRes] = results;

      if (overviewRes.status === "fulfilled") {
        setOverview(overviewRes.value?.data?.data ?? null);
      }
      if (reconciliationRes.status === "fulfilled") {
        setReconciliation(reconciliationRes.value?.data?.data ?? null);
      }
      if (financialRes.status === "fulfilled") {
        setFinancialDashboard(financialRes.value?.data?.data ?? null);
      }
    };

    loadData();
    return () => {
      isActive = false;
    };
  }, []);

  const handleDashboardSwitch = async (nextDashboard: string) => {
    setSelectedDashboard(nextDashboard);
    setIsSwitchOpen(false);

    if (nextDashboard === "Financial Dashboard") {
      await fetchFinancialDashboard();
    }
  };

  const kpiCards = useMemo(() => {
    if (financialDashboard?.kpiCards?.length) {
      return financialDashboard.kpiCards.map((card: any) => {
        const numericValue = Number(card?.value ?? 0);
        const formatted = card?.label?.toLowerCase?.().includes("cash")
          || card?.label?.toLowerCase?.().includes("revenue")
          || card?.label?.toLowerCase?.().includes("balance")
          ? formatCurrency(numericValue)
          : String(card?.value ?? "-");
        return {
          label: card?.label ?? "Metric",
          value: formatted,
          icon: card?.icon ?? "RT",
        };
      });
    }
    if (!overview?.cards) return fallbackKpiCards;
    return [
      { label: "Cash in Bank", value: formatCurrency(overview.cards.cashInBank ?? 0), icon: "CB" },
      { label: "Revenue MTD", value: formatCurrency(overview.cards.revenueMTD ?? 0), icon: "RG" },
      { label: "Profit MTD", value: formatCurrency(overview.cards.profitMTD ?? 0), icon: "RT" },
      { label: "Needs Attention", value: String(overview.cards.needsAttention ?? 0), icon: "CC" },
    ];
  }, [financialDashboard, overview]);

  const summaryTiles = useMemo(() => {
    if (financialDashboard?.summaryTiles?.length) {
      return financialDashboard.summaryTiles.map((tile: any) => {
        const rawValue = Number(tile?.value ?? 0);
        const label = tile?.label ?? "Metric";
        const isCurrency = ["burn rate"].includes(label.toLowerCase());
        const isPercent = label.toLowerCase().includes("margin");
        const value = isCurrency
          ? formatCurrency(rawValue)
          : isPercent
            ? `${Math.round(rawValue)}%`
            : label.toLowerCase().includes("runway")
              ? `${rawValue.toFixed(1)} mo`
              : String(tile?.value ?? "-");
        return {
          label,
          value,
          delta: tile?.delta ?? "",
          tone: tile?.tone ?? "neutral",
        };
      });
    }
    if (!reconciliation) return fallbackSummaryTiles;
    return [
      { label: "Discrepancies", value: String(reconciliation.discrepancies ?? 0), delta: "Unmatched items", tone: "danger" },
      { label: "Match Rate", value: `${reconciliation.matchRate ?? 0}%`, delta: "Matched bank records", tone: "positive" },
      { label: "Matched", value: String(reconciliation.matched ?? 0), delta: "Cleared transactions", tone: "positive" },
      { label: "Unmatched", value: String(reconciliation.unmatched ?? 0), delta: "Needs review", tone: "danger" },
    ];
  }, [financialDashboard, reconciliation]);

  const revenuePerformance = useMemo(() => {
    if (!financialDashboard?.revenuePerformance) return fallbackRevenuePerformance;
    return {
      generated: Number(financialDashboard.revenuePerformance.generated ?? 0),
      target: Number(financialDashboard.revenuePerformance.target ?? 0),
      percentOfTarget: Number(financialDashboard.revenuePerformance.percentOfTarget ?? 0),
      periodLabel: financialDashboard.period?.label || fallbackRevenuePerformance.periodLabel,
    };
  }, [financialDashboard]);

  const kpiTrends = useMemo(() => {
    if (!financialDashboard?.kpiTrends?.length) return fallbackKpiTrends;
    return financialDashboard.kpiTrends
      .slice(0, 6)
      .map((trend: any) => ({
        label: trend?.label || "Metric",
        value: clampPercent(Number(trend?.value ?? 0)),
      }));
  }, [financialDashboard]);

  const resolvedPercentOfTarget = useMemo(() => {
    const provided = Number(revenuePerformance.percentOfTarget ?? 0);
    if (Number.isFinite(provided) && provided > 0) return clampPercent(provided);
    if (revenuePerformance.target > 0) {
      return clampPercent((revenuePerformance.generated / revenuePerformance.target) * 100);
    }
    return 0;
  }, [revenuePerformance]);

  const donutStyle = useMemo(() => {
    const degrees = Math.round((resolvedPercentOfTarget / 100) * 360);
    return {
      background: `conic-gradient(#1a7f9a 0 ${degrees}deg, #e6f1f4 ${degrees}deg 360deg)`,
    };
  }, [resolvedPercentOfTarget]);

  const kpiChart = useMemo(() => {
    const chartWidth = 420;
    const chartHeight = 160;
    const paddingX = 10;
    const paddingY = 20;
    const usableWidth = chartWidth - paddingX * 2;
    const usableHeight = chartHeight - paddingY * 2;
    const values = kpiTrends.map((trend) => clampPercent(Number(trend.value ?? 0)));
    if (!values.length) {
      return { points: "", coords: [] as Array<{ x: number; y: number }> };
    }

    const coords = values.map((value, index) => {
      const x = values.length === 1
        ? paddingX + usableWidth / 2
        : paddingX + (usableWidth * index) / (values.length - 1);
      const y = chartHeight - paddingY - (value / 100) * usableHeight;
      return { x, y };
    });

    return {
      points: coords.map((coord) => `${coord.x},${coord.y}`).join(" "),
      coords,
    };
  }, [kpiTrends]);

  const resolveDownloadName = (disposition?: string) => {
    if (!disposition) return "";
    const match = disposition.match(/filename\\*?=(?:UTF-8''|")?([^\";]+)"?/i);
    if (!match || !match[1]) return "";
    try {
      return decodeURIComponent(match[1]);
    } catch {
      return match[1];
    }
  };

  const handleExportExcel = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const response = await BookkeepingService.exportFinancialPulse();
      const disposition = response.headers?.["content-disposition"] as string | undefined;
      const fileName = resolveDownloadName(disposition) || `financial_pulse_${new Date().toISOString().split("T")[0]}.xlsx`;
      const contentType = response.headers?.["content-type"] || "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
      const blob = new Blob([response.data], { type: contentType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className={styles.dashboardPage}>
      <header className={styles.pageHeader}>
        <div className={styles.headerRow}>
          <h1>Bookkeeping Dashboard</h1>
          <div className={styles.headerActions}>
            <button
              type="button"
              className={styles.primaryCta}
              onClick={handleExportExcel}
              disabled={isExporting}
            >
              {isExporting ? "Exporting..." : "Download Excel"}
            </button>
          </div>
        </div>
      </header>

      <section className={styles.promptBar}>
        <div className={styles.promptInput}>
          <span className={styles.promptIcon}>*</span>
          <input type="text" placeholder="Ask Robi a specific question about your data (optional)" />
        </div>
        <button type="button" className={styles.primaryCta}>Analyze Data</button>
      </section>

      <section className={styles.kpiRow}>
        <div className={styles.kpiGrid}>
          {kpiCards.map((card) => (
            <div className={styles.kpiCard} key={card.label}>
              <span className={styles.kpiIcon}>{card.icon}</span>
              <div className={styles.kpiCopy}>
                <div className={styles.kpiValue}>{card.value}</div>
                <div className={styles.kpiLabel}>{card.label}</div>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.kpiActions}>
          <div className={styles.switchWrapper}>
            <button
              type="button"
              className={styles.ghostSelect}
              onClick={() => setIsSwitchOpen((prev) => !prev)}
            >
              {selectedDashboard}
              <span className={styles.caret}>v</span>
            </button>
            {isSwitchOpen && (
              <div className={styles.switchMenu}>
                {dashboardOptions.map((option) => (
                  <button
                    type="button"
                    key={option}
                    className={styles.switchItem}
                    onClick={() => handleDashboardSwitch(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="button" className={styles.ghostSelect}>
            Export Dashboard
            <span className={styles.caret}>v</span>
          </button>
        </div>
      </section>

      <section className={styles.mainGrid}>
        <div className={styles.panelCard}>
          <div className={styles.panelHeader}>
            <h2>Revenue Performance</h2>
            <button type="button" className={styles.lightSelect}>{revenuePerformance.periodLabel}</button>
          </div>
          <div className={styles.donutWrap}>
            <div className={styles.donut} style={donutStyle}>
              <div className={styles.donutCenter}>
                <div className={styles.donutValue}>{resolvedPercentOfTarget}%</div>
                <div className={styles.donutSub}>of Target</div>
              </div>
            </div>
            <div className={styles.donutLegend}>
              <div className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.legendPrimary}`} />
                Generated {formatCurrency(revenuePerformance.generated)}
              </div>
              <div className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.legendSecondary}`} />
                Target {formatCurrency(revenuePerformance.target)}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.panelCard}>
          <div className={styles.panelHeader}>
            <h2>Key Performance Indicators</h2>
            <button type="button" className={styles.lightSelect}>All Time</button>
          </div>
          <div className={styles.kpiChart}>
            <svg viewBox="0 0 420 160" className={styles.kpiSvg} aria-hidden="true">
              <polyline
                points={kpiChart.points}
                fill="none"
                stroke="#1a7f9a"
                strokeWidth="3"
              />
              {kpiChart.coords.map((coord, index) => {
                const highlight = index >= kpiChart.coords.length - 2;
                return (
                  <circle
                    key={`${coord.x}-${coord.y}`}
                    cx={coord.x}
                    cy={coord.y}
                    r="4"
                    fill={highlight ? "#f5a41d" : "#1a7f9a"}
                  />
                );
              })}
            </svg>
            <div className={styles.kpiLabels}>
              {kpiTrends.map((trend, index) => (
                <span key={`${trend.label}-${index}`}>{trend.label}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.summaryGrid}>
        {summaryTiles.map((tile) => (
          <div className={styles.summaryCard} key={tile.label}>
            <div className={styles.summaryLabel}>{tile.label}</div>
            <div className={styles.summaryValue}>{tile.value}</div>
            <div className={`${styles.summaryDelta} ${styles[tile.tone]}`}>{tile.delta}</div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default BookkeepingDashboard;
