// CreativeEditorSDKComponentForAdmin.jsx
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import CreativeEditor from "@cesdk/cesdk-js/react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Button, Modal } from "react-bootstrap";

import AiApps from "@imgly/plugin-ai-apps-web";

import Anthropic from "@imgly/plugin-ai-text-generation-web/anthropic";
import FalAiImage from "@imgly/plugin-ai-image-generation-web/fal-ai";
import FalAiVideo from "@imgly/plugin-ai-video-generation-web/fal-ai";
import Elevenlabs from "@imgly/plugin-ai-audio-generation-web/elevenlabs";
import {
    addGoogleFontsAssetLibrary,
    createWebEncodeBufferToPNG,
    PSDParser,
} from "@imgly/psd-importer";
import { uploadMultipleAttachmentsToServer } from "src/utils/s3";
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

/** One template from your DB/storage to show in "My Templates" and load on click. */
export type CustomTemplateDefinition = {
    id: string;
    label: string;
    /** URL to a .scene file (CE.SDK native). Use with type "scene". */
    sceneUrl?: string;
    /** URL to a .zip scene archive. Use with type "archive". */
    archiveUrl?: string;
    /** Scene JSON string from DB. Use with type "scene" when you don't have a URL. */
    sceneString?: string;
    /** Thumbnail URL for the template card. */
    thumbUri?: string;
    type: "scene" | "archive" | "image";
};

/** Payload passed to onTemplateSaved after uploading a template to your storage. */
export type TemplateSavedPayload = {
    url: string;
    name: string;
    type: "scene" | "archive" | "image";
    thumbUri?: string;
    sceneString?: string;
};

/** Scene item from your API/storage (name, type, url). */
export type SceneListItem = {
    id?: string;
    name: string;
    type: "scene" | "archive" | "image";
    url: string;
    thumbUri?: string;
};

/** Placeholder thumbnail when scene has no thumbUri (avoids blank grey squares). */
const DEFAULT_TEMPLATE_THUMB =
    "data:image/svg+xml," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect fill="%23f0f0f0" width="200" height="200"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="sans-serif" font-size="14">Template</text></svg>'
    );

/** Map a list of scenes (from your DB/API) to customTemplates for the editor. */
export function mapScenesToCustomTemplates(
    scenes: SceneListItem[],
    options?: { idFromUrl?: boolean }
): CustomTemplateDefinition[] {
    return scenes.map((scene, index) => {
        const id =
            scene.id ??
            (options?.idFromUrl && scene.url ? scene.url : `template-${index}`);
        return {
            id,
            label: scene.name,
            type: scene.type,
            ...(scene.type === "archive" ? { archiveUrl: scene.url } : {}),
            ...(scene.type === "scene" || scene.type === "image" ? { sceneUrl: scene.url } : {}),
            thumbUri: scene.thumbUri ?? DEFAULT_TEMPLATE_THUMB,
        };
    });
}

/** Add "My Templates" asset library entry (UI config only). Merge into dock is done separately so we never add a second dock. */
function addMyTemplatesAssetLibraryEntry(
    cesdk: any,
    customTemplateEntryId: string,
    customTemplateSourceId: string
): void {
    try {
        cesdk.ui.addAssetLibraryEntry({
            id: customTemplateEntryId,
            sourceIds: [customTemplateSourceId],
            title: "My Templates",
            icon: "@imgly/Template",
            gridColumns: 2,
            gridItemHeight: "square",
        });
    } catch (entryErr) {
        console.warn("Could not add custom templates entry:", entryErr);
    }
}

type DockComponent = { id?: string; key?: string; entries?: string[]; label?: string; icon?: string };

/** True if this dock is a Templates-type panel (default Templates or our "My Templates" dock). */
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

/**
 * Returns a new dock order with exactly one Templates dock that contains both default and DB (My Templates) entries.
 * Collapses multiple Template docks into one; puts customTemplateEntryId first when hasCustomTemplates.
 */
