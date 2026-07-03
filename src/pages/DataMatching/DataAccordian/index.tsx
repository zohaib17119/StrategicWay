// DataAccordion.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Accordion,
  Badge,
  Form,
  Modal,
  Placeholder,
  Spinner,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import { FaChevronDown, FaEdit, FaCheck } from "react-icons/fa";
import dayjs from "dayjs";
import clsx from "clsx";

import { useGds } from "src/hooks/form/useGds";
import Button from "src/components/common/Button";
import PaginationComponent from "src/components/Pagination";
import "./style.css";
import AccordionSkeleton from "src/components/SkeltonLoaders/AccordionSkeleton";

/* ------------------------------------------------------------ */
/*  Types & helpers                                             */
/* ------------------------------------------------------------ */
interface PacsRow {
  _id: string;
  UUID?: string;
  patient_name: string;
  study_date: string;
  facility_name: string;
  exam_desc: string;
  verified: boolean;
  match_per?: number;
  price?: number;
  stat_price?: number;
  patient_id?: string;
  count?: number;
}

interface VendorRow {
  _id: string;
  UUID?: string;
  patient_name: string;
  study_date: string;
  facility_name: string;
  exam_desc: string;
  verified: boolean;
  match_per?: number;
  price?: number;
  stat_price?: number;
  patient_id?: string;
  count?: number;
  pacsData: PacsRow[];
  gdsVerifiedRecord?: {
    _id: string; // vendor that verified
    UUID?: string;
    patient_name: string;
    facility_name: string;
    pacs_id: string;
  }[];
}

const fmt = (d?: string) => (d ? dayjs(d).format("YYYY-MM-DD") : "");

// UUID display with tooltip
const UUIDDisplay: React.FC<{ UUID?: string }> = ({ UUID }) => {
  if (!UUID) return <span>-</span>;
  const shortUUID = UUID.length > 8 ? `${UUID.substring(0, 8)}...` : UUID;
  return (
    <OverlayTrigger
      placement="top"
      overlay={<Tooltip id={`tooltip-${UUID}`}>{UUID}</Tooltip>}
    >
      <span style={{ cursor: "pointer" }}>{shortUUID}</span>
    </OverlayTrigger>
  );
};

/* ---------------- dynamic match% helpers (mirror backend) ---------------- */
const stripSpacesLower = (s?: string) =>
  (s ?? "").replace(/\s+/g, "").toLowerCase();

const containsIgnoreSpaces = (hay?: string, needle?: string) => {
  const H = stripSpacesLower(hay);
  const N = stripSpacesLower(needle);
  if (!H || !N) return false;
  return H.includes(N); // mirrors $regexMatch with vendor as input, pacs as regex
};

const computeLightMatch = (
  vendor: Pick<VendorRow, "exam_desc" | "facility_name">,
  pacs: Pick<PacsRow, "exam_desc" | "facility_name">
) => {
  const examMatch = containsIgnoreSpaces(vendor.exam_desc, pacs.exam_desc)
    ? 1
    : 0;
  const facilityMatch = containsIgnoreSpaces(
    vendor.facility_name,
    pacs.facility_name
  )
    ? 1
    : 0;
  return Math.round(((examMatch + facilityMatch) / 2) * 100); // 0, 50, 100
};

const computeVendorHeaderMatch = (v: VendorRow) => {
  if (!v?.pacsData?.length) return undefined;
  let best = 0;
  for (const p of v.pacsData) best = Math.max(best, computeLightMatch(v, p));
  return best;
};

/* ------------------------------------------------------------ */
/*  Props                                                       */
/* ------------------------------------------------------------ */
interface Props {
  matchPercent: number | null;
  onLimitChange: (n: number) => void;
  onPageChange: (n: number) => void;
  formDataArray?: {
    startDate: string;
    endDate: string;
    facilityName: string;
    vendorId?: string | null;
  };
  verifiedLess100: boolean;
  verifiedData: boolean | null;
  shouldFetch?: boolean;
  onVerificationUpdate?: () => Promise<void>;
}

