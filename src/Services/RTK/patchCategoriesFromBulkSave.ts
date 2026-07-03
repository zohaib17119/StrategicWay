import type { AppDispatch } from "src/store";
import { cfyCategoriesAPI } from "./cfyAPI";
import type { Category, GetCategoriesArgs } from "./CategoriesService";

/** One row from POST /v1/bcsanswer/bulk (or bulk-user) `data.entity` */
export type BulkSaveAnswerEntity = {
  _id?: string;
  questionId?: string;
  answer?: unknown;
  type?: string;
  facing?: string;
  businessId?: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
};

function mergeQuestionAnswersFromEntity(questionDraft: any, entity: BulkSaveAnswerEntity) {
  if (!questionDraft) return;
  const prev = questionDraft.answers && typeof questionDraft.answers === "object" ? questionDraft.answers : {};
  questionDraft.answers = {
    ...prev,
    _id: entity._id,
    answer: entity.answer,
    questionId: entity.questionId,
    type: entity.type,
    facing: entity.facing,
    ...(entity.businessId != null ? { businessId: entity.businessId } : {}),
    ...(entity.createdBy != null ? { createdBy: entity.createdBy } : {}),
    ...(entity.updatedBy != null ? { updatedBy: entity.updatedBy } : {}),
    ...(entity.isDeleted != null ? { isDeleted: entity.isDeleted } : {}),
    ...(entity.createdAt != null ? { createdAt: entity.createdAt } : {}),
    ...(entity.updatedAt != null ? { updatedAt: entity.updatedAt } : {}),
  };
}

/** Immer-safe: mutates category tree in place */
export function applyBulkEntitiesToCategoriesDraft(draft: Category | undefined, entities: BulkSaveAnswerEntity[]) {
  if (!Array.isArray(draft) || !entities?.length) return;
  for (const entity of entities) {
    const qid = entity.questionId;
    if (qid == null) continue;
    const qidStr = String(qid);
    let found = false;
    for (const cat of draft) {
      const subs = cat?.subCategories;
      if (!Array.isArray(subs)) continue;
      for (const sub of subs) {
        const q = sub?.questions;
        if (q && String(q._id) === qidStr) {
          mergeQuestionAnswersFromEntity(q, entity);
          found = true;
          break;
        }
      }
      if (found) break;
    }
  }
}

type PatchOpts = {
  isAdmin: boolean;
  /** EMPLOYEE | CUSTOMER for admin bulk; ignored for user bulk */
  facing?: string | null;
  entities: BulkSaveAnswerEntity[];
};

/**
 * Merge bulk-save `data.entity` into RTK caches so UI shows new answer `_id`s without refetching the full tree.
 * Patches `getAllCategories` / `getAllUserCategories` and matching `getCategories` subscription keys.
 */
export function patchCategoriesCacheAfterBulkSave(dispatch: AppDispatch, { isAdmin, facing, entities }: PatchOpts) {
  if (!entities?.length) return false;

  if (isAdmin) {
    const f = (facing || "EMPLOYEE").toUpperCase();
    dispatch(
      cfyCategoriesAPI.util.updateQueryData("getAllCategories", { facing: f }, (draft) => {
        applyBulkEntitiesToCategoriesDraft(draft as Category, entities);
      })
    );
    dispatch(
      cfyCategoriesAPI.util.updateQueryData("getCategories", { isAdmin: true, facing: f }, (draft) => {
        applyBulkEntitiesToCategoriesDraft(draft as Category, entities);
      })
    );
    return true;
  }

  dispatch(
    cfyCategoriesAPI.util.updateQueryData("getAllUserCategories", undefined, (draft) => {
      applyBulkEntitiesToCategoriesDraft(draft as Category, entities);
    })
  );

  const userArgs: GetCategoriesArgs[] = [
    { isAdmin: false, facing: "EMPLOYEE" },
    { isAdmin: false, facing: "CUSTOMER" },
    { isAdmin: false },
  ];
  for (const arg of userArgs) {
    dispatch(
      cfyCategoriesAPI.util.updateQueryData("getCategories", arg, (draft) => {
        applyBulkEntitiesToCategoriesDraft(draft as Category, entities);
      })
    );
  }
  return true;
}
