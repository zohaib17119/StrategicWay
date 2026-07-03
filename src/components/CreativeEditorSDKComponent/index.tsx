// CreativeEditorSDKComponent.jsx
import { useState, useEffect, useMemo, useCallback } from "react";
import CreativeEditor from "@cesdk/cesdk-js/react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import AiApps from "@imgly/plugin-ai-apps-web";

import Anthropic from "@imgly/plugin-ai-text-generation-web/anthropic";
import FalAiImage from "@imgly/plugin-ai-image-generation-web/fal-ai";
import FalAiVideo from "@imgly/plugin-ai-video-generation-web/fal-ai";
import Elevenlabs from "@imgly/plugin-ai-audio-generation-web/elevenlabs";
import { uploadMultipleAttachmentsToServer } from "src/utils/s3";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { addCampaignFilesToWorkspaceAction } from "src/store/apps/workspace";
import {
    mapScenesToCustomTemplates,
    type SceneListItem,
} from "src/components/CreativeEditorSDKComponentForAdmin";
import AdTemplatesService from "src/Services/adTemplates.service";

const config = {
    license: "4XLZ-VDMEsxuUbr9iIm0725YsJsezJ2sR2wXSy5vz7wASK1ZNAOiSp5LySEegdLM",
    userId: "guides-user",
};

// const PROXY_URL = import.meta.env.VITE_PROXY_URL || "http://localhost:3001/api/proxy";
const commonHeaders = { "x-request-source": "cesdk", "x-client-version": "1.0.0" };


const PROXY_URL = `${import.meta.env.VITE_APP_BASE_URL}/image-editor/proxy`;

/** Custom icon and label for the AI dock button (Robi branding). */
const RobiIcon =
    "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/ROBIColorIconSvg.svg";

/** Base URL for AI apps plugin assets (public folder). Cards load images from here. */
function getAiAppsBaseUrl(): string {
    if (typeof window === "undefined") return "";
    return new URL(import.meta.env.BASE_URL || "/", window.location.href).toString();
}

/** Default AI panel card background image paths in public folder. Place these files in /public. */
const DEFAULT_AI_CARD_PATHS = [
    "GenerateImage.png",
    "GenerateVideo.png",
    "GenerateSound.png",
    "AIVoice.png",
];

// -------- Export → Upload helpers --------

const toSafeDateFolder = () => new Date().toISOString().slice(0, 10); // YYYY-MM-DD

function getFileExtension(filename: string): string {
    const lastDot = filename.lastIndexOf(".");
    return lastDot >= 0 ? filename.slice(lastDot) : "";
}

async function uploadBlobAsFile({
    blob,
    filename,
    folder,
}: {
    blob: Blob;
    filename: string;
    folder: string;
}): Promise<{ url: string; name: string; size: number; type: string }> {
    const file = new File([blob], filename, { type: blob.type || "application/octet-stream" });

    const results = await uploadMultipleAttachmentsToServer([file], folder);
    const first = Array.isArray(results) ? results[0] : null;

    if (!first?.url) throw new Error("Upload failed: no URL returned");
    return {
        url: first.url,
        name: filename,
        size: blob.size,
        type: getFileExtension(filename),
    };
}

async function exportCurrentPageAsPng(cesdk: any): Promise<{ blob: Blob; filename: string }> {
    const engine = cesdk.engine;
    const page = engine.scene.getCurrentPage();
    if (!page) throw new Error("No page found");
    const blob = await engine.block.export(page, { mimeType: "image/png" });
    return { blob, filename: `design-${Date.now()}.png` };
}

async function exportCurrentPageAsMp4(cesdk: any): Promise<{ blob: Blob; filename: string }> {
    const engine = cesdk.engine;
    const page = engine.scene.getCurrentPage();
    if (!page) throw new Error("No page found");
    cesdk.ui.showNotification({ type: "info", message: "Exporting video…", duration: 2500 });
    const blob = await engine.block.exportVideo(page, {
        mimeType: "video/mp4",
        onProgress: () => { },
    });
    return { blob, filename: `video-${Date.now()}.mp4` };
}

