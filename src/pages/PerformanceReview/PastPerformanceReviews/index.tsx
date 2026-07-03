import { useEffect, useMemo } from "react";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";
import { usePastPerformanceReviews } from "src/hooks/form/usePerformanceReview";
import Skeleton from "react-loading-skeleton";

const PastPerformanceReview = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const { isLoading, pastPerformanceReviews, fetchPastByUserId } = usePastPerformanceReviews();

    const userId = id as string | undefined;

    useEffect(() => {
        if (!userId) return;
        fetchPastByUserId(userId);
    }, [fetchPastByUserId, userId]);

    const formatTemplateLabel = (templateIdentifier?: string) => {
        if (!templateIdentifier) return "-";
        const last = templateIdentifier.split(".").pop() || templateIdentifier;
        const words = last
            .replace(/[_-]/g, " ")
            .replace(/\s+/g, " ")
            .trim()
            .split(" ");
        return words.map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w)).join(" ");
    };

    const tableRows = useMemo(() => {
        return pastPerformanceReviews.map((r) => {
            const createdAt = r?.createdAt || r?.updatedAt;
            const from = r?.reviewPeriodFrom;
            const to = r?.reviewPeriodTo;
            return {
                _id: r?._id,
                date: createdAt ? moment(createdAt).format("MMM DD, YYYY") : "-",
                period: from && to ? `${moment(from).format("MM/DD/YYYY")} to ${moment(to).format("MM/DD/YYYY")}` : "-",
                form: formatTemplateLabel(r?.templateIdentifier),
            };
        });
    }, [pastPerformanceReviews]);

    return (
        <>
            <Heading label="Past Performance Reviews" variant="heading1" customClasses="f20  my-2" />
            <div className={Styles.TableMainWrapper}>
                <table>
                    <thead className={Styles.TableHead}>
                        <tr>
                            <th>
                                <Heading
                                    label={"Date"}
                                    variant="heading4"
                                    className="graphik-reg-i c-gray"
                                />
                            </th>
                            <th>
                                <Heading
                                    label={"Review Period"}
                                    variant="heading4"
                                    className="graphik-reg-i c-gray"
                                />
                            </th>
                            <th>
                                <Heading
                                    label={"Form"}
                                    variant="heading4"
                                    className="graphik-reg-i c-gray"
                                />
                            </th>
                            <th>
                                <Heading
                                    label={"Score and Notes"}
                                    variant="heading4"
                                    className="graphik-reg-i c-gray"
                                />
                            </th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            Array.from({ length: 4 }).map((_, idx) => (
                                <tr key={`skeleton-${idx}`}>
                                    <td><Skeleton height={16} width={120} /></td>
                                    <td><Skeleton height={16} width={180} /></td>
                                    <td><Skeleton height={16} width={140} /></td>
                                    <td><Skeleton height={16} width={60} /></td>
                                    <td></td>
                                </tr>
                            ))
                        ) : tableRows.length === 0 ? (
                            <tr>
                                <td colSpan={5}>
                                    <Heading label="No past performance reviews found." variant="heading4" customClasses="graphik-reg c-gray text-center" />
                                </td>
                            </tr>
                        ) : (
                            tableRows.map((row, index) => (
                                <tr key={row._id ?? index}>
                                    <td>
                                        <Heading label={row.date} variant="heading4" customClasses="f20 graphik-reg" />
                                    </td>
                                    <td>
                                        <Heading label={row.period} variant="heading4" customClasses="f20 graphik-reg" />
                                    </td>
                                    <td>
                                        <Heading label={row.form} variant="heading4" customClasses="f20 graphik-reg" />
                                    </td>
                                    <td
                                        className="c-primary"
                                        onClick={() => row._id && navigate(`/performance-review/past-reviews/${id}/${row._id}`)}
                                        style={{ cursor: row._id ? "pointer" : "default" }}
                                    >
                                        <div>
                                            <Heading label="View" variant="heading4" customClasses="f20 graphik-reg c-primary" />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody >
                </table>
            </div >
        </>
    )
}

export default PastPerformanceReview