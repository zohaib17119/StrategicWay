import { useEffect, useMemo, useState } from "react";
import Button from "src/components/common/Button";
import SelectOne from "src/components/common/Form/SelectOne";
import { toast } from "react-toastify";
import {
  fetchInstagramBusinessAccounts,
  fetchInstagramMediaInsights,
  fetchInstagramProfileInsights,
  InstagramBusinessAccountOption,
  InstagramMediaInsightItem,
  InstagramProfileInsightValue,
} from "src/utils/instagramInsightsPermission";
import Styles from "./InstagramInsightsPermissionPanel.module.scss";

interface InstagramInsightsPermissionPanelProps {
  accessToken: string;
  title?: string;
  className?: string;
  autoLoad?: boolean;
  defaultInstagramAccountId?: string;
}

const getFriendlyGraphError = (error: unknown) => {
  const typedError = error as { message?: string };
  return typedError?.message || "Unable to load Instagram insights right now.";
};

const formatNumber = (value: number | string | null | undefined): string => {
  if (typeof value === "number") {
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
  }
  if (typeof value === "string" && value.trim()) {
    return value;
  }
  return "-";
};

const toTitle = (key: string): string => {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const InstagramInsightsPermissionPanel = ({
  accessToken,
  title = "Instagram Insights Studio",
  className = "",
  autoLoad = false,
  defaultInstagramAccountId,
}: InstagramInsightsPermissionPanelProps) => {
  void accessToken;
  const [accountOptions, setAccountOptions] = useState<InstagramBusinessAccountOption[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<InstagramBusinessAccountOption | null>(null);

  const [profileInsights, setProfileInsights] = useState<InstagramProfileInsightValue[]>([]);
  const [mediaInsights, setMediaInsights] = useState<InstagramMediaInsightItem[]>([]);

  const [loadingAccounts, setLoadingAccounts] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingMedia, setLoadingMedia] = useState(false);

  const [lastProfileFetchAt, setLastProfileFetchAt] = useState<string | null>(null);
  const [lastMediaFetchAt, setLastMediaFetchAt] = useState<string | null>(null);

  const [errorMessage, setErrorMessage] = useState<string>("");

  const selectedHandle = selectedAccount?.label || "Not selected";

  const kpiCards = useMemo(() => {
    return profileInsights.filter((item) => item.metric !== "username").slice(0, 8);
  }, [profileInsights]);

  const loadAccounts = async () => {
    try {
      setLoadingAccounts(true);
      setErrorMessage("");

      const accounts = await fetchInstagramBusinessAccounts();
      setAccountOptions(accounts);

      if (!accounts.length) {
        setSelectedAccount(null);
        toast.error("No Instagram business account found for this token.");
        return;
      }

      if (defaultInstagramAccountId) {
        const defaultMatch = accounts.find((acc) => acc.value === defaultInstagramAccountId);
        if (defaultMatch) {
          setSelectedAccount(defaultMatch);
          return;
        }
      }

      setSelectedAccount((prev) => prev || accounts[0]);
    } catch (error: unknown) {
      const msg = getFriendlyGraphError(error);
      setErrorMessage(msg);
      toast.error(msg);
      setAccountOptions([]);
      setSelectedAccount(null);
    } finally {
      setLoadingAccounts(false);
    }
  };

  const loadProfileInsights = async () => {
    if (!selectedAccount?.value) {
      toast.error("Select an Instagram account first.");
      return;
    }

    try {
      setLoadingProfile(true);
      setErrorMessage("");

      const insights = await fetchInstagramProfileInsights(
        selectedAccount.value
      );

      setProfileInsights(insights);
      setLastProfileFetchAt(new Date().toISOString());
    } catch (error: unknown) {
      const msg = getFriendlyGraphError(error);
      setErrorMessage(msg);
      toast.error(msg);
      setProfileInsights([]);
    } finally {
      setLoadingProfile(false);
    }
  };

  const loadMediaInsights = async () => {
    if (!selectedAccount?.value) {
      toast.error("Select an Instagram account first.");
      return;
    }

    try {
      setLoadingMedia(true);
      setErrorMessage("");

      const insights = await fetchInstagramMediaInsights(
        selectedAccount.value,
        undefined,
        undefined,
        6
      );

      setMediaInsights(insights);
      setLastMediaFetchAt(new Date().toISOString());
    } catch (error: unknown) {
      const msg = getFriendlyGraphError(error);
      setErrorMessage(msg);
      toast.error(msg);
      setMediaInsights([]);
    } finally {
      setLoadingMedia(false);
    }
  };

  useEffect(() => {
    if (autoLoad) {
      loadAccounts();
    }
  }, [autoLoad]);

  useEffect(() => {
    if (autoLoad && selectedAccount?.value) {
      loadProfileInsights();
      loadMediaInsights();
    }
  }, [selectedAccount?.value, autoLoad]);

  return (
    <div className={`${Styles.panel} ${className} mt-4`}>
      <div className={Styles.hero}>
        <div className={Styles.heroTop}>
          <div>
            <h3 className={Styles.heroTitle}>{title}</h3>
            <p className={Styles.heroSub}>Track account growth and post performance in one place.</p>
          </div>
          <div className={Styles.handleBadge}>@{selectedHandle}</div>
        </div>

        <div className={Styles.meta}>
          <span className={Styles.metaPill}>
            Profile updated: {lastProfileFetchAt ? new Date(lastProfileFetchAt).toLocaleString() : "Not fetched"}
          </span>
          <span className={Styles.metaPill}>
            Posts updated: {lastMediaFetchAt ? new Date(lastMediaFetchAt).toLocaleString() : "Not fetched"}
          </span>
        </div>
      </div>

      <div className={Styles.body}>
        <div className={Styles.controls}>
          <div className={Styles.controlCard}>
            <p className={Styles.label}>Instagram Account</p>
            <SelectOne
              value={selectedAccount}
              options={accountOptions}
              onChange={(opt) => setSelectedAccount(opt as InstagramBusinessAccountOption)}
              placeholder="Select Instagram business account"
              variant="round"
              noOptionMessage="No Instagram business accounts"
            />
          </div>

          <div className={Styles.controlCard}>
            <p className={Styles.label}>Actions</p>
            <div className={Styles.buttonRow}>
              <Button
                label={loadingAccounts ? "Loading..." : "Load Accounts"}
                onClick={loadAccounts}
                disable={loadingAccounts}
                isLoading={loadingAccounts}
                size="medium"
              />
              <Button
                label={loadingProfile ? "Refreshing..." : "Refresh Profile"}
                onClick={loadProfileInsights}
                disable={loadingProfile || !selectedAccount}
                isLoading={loadingProfile}
                size="medium"
                variant="outlined"
              />
              <Button
                label={loadingMedia ? "Refreshing..." : "Refresh Posts"}
                onClick={loadMediaInsights}
                disable={loadingMedia || !selectedAccount}
                isLoading={loadingMedia}
                size="medium"
                variant="outlined"
              />
            </div>
          </div>
        </div>

        {errorMessage ? <div className={Styles.errorBox}>{errorMessage}</div> : null}

        <section className={Styles.section}>
          <div className={Styles.sectionHead}>
            <p className={Styles.sectionTitle}>Profile Insights</p>
          </div>

          {kpiCards.length ? (
            <div className={Styles.kpiGrid}>
              {kpiCards.map((item) => (
                <article key={item.metric} className={Styles.kpiCard}>
                  <p className={Styles.kpiLabel}>{item.title}</p>
                  <p className={Styles.kpiValue}>{formatNumber(item.value)}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className={Styles.empty}>No profile insights loaded yet.</p>
          )}
        </section>

        <section className={Styles.section}>
          <div className={Styles.sectionHead}>
            <p className={Styles.sectionTitle}>Recent Posts Performance</p>
          </div>

          {mediaInsights.length ? (
            <div className={Styles.mediaGrid}>
              {mediaInsights.map((media) => {
                const metricEntries = Object.entries(media.insights || {}).filter(([, value]) => typeof value === "number").slice(0, 5);
                return (
                  <article key={media.id} className={Styles.mediaCard}>
                    <div className={Styles.mediaThumbWrap}>
                      {media.mediaUrl || media.thumbnailUrl ? (
                        <img
                          src={media.thumbnailUrl || media.mediaUrl}
                          alt={media.caption || media.id}
                          className={Styles.mediaThumb}
                          loading="lazy"
                        />
                      ) : (
                        <div className={Styles.thumbFallback}>No preview available</div>
                      )}
                    </div>
                    <div className={Styles.mediaBody}>
                      <div className={Styles.mediaTop}>
                        <span>{media.mediaType || "POST"}{media.username ? ` | @${media.username}` : ""}</span>
                        <span>{media.timestamp ? new Date(media.timestamp).toLocaleDateString() : "-"}</span>
                      </div>

                      <p className={Styles.mediaCaption}>{media.caption || "No caption available"}</p>

                      <div className={Styles.metricChips}>
                        <span className={Styles.chip}>Likes {formatNumber(media.likeCount)}</span>
                        <span className={Styles.chip}>Comments {formatNumber(media.commentsCount)}</span>
                        {metricEntries.map(([key, value]) => (
                          <span key={`${media.id}-${key}`} className={Styles.chip}>
                            {toTitle(key)} {formatNumber(value)}
                          </span>
                        ))}
                      </div>

                      {media.permalink ? (
                        <a href={media.permalink} target="_blank" rel="noreferrer" className={Styles.mediaLink}>
                          View post
                        </a>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className={Styles.empty}>No post insights loaded yet.</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default InstagramInsightsPermissionPanel;
