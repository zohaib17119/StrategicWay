import { useEffect } from "react";
import { Modal } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { RxCross2 } from "react-icons/rx";
import { FiUpload } from "react-icons/fi";
import { FaTimes } from "react-icons/fa";
import Button from "src/components/common/Button";
import {
  audioTypes,
  videoTypes,
  sheetsTypes,
  imageTypes,
  pdfTypes,
} from "src/utils/fileextenions";
const sheetIcon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";
const docsIcon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const mp4Icon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp4Icon.png";
const mp3Icon =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp3Icon.png";
const pdfIconNew =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";

type PreviewItem = { name: string; icon: string; file: File };

type Props = {
  show: boolean;
  onHide: () => void;
  newFolderName: string;
  setNewFolderName: (v: string) => void;
  uploadedFiles: File[];
  setUploadedFiles: (v: File[]) => void;
  resultImgs: PreviewItem[];
  setResultImgs: (v: PreviewItem[]) => void;
  createNewFolder: () => void;
  folderLoading?: boolean;
};

const WorkspaceUploadModal = ({
  show,
  onHide,
  setNewFolderName,
  newFolderName,
  uploadedFiles,
  setUploadedFiles,
  resultImgs,
  setResultImgs,
  createNewFolder,
  folderLoading = false,
}: Props) => {
  const pickIcon = (file: File) => {
    const ext = (file.name.split(".").pop() || "").toLowerCase();

    if (imageTypes.includes(ext)) return URL.createObjectURL(file);
    if (audioTypes.includes(ext)) return mp3Icon;
    if (videoTypes.includes(ext)) return mp4Icon;
    if (sheetsTypes.includes(ext)) return sheetIcon;
    if (pdfTypes.includes(ext)) return pdfIconNew;

    return docsIcon;
  };

  const handleFilesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files;
    if (!list?.length) return;

    const files = Array.from(list);
    const existingKeys = new Set(
      uploadedFiles.map((f) => `${f.name}-${f.size}-${f.lastModified}`)
    );

    const deduped = files.filter(
      (f) => !existingKeys.has(`${f.name}-${f.size}-${f.lastModified}`)
    );

    const previews: PreviewItem[] = deduped.map((file) => ({
      name: file.name,
      icon: pickIcon(file),
      file,
    }));

    setUploadedFiles([...uploadedFiles, ...deduped]);
    setResultImgs([...resultImgs, ...previews]);

    // allow selecting same files again
    e.target.value = "";
  };

  const handleDelete = (item: PreviewItem) => {
    if (item.icon?.startsWith("blob:")) URL.revokeObjectURL(item.icon);

    const nextFiles = uploadedFiles.filter(
      (f) =>
        !(
          f.name === item.name &&
          f.size === item.file.size &&
          f.lastModified === item.file.lastModified
        )
    );

    const nextImgs = resultImgs.filter(
      (x) =>
        !(
          x.name === item.name &&
          x.file.size === item.file.size &&
          x.file.lastModified === item.file.lastModified
        )
    );

    setUploadedFiles(nextFiles);
    setResultImgs(nextImgs);
  };

  useEffect(() => {
    return () => {
      if (resultImgs && resultImgs?.length) {
        resultImgs.forEach((i) => {
          if (i.icon?.startsWith("blob:")) URL.revokeObjectURL(i.icon);
        });
      }
    };
  }, [resultImgs]);

  return (
    <Modal
      show={show}
      onHide={onHide}
      aria-labelledby="contained-modal-title-vcenter"
      centered
      dialogClassName={Styles.AddGoalModal}
      contentClassName={Styles.AddGoalModalBody}
      scrollable
      size="lg"
    >
      <div className="d-flex justify-content-end f28 ">
        <RxCross2 className="cursor-pointer" onClick={onHide} />
      </div>

      <div>
        <input
          placeholder="Folder Name"
          type="text"
          className={Styles.SearchInput}
          value={newFolderName}
          onChange={(e) => setNewFolderName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="uploadV" className={Styles.UploadFileMain}>
          <div className={Styles.UploadButton}>
            Upload Files <FiUpload />
          </div>
          <input
            id="uploadV"
            type="file"
            multiple
            accept=".bmp,.csv,.odt,.doc,.docx,.gif,.htm,.html,.jpg,.jpeg,.pdf,.png,.ppt,.pptx,.tiff,.txt,.xls,.xlsx,.mp4,.webp,.mp3,.m4a,.flac,.wav,.wma,.aac,.ogg"
            style={{ width: 0, height: 0, display: "none" }}
            onChange={handleFilesUpload}
          />
          <div className={Styles.UploadFileText}>or drag and drop</div>
        </label>

        {resultImgs?.length ? (
          <div className={Styles.SelectedFilesGrid}>
            {resultImgs.map((it) => (
              <div
                key={`${it.name}-${it.file.size}-${it.file.lastModified}`}
                className={Styles.UploadiFileMainWrapper}
              >
                <img
                  fetchPriority="high"
                  decoding="async"
                  loading="lazy"
                  src={it.icon}
                  alt={it.name}
                />
                <div className={Styles.UploadedFileName}>{it.name}</div>
                <FaTimes onClick={() => handleDelete(it)} />
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-2 p-0 m-0">
        <Button
          label={folderLoading ? "Creating Folder" : "Create Folder +"}
          onClick={createNewFolder}
          isLoading={folderLoading}
          variant="filled"
          color="primary"
          disable={!newFolderName?.trim()}
        />
      </div>
    </Modal>
  );
};

export default WorkspaceUploadModal;
