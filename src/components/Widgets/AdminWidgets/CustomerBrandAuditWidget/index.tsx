import React, { memo, useCallback, useDeferredValue, useEffect, useRef, useState, } from "react";
import Styles from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { TbEdit } from "react-icons/tb";
import { Col, Row } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { handleCultureStrategy } from "src/store/apps/categories";
import { useSearchParams } from "react-router-dom";
import { customerBrandAuditMeta } from "src/constants/CustomerBrandAudit";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'

type AuditDescription = { text: string; answer?: string };
type AuditItem = { _id: string; heading: string; description: AuditDescription };
type Props = {
  _id: string;
  type: string;
  subcategory?: { icon?: string; title?: string };
  question?: string;
  answers?: { answer?: AuditItem[] };
};

function CustomerBrandAuditWidgetBase(props: Props) {
  const prevSigRef = useRef<string>("");
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const facing = searchParams.get("facing") || "EMPLOYEE";

  const iconSrc = props?.subcategory?.icon || "";
  const title = props?.subcategory?.title || "";
  const questionText = props?.question || "";
  const incomingAnswer = props?.answers?.answer;

  const [editingId, setEditingId] = useState<string | null>(null);
  const [items, setItems] = useState<AuditItem[]>([]);
  const [originalById, setOriginalById] = useState<Record<string, string>>({});
  const deferredItems = useDeferredValue(items);

  useEffect(() => {
    if (incomingAnswer?.length) {
      setItems(incomingAnswer);
    } else if (!items.length) {
      setItems(customerBrandAuditMeta);
    }
  }, [incomingAnswer]);

  const handleEditOrSave = useCallback((id: string, current: string) => {
    setEditingId((prev) => {
      if (prev === id) return null;
      setOriginalById((map) => ({ ...map, [id]: current || "" }));
      return id;
    });
  }, []);

  const handleCancel = useCallback((id: string) => {
    const original = originalById[id] ?? "";
    setItems((prev) => prev?.map((it) => it?._id === id ? { ...it, description: { ...it.description, answer: original } } : it));
    setEditingId(null);
  }, [originalById]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>, id: string) => {
    const { value } = e.target;
    setItems((prev) => prev?.map((it) => it?._id === id ? { ...it, description: { ...it?.description, answer: value } } : it)
    );
  }, []);


  useEffect(() => {
    if (!props?._id) return;
    const signature = JSON.stringify(deferredItems?.map(({ _id, description }) => ({ _id, answer: description?.answer ?? "" })));
    if (signature === prevSigRef.current) return;
    prevSigRef.current = signature;

    dispatch(
      handleCultureStrategy({
        question: props?._id,
        answer: deferredItems,
        facing,
        type: props?.type,
      })
    );
  }, [dispatch, deferredItems, facing, props?._id, props?.type]);

  const hasItems = deferredItems?.length > 0;

  return (
    <>
      <div className={Styles.CustomerAuditBoxMainWrapper}>
        <div className={Styles.CustomerAuditIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={iconSrc} alt="Question" />
        </div>
        <div className={Styles.CustomerAuditBoxMain}>
          <div className={Styles.CustomerAuditHeadingMain}>
            <Heading label={title} />
          </div>
          {questionText && (
            <div className={Styles.CustomerAuditQuestionBoxText}>
              <p>{questionText}</p>
            </div>
          )}
        </div>
      </div>

      {hasItems && (
        <div className={Styles.BrandAuditAnswerBoxMainWrapper}>
          <Row>
            {deferredItems?.map((item) => {
              const isEditing = editingId === item?._id;
              const currentAnswer = item?.description?.answer || "";
              return (
                <Col sm={12} md={12} lg={6} xl={6} key={item?._id}>
                  <div className={Styles.BrandAuditAnswerBoxMain}>
                    <div className={Styles.AnswerHeading}>
                      <Heading label={item?.heading} variant="heading4" />
                    </div>

                    <div className={Styles.Description}>
                      <p>{item?.description?.text}</p>

                      <div
                        className={
                          isEditing
                            ? Styles.TextEditorMainWrapperWhiteBg
                            : Styles.TextEditorMainWrapper
                        }
                      >
                        <textarea
                          className={
                            isEditing ? Styles.TextEditorWhiteBg : Styles.TextEditor
                          }
                          disabled={!isEditing}
                          placeholder="Enter your value here"
                          value={currentAnswer}
                          onChange={(e) => handleChange(e, item?._id)}
                        />

                        <div className={Styles.ActionButtons}>
                          <span
                            className={Styles.EditIcon}
                            onClick={() => handleEditOrSave(item?._id, currentAnswer)}
                          >
                            <IconButton
                              icon={<TbEdit />}
                              content={isEditing ? "Save" : "Edit"}
                              customClass="adjustThePadding cultureditbtn"
                              tooltipPlacement="auto"
                            />
                          </span>

                          {isEditing && (
                            <Button
                              label="Cancel"
                              variant="transparent"
                              color="secondary"
                              size="sizeAuto"
                              className="f9 mt-4"
                              onClick={() => handleCancel(item?._id)}
                              type="button"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
        </div>
      )}
    </>
  );
}

export default memo(CustomerBrandAuditWidgetBase);