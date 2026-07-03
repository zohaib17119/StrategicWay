export const StatusCode = {
    "SUCCESS": '10000',
    "FAILURE": '10001',
    "RETRY": '10002',
    "INVALID_ACCESS_TOKEN": '10003',
}

/** True when API indicates success: backend uses statusCode '10000', serverless uses HTTP status 200/201 in body */
export function isSuccessResponse(payload: { statusCode?: string; status?: number } | null | undefined): boolean {
    if (!payload) return false;
    if (payload.statusCode === StatusCode.SUCCESS) return true;
    if (payload.status === 200 || payload.status === 201) return true;
    return false;
}