function buildSingleTemplatesDockOrder(
    dockOrder: DockComponent[],
    customTemplateEntryId: string,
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
    if (hasCustomTemplates) {
        merged.push(customTemplateEntryId);
        seen.add(customTemplateEntryId);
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

// -------- Admin editor: create templates + upload PSD only --------

export default function CreativeEditorSDKComponentForAdmin() {
    const [isEditorReady, setIsEditorReady] = useState(false);
    const cesdkRef = useRef<any>(null);
    const loadPsdFileInputRef = useRef<HTMLInputElement>(null);

    // Ad-templates from API (mapped to SceneListItem for editor)
    const [templatesFromApi, setTemplatesFromApi] = useState<SceneListItem[]>([]);
    const [templatesLoading, setTemplatesLoading] = useState(true);

    // Create Template modal (opened from nav bar button)
    const [showCreateTemplateModal, setShowCreateTemplateModal] = useState(false);
    const [templateName, setTemplateName] = useState("");
    const [templateThumbUri, setTemplateThumbUri] = useState("");
    const [templateIndustryName, setTemplateIndustryName] = useState("");
    const [templateSubmitLoading, setTemplateSubmitLoading] = useState(false);
    const [templateSubmitError, setTemplateSubmitError] = useState<string | null>(null);
    const [thumbnailUploading, setThumbnailUploading] = useState(false);
    const thumbnailFileInputRef = useRef<HTMLInputElement>(null);

    // Ref so nav bar button can open modal without init closing over setState (avoids editor re-init)
    const openCreateTemplateModalRef = useRef(() => setShowCreateTemplateModal(true));
    openCreateTemplateModalRef.current = () => setShowCreateTemplateModal(true);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setTemplatesLoading(true);
            try {
                const templatesRes = await AdTemplatesService.getAll();
                if (cancelled) return;
                const data = templatesRes?.data?.data ?? templatesRes?.data ?? [];
                const list = Array.isArray(data) ? data : [];
                setTemplatesFromApi(
                    list.map((t: { name?: string; type?: string; url?: string; thumbnail?: string; _id?: string }) => ({
                        id: (t as any)._id,
                        name: t.name ?? "Template",
                        type: (t.type as "scene" | "archive" | "image") ?? "archive",
                        url: t.url ?? "",
                        thumbUri: t.thumbnail || undefined,
                    }))
                );
            } catch (e) {
                if (!cancelled) setTemplatesFromApi([]);
            } finally {
                if (!cancelled) setTemplatesLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    const customTemplates = useMemo(
        () => mapScenesToCustomTemplates(templatesFromApi),
        [templatesFromApi]
    );

    const handleLoadPsdFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file || !cesdkRef.current) return;
        try {
            const engine = cesdkRef.current.engine;
            const buffer = await file.arrayBuffer();
            const parser = await PSDParser.fromFile(
                engine,
                buffer,
                createWebEncodeBufferToPNG()
            );
            const result = await parser.parse();
            const messages = result.logger.getMessages();
            const errors = messages.filter((m: { type: string }) => m.type === "error");
            if (errors.length > 0) {
                console.error("PSD import errors:", errors);
            }
            const sceneArchive = await engine.scene.saveToArchive();
            const archiveUrl = URL.createObjectURL(sceneArchive);
            try {
                await engine.scene.loadFromArchiveURL(archiveUrl);
                const pages = engine.scene.getPages();
                if (pages?.length > 0) {
                    await engine.scene.zoomToBlock(pages[0], { padding: 40 });
                }
                cesdkRef.current.ui.showNotification({
                    type: "success",
                    message: "Photoshop template loaded",
                    duration: 2500,
                });
            } finally {
                URL.revokeObjectURL(archiveUrl);
            }
        } catch (err) {
            cesdkRef.current?.ui?.showNotification?.({
                type: "error",
                message: (err as Error)?.message || "Failed to load PSD file",
                duration: 4000,
            });
        }
    };


    const onTemplateSaved = (payload: TemplateSavedPayload) => {
        console.log("Template saved:", payload);
    };

    const handleThumbnailFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file || !file.type.startsWith("image/")) return;
        setTemplateSubmitError(null);
        setThumbnailUploading(true);
        try {
            const results = await uploadMultipleAttachmentsToServer(
                [file],
                `templates/thumbnails/${toSafeDateFolder()}`
            );
            const first = Array.isArray(results) ? results[0] : null;
            if (first?.url) setTemplateThumbUri(first.url);
            else throw new Error("Upload failed");
        } catch (err) {
            setTemplateSubmitError((err as Error)?.message ?? "Thumbnail upload failed");
        } finally {
            setThumbnailUploading(false);
        }
    };

    const handleCreateTemplateSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setTemplateSubmitError(null);
        if (!templateName.trim()) {
            setTemplateSubmitError("Name is required");
            return;
        }
        if (!templateIndustryName.trim()) {
            setTemplateSubmitError("Industry is required");
            return;
        }
        if (!cesdkRef.current?.engine) {
            setTemplateSubmitError("Editor not ready. Wait for it to load.");
            return;
        }
        setTemplateSubmitLoading(true);
        try {
            const engine = cesdkRef.current.engine;
            let url: string;
            try {
                const sceneString = await engine.scene.saveToString();
                const blob = new Blob([sceneString], { type: "application/octet-stream" });
                const file = new File([blob], `scene-${Date.now()}.scene`, { type: blob.type });
                const results = await uploadMultipleAttachmentsToServer([file], `templates/${toSafeDateFolder()}`);
                const first = Array.isArray(results) ? results[0] : null;
                if (!first?.url) throw new Error("Upload failed");
                url = first.url;
            } catch {
                const archiveBlob = await engine.scene.saveToArchive();
                const file = new File([archiveBlob], `scene-${Date.now()}.zip`, { type: "application/zip" });
                const results = await uploadMultipleAttachmentsToServer([file], `templates/${toSafeDateFolder()}`);
                const first = Array.isArray(results) ? results[0] : null;
                if (!first?.url) throw new Error("Upload failed");
                url = first.url;
            }
            await AdTemplatesService.create({
                name: templateName.trim(),
                type: "archive",
                url,
                thumbnail: templateThumbUri.trim() || undefined,
                industryName: templateIndustryName.trim(),
            });
            const res = await AdTemplatesService.getAll();
            const data = res?.data?.data ?? res?.data ?? [];
            setTemplatesFromApi(
                (Array.isArray(data) ? data : []).map((t: any) => ({
                    id: t._id,
                    name: t.name ?? "Template",
                    type: (t.type ?? "archive") as "scene" | "archive" | "image",
                    url: t.url ?? "",
                    thumbUri: t.thumbnail,
                }))
            );
            setShowCreateTemplateModal(false);
            setTemplateName("");
            setTemplateThumbUri("");
            setTemplateIndustryName("");
        } catch (err: any) {
            setTemplateSubmitError(err?.response?.data?.message ?? err?.message ?? "Failed to save template");
        } finally {
            setTemplateSubmitLoading(false);
        }
    };

    const init = useCallback(async (cesdk: any) => {
        cesdkRef.current = cesdk;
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
        await addGoogleFontsAssetLibrary(engine);

        // Custom templates from DB/storage: register source and add each template as an asset
        const CUSTOM_TEMPLATE_SOURCE_ID = "stretegic.custom.templates";
        if (customTemplates?.length) {
            engine.asset.addLocalSource(
                CUSTOM_TEMPLATE_SOURCE_ID,
                undefined,
                async (asset: { meta?: { uri?: string; sceneString?: string; type?: string }; uri?: string }) => {
                    const meta = asset?.meta ?? {};
                    const uri = meta.uri ?? (asset as any).uri ?? "";
                    const type = (meta.type as "scene" | "archive" | "image") ?? "scene";
                    try {
                        if (type === "archive" && uri) {
                            try {
                                await engine.scene.loadFromArchiveURL(uri);
                            } catch (archiveErr) {
                                // Fallback: fetch and load via blob URL (helps with CORS)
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
                }
            );
            for (const t of customTemplates) {
                const uri = t.sceneUrl ?? t.archiveUrl ?? (t.type === "image" ? t.sceneUrl : undefined);
                engine.asset.addAssetToSource(CUSTOM_TEMPLATE_SOURCE_ID, {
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
            addMyTemplatesAssetLibraryEntry(cesdk, "stretegic.custom.templates.entry", CUSTOM_TEMPLATE_SOURCE_ID);
        }

        await cesdk.createVideoScene();

        const pages = engine.block.findByType("page");
        if (pages?.length > 0) {
            await engine.scene.zoomToBlock(pages[0], { padding: 40 });
        }

        // Single setDockOrder: one Templates dock only (default + DB), Robi first — same pattern as CreativeEditorSDKComponent
        const CUSTOM_TEMPLATE_ENTRY_ID = "stretegic.custom.templates.entry";
        let dockOrder = cesdk.ui.getDockOrder() as DockComponent[];
        dockOrder = buildSingleTemplatesDockOrder(dockOrder, CUSTOM_TEMPLATE_ENTRY_ID, !!(customTemplates?.length));
        cesdk.ui.setDockOrder(["ly.img.ai.apps.dock", ...dockOrder]);

        cesdk.ui.setNavigationBarOrder([
            "ly.img.undoRedo.navigationBar",
            "ly.img.spacer",
            // "ly.img.importScene.navigationBar",
            {
                id: "ly.img.action.navigationBar",
                key: "load-psd-file",
                label: "Load Photoshop (PSD)",
                icon: "@imgly/Upload",
                variant: "plain",
                onClick: () => loadPsdFileInputRef.current?.click(),
            },
            {
                id: "ly.img.action.navigationBar",
                key: "create-template-current-view",
                label: "Create template with current view",
                icon: "@imgly/Save",
                variant: "plain",
                onClick: () => openCreateTemplateModalRef.current?.(),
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
    }, [customTemplates]);

    const containerStyle = {
        width: "100%",
        maxWidth: "100%",
        height: "65vh",
        overflow: "auto" as const,
        position: "relative" as const,
    };

    const handleSaveTemplateFromModal = () => {
        handleCreateTemplateSubmit({ preventDefault: () => {} } as React.FormEvent);
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, ...containerStyle }}>
            <Modal show={showCreateTemplateModal} onHide={() => setShowCreateTemplateModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Create template with current view</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="mb-3">
                        <label className="form-label">Industry</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter industry name"
                            value={templateIndustryName}
                            onChange={(e) => setTemplateIndustryName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Thumbnail</label>
                        <input
                            ref={thumbnailFileInputRef}
                            type="file"
                            accept="image/*"
                            style={{ display: "none" }}
                            onChange={handleThumbnailFileChange}
                        />
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <Button
                                type="button"
                                variant="outline-secondary"
                                size="sm"
                                onClick={() => thumbnailFileInputRef.current?.click()}
                                disabled={thumbnailUploading}
                            >
                                {thumbnailUploading ? "Uploading…" : "Upload image"}
                            </Button>
                            {templateThumbUri && (
                                <span className="text-muted small text-truncate" style={{ maxWidth: 200 }}>
                                    Uploaded
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Template name</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="My template"
                            value={templateName}
                            onChange={(e) => setTemplateName(e.target.value)}
                            required
                        />
                    </div>
                    {templateSubmitError && (
                        <div className="text-danger small mb-2">{templateSubmitError}</div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowCreateTemplateModal(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        disabled={templateSubmitLoading}
                        onClick={handleSaveTemplateFromModal}
                    >
                        {templateSubmitLoading ? "Saving…" : "Save template"}
                    </Button>
                </Modal.Footer>
            </Modal>

            <input
                ref={loadPsdFileInputRef}
                type="file"
                accept=".psd,application/x-photoshop,image/vnd.adobe.photoshop"
                style={{ display: "none" }}
                onChange={handleLoadPsdFile}
            />
            <div style={{ flex: 1, minHeight: 0, position: "relative" }}>
                <CreativeEditor
                    config={config}
                    init={init}
                    width="100%"
                    height="100%"
                />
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
                    </div>
                )}
            </div>
        </div>
    );
}