/* ------------------------------------------------------------ */
/*  Component                                                   */
/* ------------------------------------------------------------ */
const DataAccordion: React.FC<Props> = ({
  matchPercent,
  onLimitChange,
  onPageChange,
  formDataArray,
  verifiedLess100,
  verifiedData,
  shouldFetch = true,
  onVerificationUpdate,
}) => {
  /* ---------- hooks & store ---------- */
  const {
    store: { PatientsDummyData },
    getDummyPatients,
    updatePatientRecords,
  } = useGds();

  /* ---------- local state ------------ */
  const [data, setData] = useState<VendorRow[]>([]);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [verifyLoading, setVerifyLoading] = useState<string | null>(null);
  const [bulkVerifying, setBulkVerifying] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  /* edit modal */
  const [show, setShow] = useState(false);
  const [editVendorId, setEditVendorId] = useState<string | null>(null);
  const [editPacsId, setEditPacsId] = useState<string | null>(null);
  const [editPayload, setEditPayload] = useState<any>({});
  const [saving, setSaving] = useState(false);

  /* verification modal */
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [
    verificationVendor,
    setVerificationVendor,
  ] = useState<VendorRow | null>(null);
  const [
    selectedPacsForVerification,
    setSelectedPacsForVerification,
  ] = useState<PacsRow | null>(null);
  const [verifyingWithSelection, setVerifyingWithSelection] = useState(false);

  const { startDate, endDate, facilityName, vendorId } = formDataArray || {};

  /* ---------------- data fetch ---------------- */
  const runQuery = async (p = page, l = limit) => {
    await getDummyPatients(
      p,
      l,
      matchPercent ?? undefined,
      startDate,
      endDate,
      facilityName,
      verifiedLess100,
      verifiedData ?? undefined,
      vendorId || undefined
    );
  };

  useEffect(() => {
    if (!startDate || !endDate || !shouldFetch) {
      setIsInitialLoad(true);
      return;
    }
    if (isInitialLoad && PatientsDummyData?.data?.data?.length > 0) {
      setIsInitialLoad(false);
      return;
    }
    const fetchData = async () => {
      setLoading(true);
      await runQuery();
      setLoading(false);
      setIsInitialLoad(false);
    };
    fetchData();
  }, [
    page,
    limit,
    matchPercent,
    startDate,
    endDate,
    facilityName,
    verifiedLess100,
    verifiedData,
    shouldFetch,
  ]);

  /* sync local data when store changes */
  useEffect(() => {
    const list = PatientsDummyData?.data?.data;
    if (list) setData(JSON.parse(JSON.stringify(list)));
  }, [PatientsDummyData]);

  /* notify parent */
  useEffect(() => onLimitChange(limit), [limit]);
  useEffect(() => onPageChange(page), [page]);

  /* reset page on filter/limit change */
  useEffect(() => setPage(1), [
    limit,
    search,
    matchPercent,
    startDate,
    endDate,
    facilityName,
  ]);

  /* ------------- memo search ------------- */
  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const t = search.toLowerCase();
    return data.filter((d) =>
      JSON.stringify(d)
        .toLowerCase()
        .includes(t)
    );
  }, [data, search]);

  /* ------------- counts ------------------ */
  const total = PatientsDummyData?.data?.total ?? 0;
  const startR = (page - 1) * limit + 1;
  const endR = Math.min(page * limit, total);

  /* ------------- verify helpers ---------- */
  const verifyVendor = async (v: VendorRow) => {
    setVerifyLoading(v._id);
    try {
      await updatePatientRecords({ ...v, verified: true });
      await runQuery();
      if (onVerificationUpdate) await onVerificationUpdate();
    } finally {
      setVerifyLoading(null);
    }
  };

  const openVerificationModal = (vendor: VendorRow) => {
    setVerificationVendor(vendor);
    setSelectedPacsForVerification(null);
    setShowVerificationModal(true);
  };

  const closeVerificationModal = () => {
    if (verifyingWithSelection) return;
    setShowVerificationModal(false);
    setVerificationVendor(null);
    setSelectedPacsForVerification(null);
  };

  const verifyVendorWithSelectedPacs = async () => {
    if (!verificationVendor) return;
    setVerifyingWithSelection(true);
    try {
      const isZeroPercentMatch =
        !verificationVendor.pacsData ||
        verificationVendor.pacsData.length === 0;
      if (isZeroPercentMatch) {
        await updatePatientRecords({ ...verificationVendor, verified: true });
      } else {
        if (!selectedPacsForVerification) return;
        const updatedPacsData = verificationVendor.pacsData.map((pacs) =>
          pacs._id === selectedPacsForVerification._id
            ? { ...pacs, verified: true }
            : pacs
        );
        await updatePatientRecords({
          ...verificationVendor,
          verified: true,
          pacsData: updatedPacsData,
        });
      }
      await runQuery();
      closeVerificationModal();
      if (onVerificationUpdate) await onVerificationUpdate();
    } finally {
      setVerifyingWithSelection(false);
    }
  };

  const verifyPacs = async (vendor: VendorRow, pacs: PacsRow) => {
    setVerifyLoading(pacs._id);
    try {
      const upd = vendor.pacsData.map((g) =>
        g._id === pacs._id ? { ...g, verified: true } : g
      );
      await updatePatientRecords({ ...vendor, pacsData: upd });
      await runQuery();
      if (onVerificationUpdate) await onVerificationUpdate();
    } finally {
      setVerifyLoading(null);
    }
  };

  const verifyAll = async () => {
    setBulkVerifying(true);
    try {
      const updates = data
        .filter((v) => !v.verified)
        .map((v) => {
          const isZeroPercentMatch = !v.pacsData || v.pacsData.length === 0;
          const hasValidPacsMatch =
            v.pacsData &&
            v.pacsData.length === 1 &&
            v.pacsData.every((g) => computeLightMatch(v, g) !== 0);

          if (isZeroPercentMatch) {
            return { ...v, verified: true };
          } else if (hasValidPacsMatch) {
            return {
              ...v,
              verified: true,
              pacsData: v.pacsData.map((g) => ({ ...g, verified: true })),
            };
          }
          return null;
        })
        .filter(Boolean) as VendorRow[];

      if (updates.length > 0) {
        for (const update of updates) {
          await updatePatientRecords(update);
        }
      }
      await runQuery();
      if (onVerificationUpdate) await onVerificationUpdate();
    } finally {
      setBulkVerifying(false);
    }
  };

  /* ------------- edit helpers ------------ */
  const openEdit = (vendor: VendorRow, pacs?: PacsRow) => {
    setEditVendorId(vendor._id);
    setEditPacsId(pacs ? pacs._id : null);
    setEditPayload(pacs ?? vendor);
    setShow(true);
  };
  const closeModal = () => {
    if (saving) return;
    setShow(false);
    setEditVendorId(null);
    setEditPacsId(null);
    setEditPayload({});
  };

  const copyFromCounterpart = () => {
    if (!editVendorId) return;
    const vendor = data.find((v) => v._id === editVendorId);
    if (!vendor) return;

    if (editPacsId) {
      // PACS -> vendor
      setEditPayload((p: any) => ({
        ...p,
        patient_name: vendor.patient_name ?? p.patient_name,
        UUID: vendor.UUID ?? p.UUID,
        study_date: vendor.study_date ?? p.study_date,
        facility_name: vendor.facility_name ?? p.facility_name,
        exam_desc: vendor.exam_desc ?? p.exam_desc,
        patient_id: vendor.patient_id ?? p.patient_id,
        price: vendor.price ?? p.price,
        stat_price: vendor.stat_price ?? p.stat_price,
      }));
    } else {
      // vendor -> best PACS
      const best = vendor.pacsData?.[0];
      if (best)
        setEditPayload((p: any) => ({
          ...p,
          patient_name: best.patient_name ?? p.patient_name,
          UUID: best.UUID ?? p.UUID,
          study_date: best.study_date ?? p.study_date,
          facility_name: best.facility_name ?? p.facility_name,
          exam_desc: best.exam_desc ?? p.exam_desc,
          patient_id: best.patient_id ?? p.patient_id,
          price: best.price ?? p.price,
          stat_price: best.stat_price ?? p.stat_price,
        }));
    }
  };

  const saveEdit = async () => {
    if (!editVendorId) return;
    setSaving(true);
    try {
      if (editPacsId) {
        const vendor = data.find((v) => v._id === editVendorId);
        if (!vendor) return;
        const pacsData = vendor.pacsData.map((g) =>
          g._id === editPacsId ? { ...editPayload } : g
        );
        await updatePatientRecords({ ...vendor, pacsData });
      } else {
        await updatePatientRecords({ ...editPayload, _id: editVendorId });
      }
      closeModal();
      await runQuery();
    } finally {
      setSaving(false);
    }
  };

  /* ---------- helper: PACS verified elsewhere ---------- */
  const getPossibleElsewhere = (v: VendorRow) =>
    v.pacsData.filter(
      (g) =>
        !g.verified && v.gdsVerifiedRecord?.some((rec) => rec.pacs_id === g._id)
    );

  /* ------------------------------------------------------ */
  /*  Render                                                */
  /* ------------------------------------------------------ */
  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Data</h2>
        <input
          className="form-control shadow-sm"
          style={{ maxWidth: 260 }}
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Toolbar */}
      {startDate && endDate && (
        <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center mb-3">
          <div className="d-flex align-items-center gap-2">
            <span className="fw-medium">Items per page:</span>
            <Form.Select
              size="sm"
              style={{ width: 110 }}
              value={limit}
              onChange={(e) => setLimit(+e.target.value)}
            >
              {[5, 10, 20, 30].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </Form.Select>
          </div>

          {!verifiedData && (
            <Button
              variant="outline-success"
              label="Verify All"
              onClick={verifyAll}
              disabled={bulkVerifying}
              isLoading={bulkVerifying}
            />
          )}
        </div>
      )}

      {/* Count */}
      {startDate && endDate && (
        <div className="text-muted small mb-2">
          {loading ? (
            <Placeholder animation="wave" style={{ width: 120 }} />
          ) : (
            <>
              Records {startR}–{endR} of {total}
            </>
          )}
        </div>
      )}

      {/* Main content */}
      {!startDate || !endDate ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "400px" }}
        >
          <div className="text-center">
            <div className="mb-4">
              <i
                className="fas fa-search"
                style={{ fontSize: "4rem", color: "#6c757d" }}
              ></i>
            </div>
            <h4 className="text-muted mb-3">No Data to Display</h4>
            <p className="text-muted mb-0" style={{ fontSize: "1.1rem" }}>
              Please submit the Data Matching form above to view reconciliation
              results
            </p>
          </div>
        </div>
      ) : loading ? (
        <AccordionSkeleton count={limit} />
      ) : filtered.length === 0 ? (
        <p className="text-center">No data found</p>
      ) : (
        <Accordion
          activeKey={activeKey ?? undefined}
          className="accordion-div mb-4"
        >
          {filtered.map((v, idx) => {
            const editableVendor = !v.verified;
            const elsewhere = getPossibleElsewhere(v);

            const columns = [
              { key: "patient_name", label: "Patient", width: "12%" },
              {
                key: "UUID",
                label: "UUID",
                width: "10%",
                render: (val: any) => <UUIDDisplay UUID={val} />,
              },
              {
                key: "study_date",
                label: "Study Date",
                width: "10%",
                render: (val: any) => fmt(val),
              },
              { key: "facility_name", label: "Facility", width: "12%" },
              { key: "exam_desc", label: "Exam", width: "12%" },
              { key: "patient_id", label: "Patient ID", width: "9%" },
              {
                key: "match_per",
                label: "Match %",
                width: "7%",
                render: (_: any, row: VendorRow) => {
                  const dyn = computeVendorHeaderMatch(row);
                  return dyn ?? row.match_per ?? "-";
                },
              },
              {
                key: "price",
                label: "Price",
                width: "7%",
                render: (val: any) => (val !== undefined ? `$${val}` : "-"),
              },
              {
                key: "stat_price",
                label: "Stat Price",
                width: "7%",
                render: (val: any) => (val !== undefined ? `$${val}` : "-"),
              },
              {
                key: "count",
                label: "Count",
                width: "6%",
              },
              {
                key: "status",
                label: "Status",
                width: "8%",
                render: (_: any, row: any) => (
                  <Badge
                    pill
                    style={{
                      backgroundColor: row.verified ? "#2394ae" : "#233849",
                      fontWeight: "500",
                    }}
                    className="py-1 px-2"
                  >
                    {row.verified ? "Verified" : "Not Verified"}
                  </Badge>
                ),
              },
            ] as const;

            return (
              <Accordion.Item
                key={v._id}
                eventKey={String(idx)}
                className="mb-4 border-0 shadow rounded-4"
              >
                {/* ---------------- Header Row ---------------- */}
                <Accordion.Header
                  onClick={(e) => e.preventDefault()}
                  className="px-0"
                >
                  <div className="w-100 table-responsive">
                    <table className="table table-sm mb-0 bg-white">
                      <thead className="table-light bg-white">
                        <tr>
                          {columns.map((col) => (
                            <th
                              key={col.key as string}
                              style={{
                                width: col.width,
                                minWidth: col.width,
                                maxWidth: col.width,
                                textAlign: "left",
                              }}
                            >
                              {col.label}
                            </th>
                          ))}
                          {editableVendor && (
                            <th className="text-end" style={{ width: "10%" }}>
                              Actions
                            </th>
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          {columns.map((col) => (
                            <td
                              key={col.key as string}
                              style={{
                                width: col.width,
                                minWidth: col.width,
                                maxWidth: col.width,
                              }}
                            >
                              {"render" in col && col.render
                                ? (col as any).render((v as any)[col.key], v)
                                : (v as any)[col.key] ?? "-"}
                            </td>
                          ))}
                          {editableVendor && (
                            <td className="text-end">
                              <FaEdit
                                className="me-3"
                                style={{ cursor: "pointer", color: "#2394ae" }}
                                onClick={() => openEdit(v)}
                              />
                              {verifyLoading === v._id ? (
                                <Spinner size="sm" />
                              ) : (
                                <FaCheck
                                  style={{
                                    cursor: "pointer",
                                    color: "#2394ae",
                                  }}
                                  onClick={() => openVerificationModal(v)}
                                />
                              )}
                            </td>
                          )}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <FaChevronDown
                    className="ms-2"
                    style={{
                      transform:
                        activeKey === String(idx)
                          ? "rotate(180deg)"
                          : undefined,
                      transition: "transform 0.2s",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveKey(
                        activeKey === String(idx) ? null : String(idx)
                      );
                    }}
                  />
                </Accordion.Header>

                {/* ---------------- Body ---------------- */}
                <Accordion.Body className="bg-light">
                  {/* Unverified PACS */}
                  <h6 className="fw-semibold">
                    Unverified PACS – (can be edited)
                  </h6>
                  {v.pacsData.filter((g) => !g.verified).length === 0 ? (
                    <p className="text-muted ms-2">None</p>
                  ) : (
                    <div className="table-responsive mb-4">
                      <table className="table table-sm rounded-lg">
                        <thead className="table-light">
                          <tr>
                            <th>Patient</th>
                            <th>UUID</th>
                            <th>Study Date</th>
                            <th>Facility</th>
                            <th>Exam</th>
                            <th>Patient ID</th>
                            <th>Match&nbsp;%</th>
                            <th>Status</th>
                            <th className="text-end">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {v.pacsData
                            .filter((g) => !g.verified)
                            .map((g) => (
                              <tr
                                key={g._id}
                                className={clsx({
                                  "opacity-50": verifyLoading === g._id,
                                })}
                              >
                                <td>{g.patient_name}</td>
                                <td>
                                  <UUIDDisplay UUID={g.UUID} />
                                </td>
                                <td>{fmt(g.study_date)}</td>
                                <td>{g.facility_name}</td>
                                <td>{g.exam_desc}</td>
                                <td>{g.patient_id ?? "-"}</td>
                                <td>{computeLightMatch(v, g)}</td>
                                <td>
                                  <Badge
                                    pill
                                    bg="secondary"
                                    style={{ fontWeight: "500" }}
                                    className="py-1 px-2"
                                  >
                                    Not Verified
                                  </Badge>
                                </td>
                                <td className="text-end" style={{ width: 100 }}>
                                  <FaEdit
                                    className="me-3"
                                    style={{
                                      cursor: "pointer",
                                      color: "#2394ae",
                                    }}
                                    onClick={() => openEdit(v, g)}
                                  />
                                  {verifyLoading === g._id ? (
                                    <Spinner size="sm" />
                                  ) : (
                                    <FaCheck
                                      style={{
                                        cursor: "pointer",
                                        color: "#2394ae",
                                      }}
                                      onClick={() => verifyPacs(v, g)}
                                    />
                                  )}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Verified PACS */}
                  <h6 className="fw-semibold">Verified PACS</h6>
                  {v.pacsData.filter((g) => g.verified).length === 0 ? (
                    <p className="text-muted ms-2">None</p>
                  ) : (
                    <div className="table-responsive mb-4">
                      <table className="table table-sm">
                        <thead className="table-light">
                          <tr>
                            <th>Patient</th>
                            <th>UUID</th>
                            <th>Study Date</th>
                            <th>Facility</th>
                            <th>Exam</th>
                            <th>Patient ID</th>
                            <th>Match&nbsp;%</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {v.pacsData
                            .filter((g) => g.verified)
                            .map((g) => (
                              <tr key={g._id}>
                                <td>{g.patient_name}</td>
                                <td>
                                  <UUIDDisplay UUID={g.UUID} />
                                </td>
                                <td>{fmt(g.study_date)}</td>
                                <td>{g.facility_name}</td>
                                <td>{g.exam_desc}</td>
                                <td>{g.patient_id ?? "-"}</td>
                                <td>{computeLightMatch(v, g)}</td>
                                <td>
                                  <Badge
                                    pill
                                    className="py-1 px-2"
                                    style={{
                                      fontWeight: "500",
                                      backgroundColor: "#2394ae",
                                    }}
                                  >
                                    Verified
                                  </Badge>
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Possible Verified Elsewhere */}
                  {elsewhere.length > 0 && (
                    <>
                      <h6 className="fw-semibold">
                        Possible Verified Pacs With Another Vendor
                      </h6>
                      <div className="table-responsive mb-4">
                        <table className="table table-sm">
                          <thead className="table-light">
                            <tr>
                              <th>Patient</th>
                              <th>UUID</th>
                              <th>Study Date</th>
                              <th>Facility</th>
                              <th>Exam</th>
                              <th>Patient ID</th>
                              <th>Match&nbsp;%</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {elsewhere.map((g) => (
                              <tr key={g._id}>
                                <td>{g.patient_name}</td>
                                <td>
                                  <UUIDDisplay UUID={g.UUID} />
                                </td>
                                <td>{fmt(g.study_date)}</td>
                                <td>{g.facility_name}</td>
                                <td>{g.exam_desc}</td>
                                <td>{g.patient_id ?? "-"}</td>
                                <td>{computeLightMatch(v, g)}</td>
                                <td>
                                  <Badge pill bg="warning" text="dark">
                                    Verified Elsewhere
                                  </Badge>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}

                  {/* Verified Vendor Records */}
                  {v.gdsVerifiedRecord?.length ? (
                    <>
                      <h6 className="fw-semibold">Verified Vendor Records</h6>
                      <div className="table-responsive mb-4">
                        <table className="table table-sm">
                          <thead className="table-light">
                            <tr>
                              <th>Vendor ID</th>
                              <th>UUID</th>
                              <th>Patient</th>
                              <th>Facility</th>
                              <th>PACS ID</th>
                            </tr>
                          </thead>
                          <tbody>
                            {v.gdsVerifiedRecord.map((rec) => (
                              <tr key={rec._id}>
                                <td>{rec._id}</td>
                                <td>
                                  <UUIDDisplay UUID={rec.UUID} />
                                </td>
                                <td>{rec.patient_name}</td>
                                <td>{rec.facility_name}</td>
                                <td>{rec.pacs_id}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  ) : null}
                </Accordion.Body>
              </Accordion.Item>
            );
          })}
        </Accordion>
      )}

      {/* Pagination */}
      {!loading && filtered.length > 0 && startDate && endDate && (
        <div className="d-flex justify-content-center mb-5">
          <PaginationComponent
            currentPage={page}
            setCurrentPage={setPage}
            limit={limit}
            total={total}
          />
        </div>
      )}

      {/* Verification Modal */}
      <Modal
        show={showVerificationModal}
        onHide={closeVerificationModal}
        centered
        size="lg"
        backdrop="static"
      >
        <Modal.Header closeButton={!verifyingWithSelection}>
          <Modal.Title>Verify Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {verificationVendor && (
            <>
              {/* Header Record */}
              <div className="mb-4">
                <h6 className="fw-semibold mb-3">Header Record to Verify</h6>
                <div className="p-3 border rounded bg-light">
                  <div className="row g-2">
                    <div className="col-md-6">
                      <small className="text-muted">Patient Name:</small>
                      <div>{verificationVendor.patient_name}</div>
                    </div>
                    <div className="col-md-6">
                      <small className="text-muted">Study Date:</small>
                      <div>{fmt(verificationVendor.study_date)}</div>
                    </div>
                    <div className="col-md-6">
                      <small className="text-muted">Facility:</small>
                      <div>{verificationVendor.facility_name}</div>
                    </div>
                    <div className="col-md-6">
                      <small className="text-muted">Exam:</small>
                      <div>{verificationVendor.exam_desc}</div>
                    </div>
                    <div className="col-md-6">
                      <small className="text-muted">Price:</small>
                      <div>${verificationVendor.price ?? "-"}</div>
                    </div>
                    <div className="col-md-6">
                      <small className="text-muted">Stat Price:</small>
                      <div>${verificationVendor.stat_price ?? "-"}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Available PACS Records */}
              <div className="mb-4">
                <h6 className="fw-semibold mb-3">
                  Select PACS Record to Verify Against
                </h6>
                {verificationVendor.pacsData.length === 0 ? (
                  <p className="text-muted">
                    No PACS records available for verification.
                  </p>
                ) : (
                  <div
                    className="max-height-300"
                    style={{ maxHeight: "300px", overflowY: "auto" }}
                  >
                    {verificationVendor.pacsData.map((pacs, idx) => (
                      <div
                        key={pacs._id}
                        className={`p-3 border rounded mb-2 cursor-pointer ${
                          selectedPacsForVerification?._id === pacs._id
                            ? "bg-primary bg-opacity-10"
                            : "border-secondary"
                        }`}
                        style={{ cursor: "pointer" }}
                        onClick={() => setSelectedPacsForVerification(pacs)}
                      >
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <span className="fw-semibold">
                            PACS Record {idx + 1} (
                            {computeLightMatch(verificationVendor, pacs)}%
                            match)
                          </span>
                          <div className="d-flex align-items-center gap-2">
                            <Badge
                              pill
                              bg={pacs.verified ? "success" : "secondary"}
                              className="py-1 px-2"
                              style={{ fontWeight: "500" }}
                            >
                              {pacs.verified ? "Verified" : "Not Verified"}
                            </Badge>
                            {selectedPacsForVerification?._id === pacs._id && (
                              <div className="text-white">
                                <i className="fas fa-check-circle"></i> Selected
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="row g-2">
                          <div className="col-md-6">
                            <small className="text-muted">Patient:</small>
                            <div>{pacs.patient_name}</div>
                          </div>
                          <div className="col-md-6">
                            <small className="text-muted">Study Date:</small>
                            <div>{fmt(pacs.study_date)}</div>
                          </div>
                          <div className="col-md-6">
                            <small className="text-muted">Facility:</small>
                            <div>{pacs.facility_name}</div>
                          </div>
                          <div className="col-md-6">
                            <small className="text-muted">Exam:</small>
                            <div>{pacs.exam_desc}</div>
                          </div>
                          <div className="col-md-6">
                            <small className="text-muted">Price:</small>
                            <div>${pacs.price ?? "-"}</div>
                          </div>
                          <div className="col-md-6">
                            <small className="text-muted">Stat Price:</small>
                            <div>${pacs.stat_price ?? "-"}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <div className="d-flex gap-2 w-100 justify-content-between">
            <Button
              variant="secondary"
              label="Cancel"
              onClick={closeVerificationModal}
              disabled={verifyingWithSelection}
            />
            <Button
              variant="primary"
              label={
                verificationVendor &&
                (!verificationVendor.pacsData ||
                  verificationVendor.pacsData.length === 0)
                  ? "Verify Record"
                  : "Verify with Selected Record"
              }
              onClick={verifyVendorWithSelectedPacs}
              disabled={
                verifyingWithSelection ||
                (verificationVendor?.pacsData?.length > 0 &&
                  !selectedPacsForVerification)
              }
              isLoading={verifyingWithSelection}
            />
          </div>
        </Modal.Footer>
      </Modal>

      {/* Edit Modal */}
      <Modal
        show={show}
        onHide={closeModal}
        centered
        size="lg"
        backdrop="static"
      >
        <Modal.Header closeButton={!saving}>
          <Modal.Title>Edit {editPacsId ? "PACS" : "Vendor"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Editable fields */}
          <Form className="row g-3 mb-4">
            {[
              {
                label: "Patient Name",
                key: "patient_name",
                type: "text",
                disabled: true,
              },
              { label: "UUID", key: "UUID", type: "text", disabled: false },
              {
                label: "Study Date",
                key: "study_date",
                type: "date",
                disabled: true,
              },
              { label: "Facility Name", key: "facility_name", type: "text" },
              { label: "Exam Desc", key: "exam_desc", type: "text" },
              { label: "Patient ID", key: "patient_id", type: "text" },
              { label: "Price", key: "price", type: "number" },
              { label: "Stat Price", key: "stat_price", type: "number" },
            ].map((f) => (
              <Form.Group className="col-md-6" key={f.key}>
                <Form.Label>{f.label}</Form.Label>
                <Form.Control
                  type={f.type}
                  value={
                    f.key === "study_date"
                      ? editPayload[f.key]
                        ? dayjs(editPayload[f.key]).format("YYYY-MM-DD")
                        : ""
                      : editPayload[f.key] ?? ""
                  }
                  onChange={(e) =>
                    setEditPayload((p: any) => ({
                      ...p,
                      [f.key]:
                        f.type === "number" && e.target.value === ""
                          ? undefined
                          : e.target.value,
                    }))
                  }
                  disabled={f.disabled}
                  readOnly={f.disabled}
                />
              </Form.Group>
            ))}
          </Form>

          {/* Counterpart (read-only) */}
          <div className="mt-4">
            <h6 className="fw-semibold mb-3">
              {editPacsId ? "Vendor" : "PACS"} Data
            </h6>
            <div className="row g-3">
              {(() => {
                let counterparts: any[] = [];
                if (editPacsId) {
                  const vendor = data.find((v) => v._id === editVendorId);
                  if (vendor) counterparts = [vendor];
                } else {
                  const vendor = data.find((v) => v._id === editVendorId);
                  if (vendor && vendor.pacsData?.length) {
                    counterparts = vendor.pacsData;
                  }
                }
                if (!counterparts.length) {
                  return (
                    <div className="col-12 text-muted">
                      No {editPacsId ? "Vendor" : "PACS"} data available.
                    </div>
                  );
                }
                return counterparts.map((counterpart, idx) => {
                  const vendorSide = editPacsId
                    ? {
                        exam_desc: editPayload.exam_desc,
                        facility_name: editPayload.facility_name,
                      } // editing PACS; vendorSide = edited PACS
                    : {
                        exam_desc: editPayload.exam_desc,
                        facility_name: editPayload.facility_name,
                      }; // editing vendor; vendorSide = edited vendor
                  const pacsSide = editPacsId
                    ? {
                        exam_desc: counterpart.exam_desc,
                        facility_name: counterpart.facility_name,
                      } // counterpart vendor (when editing PACS)
                    : {
                        exam_desc: counterpart.exam_desc,
                        facility_name: counterpart.facility_name,
                      }; // counterpart PACS (when editing vendor)

                  const dynamicMatch = computeLightMatch(
                    editPacsId
                      ? {
                          exam_desc: counterpart.exam_desc,
                          facility_name: counterpart.facility_name,
                        } // vendor (fixed)
                      : vendorSide, // edited vendor
                    editPacsId
                      ? vendorSide // edited PACS
                      : pacsSide // PACS counterpart
                  );

                  return (
                    <div
                      key={counterpart._id || idx}
                      className="col-12 mb-3 p-3 border rounded bg-light"
                    >
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fw-semibold">
                          Match {idx + 1} ({dynamicMatch}%)
                        </span>
                        {!editPacsId && (
                          <Button
                            variant="outline-primary"
                            size="sm"
                            label="Copy to Edit"
                            onClick={() => {
                              setEditPayload((p: any) => ({
                                ...p,
                                patient_name:
                                  counterpart.patient_name ?? p.patient_name,
                                UUID: counterpart.UUID ?? p.UUID,
                                study_date:
                                  counterpart.study_date ?? p.study_date,
                                facility_name:
                                  counterpart.facility_name ?? p.facility_name,
                                exam_desc: counterpart.exam_desc ?? p.exam_desc,
                                patient_id:
                                  counterpart.patient_id ?? p.patient_id,
                                price: counterpart.price ?? p.price,
                                stat_price:
                                  counterpart.stat_price ?? p.stat_price,
                              }));
                            }}
                          />
                        )}
                      </div>
                      <div className="row g-2">
                        {[
                          { label: "Patient Name", key: "patient_name" },
                          { label: "UUID", key: "UUID" },
                          { label: "Study Date", key: "study_date" },
                          { label: "Facility Name", key: "facility_name" },
                          { label: "Exam Desc", key: "exam_desc" },
                          { label: "Patient ID", key: "patient_id" },
                          { label: "Price", key: "price" },
                          { label: "Stat Price", key: "stat_price" },
                        ].map((f) => (
                          <Form.Group className="col-md-6" key={f.key}>
                            <Form.Label>{f.label}</Form.Label>
                            <Form.Control
                              value={
                                f.key === "study_date"
                                  ? counterpart[f.key]
                                    ? dayjs(counterpart[f.key]).format(
                                        "YYYY-MM-DD"
                                      )
                                    : ""
                                  : counterpart[f.key] ?? ""
                              }
                              disabled
                              plaintext
                              readOnly
                              style={{ background: "#f8f9fa" }}
                            />
                          </Form.Group>
                        ))}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-between">
          {editPacsId ? (
            <Button
              variant="outline-secondary"
              label="Copy From Vendor"
              onClick={copyFromCounterpart}
            />
          ) : null}
          <div className="d-flex gap-2">
            <Button
              variant="secondary"
              label="Cancel"
              onClick={closeModal}
              disabled={saving}
            />
            <Button
              variant="primary"
              label="Save"
              onClick={saveEdit}
              disabled={saving}
              isLoading={saving}
            />
          </div>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DataAccordion;
