import { FiUpload } from "react-icons/fi";
import Button from "../../Button";
import Styles from "./styles.module.scss";
import { ImAttachment } from "react-icons/im";
import React, { useCallback, useId, useRef, useState } from "react";

interface IFileUploader {
  labelOftheButton?: string;
  acceptExtension?: string;
  multiple?: boolean;
  singlefFileUrl?: string;
  size?: string;
  customClass?:string;
  getUploadedFile: (e: React.ChangeEvent<HTMLInputElement>) => void,
  notAlloed?: boolean
}

function fileMatchesAccept(file: File, accept: string | undefined): boolean {
  if (!accept || accept === "*/*") return true;
  const tokens = accept.split(",").map((t) => t.trim());
  return tokens.some((token) => {
    if (token.endsWith("/*")) {
      const prefix = token.slice(0, -1);
      return file.type.startsWith(prefix);
    }
    if (token.startsWith(".")) {
      return file.name.toLowerCase().endsWith(token.toLowerCase());
    }
    return file.type === token;
  });
}

const FileUploader = ({ customClass , size , labelOftheButton = "Upload an attachment", multiple = false, getUploadedFile,acceptExtension , notAlloed, ...props }: IFileUploader) => {
  const uploadV = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const applyFilesAndNotify = useCallback(
    (files: FileList | File[]) => {
      const input = inputRef.current;
      if (!input || notAlloed) return;
      const list = Array.from(files);
      const accepted = list.filter((f) => fileMatchesAccept(f, acceptExtension));
      if (accepted.length === 0) return;
      const toAssign = multiple ? accepted : [accepted[0]];
      const dt = new DataTransfer();
      toAssign.forEach((f) => dt.items.add(f));
      input.files = dt.files;
      getUploadedFile({
        target: input,
        currentTarget: input,
      } as React.ChangeEvent<HTMLInputElement>);
    },
    [acceptExtension, getUploadedFile, multiple, notAlloed]
  );

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const onDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const related = e.relatedTarget as Node | null;
    if (related && e.currentTarget.contains(related)) return;
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      applyFilesAndNotify(e.dataTransfer.files);
    }
  };

  return (
    <div>
      <label
        htmlFor={uploadV}
        onDragOver={onDragOver}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`${Styles.uploaderLabel} ${Styles[customClass]} ${Styles[size]} d-flex flex-column align-items-center ${isDragging ? Styles.dragActive : ""}`}
      >
        {
          props.singlefFileUrl ?
            <img fetchPriority="high" decoding="async"src={props.singlefFileUrl} className={Styles.urlFile} key={Math.random()} />
            :
            <span className={`d-block c-primary mb-2 ${Styles.attachIconwrap}`}>
              <ImAttachment className={Styles.attactIcon} />
            </span>
        }

        <Button
          label={labelOftheButton}
          icon={<FiUpload />}
          customClasses="flex-row-reverse gap-2"
          disable={notAlloed}
        /> 
        <input
          ref={inputRef}
          id={uploadV}
          type="file"
          style={{ width: "0px", height: "0px", visibility: "hidden" }}
          accept={acceptExtension}
          onChange={getUploadedFile}
          multiple={multiple}
        />
        <span className="c-gray d-block graphik-light f16">or drag an attachment here</span>
      </label>
    </div>
  );
};

export default FileUploader;