async function exportCurrentPageAsPngAndUpload(cesdk) {
    const { blob, filename } = await exportCurrentPageAsPng(cesdk);
    return uploadBlobAsFile({ blob, filename, folder: `exports/images/${toSafeDateFolder()}` });
}

async function exportCurrentPageAsMp4AndUpload(cesdk) {
    const { blob, filename } = await exportCurrentPageAsMp4(cesdk);
    return uploadBlobAsFile({ blob, filename, folder: `exports/videos/${toSafeDateFolder()}` });
}

async function exportCurrentPageAsAudioAndUpload(cesdk) {
    const engine = cesdk.engine;
    const page = engine.scene.getCurrentPage();
    if (!page) throw new Error("No page found");

    cesdk.ui.showNotification({
        type: "info",
        message: "Exporting audio…",
        duration: 2500,
    });

    const blob = await engine.block.exportAudio(page, {
        mimeType: "audio/mp4",
        onProgress: (rendered, encoded, total) => {
            // optional
        },
    });

    const folder = `exports/audio/${toSafeDateFolder()}`;
    const filename = `audio-${Date.now()}.m4a`;

    return uploadBlobAsFile({ blob, filename, folder });
}

function notifyUploaded(cesdk, url, label) {
    cesdk.ui.showNotification({
        type: "success",
        message: `${label} uploaded (URL copied)`,
        duration: 2500,
    });

    if (navigator?.clipboard?.writeText) {
        navigator.clipboard.writeText(url).catch(() => { });
    }

    console.log(`${label} URL:`, url);
}

// -------- My Templates only (no upload / no default IMG.LY templates) --------

const CUSTOM_TEMPLATE_SOURCE_ID = "stretegic.custom.templates";
const CUSTOM_TEMPLATE_ENTRY_ID = "stretegic.custom.templates.entry";

/** Placeholder thumbnail when scene has no thumbUri. */
const DEFAULT_TEMPLATE_THUMB =
    "data:image/svg+xml," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect fill="%23f0f0f0" width="200" height="200"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="sans-serif" font-size="14">Template</text></svg>'
    );

function addTemplatesAssetLibraryEntry(
    cesdk: any,
    entryId: string,
    sourceId: string,
    title: string
): void {
    try {
        cesdk.ui.addAssetLibraryEntry({
            id: entryId,
            sourceIds: [sourceId],
            title,
            icon: "@imgly/Template",
            gridColumns: 2,
            gridItemHeight: "square",
        });
    } catch (entryErr) {
        console.warn("Could not add templates entry:", entryErr);
    }
}

type DockComponent = { id?: string; key?: string; entries?: string[]; label?: string; icon?: string };

function isTemplateDock(c: DockComponent): boolean {
    if (c.id !== "ly.img.assetLibrary.dock" || !Array.isArray(c.entries)) return false;
    return (
        c.key === "ly.img.template" ||
        c.key === "stretegic-my-templates" ||
        (c.key != null && String(c.key).toLowerCase().includes("template")) ||
        (c.label != null && String(c.label).toLowerCase().includes("template")) ||
        c.entries.some((e) => String(e).toLowerCase().includes("template"))
    );
}

/** Single Templates dock with custom template entry IDs first (e.g. per industry), then default IMG.LY template entries. */
function buildSingleTemplatesDockOrder(
    dockOrder: DockComponent[],
    customTemplateEntryIds: string[],
    hasCustomTemplates: boolean
): DockComponent[] {
    const templateIndices: number[] = [];
    let allEntries: string[] = [];
    for (let i = 0; i < dockOrder.length; i++) {
        const c = dockOrder[i];
        if (!isTemplateDock(c)) continue;
        templateIndices.push(i);
        for (const e of c.entries ?? []) allEntries.push(e);
    }
    if (templateIndices.length === 0) return dockOrder;

    const seen = new Set<string>();
    const merged: string[] = [];
    if (hasCustomTemplates && customTemplateEntryIds.length > 0) {
        for (const id of customTemplateEntryIds) {
            if (seen.has(id)) continue;
            seen.add(id);
            merged.push(id);
        }
    }
    for (const e of allEntries) {
        if (seen.has(e)) continue;
        seen.add(e);
        merged.push(e);
    }

    const firstIdx = templateIndices[0];
    const firstDock = dockOrder[firstIdx];
    const singleTemplatesDock: DockComponent = {
        ...firstDock,
        key: firstDock.key ?? "ly.img.template",
        entries: merged,
    };

    const indicesToRemove = new Set(templateIndices.slice(1));
    return dockOrder
        .map((c, i) => {
            if (i === firstIdx) return singleTemplatesDock;
            if (indicesToRemove.has(i)) return null;
            return c;
        })
        .filter((c): c is DockComponent => c != null);
}

// -------- CESDK init (created inside component to close over socialStrategyCampaignId) --------

export default function CreativeEditorSDKComponent({
    socialStrategyCampaignId,
    initialMediaUrl,
    initialMediaType,
    onExportBlob,
}: {
    socialStrategyCampaignId?: string;
    initialMediaUrl?: string;
    initialMediaType?: "IMAGE" | "VIDEO";
    /** When provided, a "Use in Post" button is shown that exports the current image/video as a blob and calls this callback. */
    onExportBlob?: (file: File, type: "IMAGE" | "VIDEO") => void;
} = {}) {
    const { addCampaignFilesToWorkspace } = useWorkspace();
    const [isEditorReady, setIsEditorReady] = useState(false);

    // My Templates from API, grouped by industry: [{ industryName, templates }]
    type IndustryGroup = { industryName: string; templates: SceneListItem[] };
    const [industryGroups, setIndustryGroups] = useState<IndustryGroup[]>([]);
    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const templatesRes = await AdTemplatesService.getAll();
                if (cancelled) return;
                const data = templatesRes?.data?.data ?? templatesRes?.data ?? [];
                const rawList = Array.isArray(data) ? data : [];
                const isIndustryFormat =
                    rawList.length > 0 &&
                    rawList.some((item: any) => item != null && "industryName" in item && "templates" in item);
                const groups: IndustryGroup[] = isIndustryFormat
                    ? rawList.map(
                          (item: { industryName?: string; templates?: Array<{ name?: string; type?: string; url?: string; thumbnail?: string; _id?: string }> }) => {
                              const industryName = item?.industryName ?? "Templates";
                              const templates = Array.isArray(item?.templates) ? item.templates : [];
                              return {
                                  industryName,
                                  templates: templates.map((t: { name?: string; type?: string; url?: string; thumbnail?: string; _id?: string }) => ({
                                      id: (t as any)._id,
                                      name: t.name ?? "Template",
                                      type: (t.type as "scene" | "archive" | "image") ?? "archive",
                                      url: t.url ?? "",
                                      thumbUri: t.thumbnail || undefined,
                                  })),
                              };
                          }
                      )
                    : [
                          {
                              industryName: "My Templates",
                              templates: rawList.map((t: { name?: string; type?: string; url?: string; thumbnail?: string; _id?: string }) => ({
                                  id: (t as any)._id,
                                  name: t.name ?? "Template",
                                  type: (t.type as "scene" | "archive" | "image") ?? "archive",
                                  url: t.url ?? "",
                                  thumbUri: t.thumbnail || undefined,
                              })),
                          },
                      ];
                setIndustryGroups(groups);
            } catch {
                if (!cancelled) setIndustryGroups([]);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    // One "custom templates" list per industry for registering sources
    const industryGroupsWithCustomTemplates = useMemo(
        () =>
            industryGroups.map((g) => ({
                industryName: g.industryName,
                customTemplates: mapScenesToCustomTemplates(g.templates),
            })),
        [industryGroups]
    );

    const init = useCallback(async (cesdk: any) => {
        const engine = cesdk.engine;

        // Set "Robi" label for AI dock button before plugin registers (i18n key used by plugin)
        try {
            cesdk.i18n.setTranslations({
                en: { "ly.img.ai.apps.dock.label": "Robi", "panel.ly.img.ai.apps": "Robi" },
            });
        } catch (_) { }

        await cesdk.addDefaultAssetSources();
        await cesdk.addDemoAssetSources({
            sceneMode: "Video",
            withUploadAssetSources: true,
        });

        // Shared loader for all industry template sources
        const templateAssetLoader = async (asset: { meta?: { uri?: string; sceneString?: string; type?: string }; uri?: string }) => {
            const meta = asset?.meta ?? {};
            const uri = meta.uri ?? (asset as any).uri ?? "";
            const type = (meta.type as "scene" | "archive" | "image") ?? "scene";
            try {
                if (type === "archive" && uri) {
                    try {
                        await engine.scene.loadFromArchiveURL(uri);
                    } catch (archiveErr) {
                        const res = await fetch(uri, { mode: "cors" });
                        if (!res.ok) throw new Error(`Failed to fetch template: ${res.status}`);
                        const blob = await res.blob();
                        const blobUrl = URL.createObjectURL(blob);
                        try {
                            await engine.scene.loadFromArchiveURL(blobUrl);
                        } finally {
                            URL.revokeObjectURL(blobUrl);
                        }
                    }
                } else if (type === "scene" && meta.sceneString) {
                    await engine.scene.loadFromString(meta.sceneString);
                } else if (type === "scene" && uri) {
                    await engine.scene.loadFromURL(uri);
                } else if (type === "image" && uri) {
                    await engine.scene.createFromImage(uri);
                } else {
                    throw new Error("Template meta missing uri or sceneString");
                }
                const pages = engine.scene.getPages();
                if (pages?.length > 0) {
                    await engine.scene.zoomToBlock(pages[0], { padding: 40 });
                }
                return engine.scene.getCurrentPage?.() ?? pages?.[0];
            } catch (err) {
                const msg = (err as Error)?.message ?? "Failed to load template";
                cesdk.ui.showNotification({ type: "error", message: msg, duration: 5000 });
                throw err;
            }
        };

        const customEntryIds: string[] = [];
        for (let i = 0; i < industryGroupsWithCustomTemplates.length; i++) {
            const group = industryGroupsWithCustomTemplates[i];
            const sourceId = `${CUSTOM_TEMPLATE_SOURCE_ID}.${i}`;
            const entryId = `${CUSTOM_TEMPLATE_ENTRY_ID}.${i}`;
            engine.asset.addLocalSource(sourceId, undefined, templateAssetLoader);
            for (const t of group.customTemplates ?? []) {
                const uri = t.sceneUrl ?? t.archiveUrl ?? (t.type === "image" ? t.sceneUrl : undefined);
                engine.asset.addAssetToSource(sourceId, {
                    id: t.id,
                    label: { en: t.label },
                    meta: {
                        uri: uri ?? "",
                        sceneString: t.sceneString,
                        thumbUri: t.thumbUri ?? DEFAULT_TEMPLATE_THUMB,
                        type: t.type,
                    },
                });
            }
            addTemplatesAssetLibraryEntry(cesdk, entryId, sourceId, group.industryName);
            customEntryIds.push(entryId);
        }

        // Dock: industry template entries first, then default IMG.LY templates (avoid duplicate Robi)
        let dockOrder = cesdk.ui.getDockOrder() as DockComponent[];
        dockOrder = buildSingleTemplatesDockOrder(dockOrder, customEntryIds, customEntryIds.length > 0);
        const withoutRobi = dockOrder.filter(
            (c) => (typeof c === "string" ? c !== "ly.img.ai.apps.dock" : c?.id !== "ly.img.ai.apps.dock" && c?.key !== "ly.img.ai.apps.dock")
        );
        cesdk.ui.setDockOrder(["ly.img.ai.apps.dock", ...withoutRobi]);

        if (initialMediaUrl?.trim() && initialMediaType === "IMAGE") {
            await engine.scene.createFromImage(initialMediaUrl.trim());
        } else if (initialMediaUrl?.trim() && initialMediaType === "VIDEO") {
            await engine.scene.createFromVideo(initialMediaUrl.trim());
        } else {
            await cesdk.createVideoScene();
        }

        const pages = engine.block.findByType("page");
        if (pages?.length > 0) {
            const page = pages[0];
            await engine.scene.zoomToBlock(page, { padding: 40 });
            // Make loaded video/image appear bigger: enforce minimum zoom so content isn't tiny
            if (initialMediaUrl?.trim() && initialMediaType) {
                const currentZoom = engine.scene.getZoomLevel();
                const minZoom = 0.85; // 85% minimum so video/image displays larger
                if (currentZoom < minZoom) {
                    engine.scene.setZoomLevel(minZoom);
                }
            }
        }

        // Re-apply dock order (createVideoScene can reset it) without duplicating Robi
        const currentDock = cesdk.ui.getDockOrder() as (string | DockComponent)[];
        const currentWithoutRobi = currentDock.filter(
            (c) => (typeof c === "string" ? c !== "ly.img.ai.apps.dock" : c?.id !== "ly.img.ai.apps.dock" && c?.key !== "ly.img.ai.apps.dock")
        );
        cesdk.ui.setDockOrder(["ly.img.ai.apps.dock", ...currentWithoutRobi]);

        const addFileToWorkspaceIfCampaign = async (file: { url: string; name: string; size: number; type: string }) => {
            if (!socialStrategyCampaignId) return;
            try {
                const result = await addCampaignFilesToWorkspace({
                    socialStrategyCampaignId,
                    files: [file],
                });
                if (addCampaignFilesToWorkspaceAction.rejected.match(result)) {
                    throw new Error((result.payload as any)?.message || "Add to workspace failed");
                }
            } catch (e) {
                console.error("Add file to workspace failed:", e);
                cesdk.ui.showNotification({
                    type: "warning",
                    message: "File uploaded but adding to workspace failed",
                    duration: 4000,
                });
            }
        };

        cesdk.ui.setNavigationBarOrder([
            "ly.img.undoRedo.navigationBar",
            "ly.img.spacer",
            "ly.img.importScene.navigationBar",
            ...(onExportBlob
                ? [
                    {
                        id: "ly.img.action.navigationBar",
                        key: "export-blob-to-post",
                        label: "Use in Post",
                        icon: "@imgly/Save",
                        variant: "plain",
                        onClick: async () => {
                            try {
                                const exportType = initialMediaType || "IMAGE";
                                const { blob, filename } =
                                    exportType === "VIDEO"
                                        ? await exportCurrentPageAsMp4(cesdk)
                                        : await exportCurrentPageAsPng(cesdk);
                                const mimeType =
                                    exportType === "VIDEO" ? "video/mp4" : "image/png";
                                const file = new File([blob], filename, { type: mimeType });
                                onExportBlob(file, exportType);
                                cesdk.ui.showNotification({
                                    type: "success",
                                    message: "Returned to post",
                                    duration: 2500,
                                });
                            } catch (e) {
                                cesdk.ui.showNotification({
                                    type: "error",
                                    message: e?.message || "Export failed",
                                    duration: 4000,
                                });
                            }
                        },
                    },
                ]
                : []),
            {
                id: "ly.img.action.navigationBar",
                key: "export-upload-png",
                label: "Export PNG to Workspace",
                icon: "@imgly/Save",
                variant: "plain",
                onClick: async () => {
                    try {
                        const file = await exportCurrentPageAsPngAndUpload(cesdk);
                        notifyUploaded(cesdk, file.url, "PNG");
                        await addFileToWorkspaceIfCampaign(file);
                    } catch (e) {
                        cesdk.ui.showNotification({
                            type: "error",
                            message: e?.message || "PNG export/upload failed",
                            duration: 4000,
                        });
                    }
                },
            },
            {
                id: "ly.img.action.navigationBar",
                key: "export-upload-mp4",
                label: "Export MP4 to Workspace",
                icon: "@imgly/Save",
                variant: "plain",
                onClick: async () => {
                    try {
                        const file = await exportCurrentPageAsMp4AndUpload(cesdk);
                        notifyUploaded(cesdk, file.url, "MP4");
                        await addFileToWorkspaceIfCampaign(file);
                    } catch (e) {
                        cesdk.ui.showNotification({
                            type: "error",
                            message: e?.message || "Video export/upload failed",
                            duration: 4000,
                        });
                    }
                },
            },
            {
                id: "ly.img.action.navigationBar",
                key: "export-upload-audio",
                label: "Export Audio to Workspace",
                icon: "@imgly/Save",
                variant: "plain",
                onClick: async () => {
                    try {
                        const file = await exportCurrentPageAsAudioAndUpload(cesdk);
                        notifyUploaded(cesdk, file.url, "Audio");
                        await addFileToWorkspaceIfCampaign(file);
                    } catch (e) {
                        cesdk.ui.showNotification({
                            type: "error",
                            message: e?.message || "Audio export/upload failed",
                            duration: 4000,
                        });
                    }
                },
            },
        ]);

        const aiAppsBaseUrl = getAiAppsBaseUrl();
        console.log("aiAppsBaseUrl", aiAppsBaseUrl);
        cesdk.addPlugin(
            AiApps({
                dryRun: false,
                baseURL: aiAppsBaseUrl,
                providers: {
                    text2text: Anthropic.AnthropicProvider({
                        proxyUrl: PROXY_URL,
                        headers: { ...commonHeaders, "x-ai-provider": "anthropic" },
                    }),

                    text2image: FalAiImage.RecraftV3({
                        proxyUrl: PROXY_URL,
                        headers: { ...commonHeaders, "x-ai-provider": "fal" },
                    }),

                    text2video: FalAiVideo.MinimaxVideo01Live({
                        proxyUrl: PROXY_URL,
                        headers: { ...commonHeaders, "x-ai-provider": "fal" },
                    }),

                    image2video: FalAiVideo.MinimaxVideo01LiveImageToVideo({
                        proxyUrl: PROXY_URL,
                        headers: { ...commonHeaders, "x-ai-provider": "fal" },
                    }),

                    text2speech: Elevenlabs.ElevenMultilingualV2({
                        proxyUrl: PROXY_URL,
                        headers: { ...commonHeaders, "x-ai-provider": "elevenlabs" },
                    }),

                    text2sound: Elevenlabs.ElevenSoundEffects({
                        proxyUrl: PROXY_URL,
                        headers: { ...commonHeaders, "x-ai-provider": "elevenlabs" },
                    }),
                },
            })
        );

        // Robi Icon and Label: CSS + DOM replacement so icon shows (Sparkle → Robi image)
        const robiBtnSels = [
            'button[name="DockBuilder-Button-ly.img.ai.apps.dock.button"]',
            'button[name*="ly.img.ai.apps.dock"]',
            '.ubq-public button[class*="Dock"]:has(svg)',
        ];
        const robiBtnSel = robiBtnSels[0];
        const robiDockCss = `
            .ubq-public ${robiBtnSel} svg, .ubq-public ${robiBtnSel} use { display: none !important; }
        `;
        const robiStyle = document.createElement("style");
        robiStyle.id = "creative-editor-robi-dock-button";
        robiStyle.textContent = robiDockCss;
        document.head.appendChild(robiStyle);

        // Replace Sparkle SVG with Robi icon <img> — search document, iframes, and shadow roots
        const ROBI_ICON_REPLACED = "data-robi-icon-done";
        const replaceRobiDockIcon = (root: Document | ShadowRoot): boolean => {
            let btn: HTMLElement | null = null;
            for (const sel of robiBtnSels) {
                btn = root.querySelector(sel) as HTMLElement | null;
                if (btn) break;
            }
            if (!btn || btn.hasAttribute(ROBI_ICON_REPLACED)) return !!btn;
            const svg = btn.querySelector("svg");
            if (!svg) return false;
            const img = document.createElement("img");
            img.src = RobiIcon;
            img.alt = "Robi";
            img.setAttribute("width", "24");
            img.setAttribute("height", "24");
            img.style.cssText = "display:block;object-fit:contain;width:24px;height:24px;flex-shrink:0;filter:brightness(0);";
            svg.style.setProperty("display", "none", "important");
            const iconSlot = svg.parentElement;
            if (iconSlot) {
                iconSlot.insertBefore(img, svg);
            } else {
                btn.insertBefore(img, btn.firstChild);
            }
            btn.setAttribute(ROBI_ICON_REPLACED, "true");
            if (root instanceof ShadowRoot) {
                const style = document.createElement("style");
                style.textContent = robiDockCss.replace(/\.ubq-public\s/g, "");
                root.appendChild(style);
            }
            return true;
        };
        const findAllRoots = (): (Document | ShadowRoot)[] => {
            const roots: (Document | ShadowRoot)[] = [document];
            const walk = (node: Document | DocumentFragment | ShadowRoot) => {
                if (node instanceof Document) {
                    roots.push(node);
                    node.querySelectorAll("iframe").forEach((frame) => {
                        try {
                            if (frame.contentDocument) walk(frame.contentDocument);
                        } catch (_) {}
                    });
                }
                node.querySelectorAll("*").forEach((el) => {
                    if (el.shadowRoot) {
                        roots.push(el.shadowRoot);
                        walk(el.shadowRoot);
                    }
                });
            };
            walk(document);
            return roots;
        };
        const tryReplaceRobiIcon = (): boolean => {
            for (const root of findAllRoots()) {
                if (replaceRobiDockIcon(root)) return true;
            }
            return false;
        };
        tryReplaceRobiIcon();
        const intervals = [300, 700, 1500, 3000];
        intervals.forEach((ms) => setTimeout(tryReplaceRobiIcon, ms));
        const observer = new MutationObserver(() => {
            tryReplaceRobiIcon();
        });
        observer.observe(document.body, { childList: true, subtree: true });
        setTimeout(() => observer.disconnect(), 10000);

        // Hide AI apps card labels (images already contain titles)
        cesdk.ui.updateAssetLibraryEntry("ly.img.ai.apps", {
            cardLabel: () => "",
            cardLabelStyle: () => ({ display: "none" }),
        });

        // Use card background images from public folder
        const cards = DEFAULT_AI_CARD_PATHS.map((path) => `${aiAppsBaseUrl}${path}`);
        const existing = document.getElementById("creative-editor-ai-panel-card-backgrounds");
        if (existing) existing.remove();
        const base =
            ".ubq-public div:has(> .UBQ_BannerCard-module__block--d7Bsl:nth-child(4)) > .UBQ_BannerCard-module__block--d7Bsl";
        const rules = cards
            .map(
                (url, i) =>
                    `${base}:nth-child(${i + 1}) { background-image: url(${JSON.stringify(url)}) !important; background-size: cover; background-position: center; }`
            )
            .join("\n");
        const style = document.createElement("style");
        style.id = "creative-editor-ai-panel-card-backgrounds";
        style.textContent = rules;
        document.head.appendChild(style);

        // Hide IMG.LY default shapes/loader so only our skeleton is shown until editor is ready
        const hideLoaderId = "creative-editor-hide-imgly-loader";
        if (!document.getElementById(hideLoaderId)) {
            const hideLoader = document.createElement("style");
            hideLoader.id = hideLoaderId;
            hideLoader.textContent = `
                [class*="EditorProgress-module__loader"],
                [class*="CanvasState-module__loader"] { display: none !important; }
            `;
            document.head.appendChild(hideLoader);
        }

        // Hide skeleton only after init is done and a short delay so editor UI is painted
        setTimeout(() => setIsEditorReady(true), 800);
    }, [
        industryGroupsWithCustomTemplates,
        initialMediaUrl,
        initialMediaType,
        onExportBlob,
        socialStrategyCampaignId,
        addCampaignFilesToWorkspace,
    ]);

    const containerStyle = {
        width: "100%",
        maxWidth: "100%",
        height: "65vh",
        overflow: "auto" as const,
        position: "relative" as const,
    };

    return (
        <div style={containerStyle}>
            <CreativeEditor config={config} init={init} width="100%" height="100%" />
            {!isEditorReady && (
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 10,
                        background: "var(--bs-body-bg, #fff)",
                        display: "flex",
                        flexDirection: "column",
                        padding: 12,
                        gap: 12,
                    }}
                    aria-hidden
                >
                    <Skeleton height={50} style={{ borderRadius: 6 }} />
                    <Skeleton height={50} style={{ borderRadius: 6 }} />
                    <Skeleton height={50} style={{ borderRadius: 6 }} />
                    <Skeleton height={50} style={{ borderRadius: 6 }} />
                    <Skeleton height={50} style={{ borderRadius: 6 }} />
                    {/* <div style={{ display: "flex", flex: 1, gap: 12, minHeight: 0 }}>
                        <Skeleton width={56} height="100%" style={{ borderRadius: 6, flexShrink: 0 }} />
                        <Skeleton height="100%" style={{ borderRadius: 6, flex: 1 }} />
                    </div> */}
                </div>
            )}
        </div>
    );
}