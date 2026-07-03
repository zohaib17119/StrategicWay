import requests from "./http.service";
import { AxiosResponse } from "axios";
import { ServerlessSharedSocialStrategy } from "./httpServerless.service";

export type AdTemplateDTO = {
    name: string;
    type: string;
    url: string;
    thumbnail?: string;
    industryName?: string;
};

const AdTemplatesService = {
    getAll(): Promise<AxiosResponse<{ data?: AdTemplateDTO[] }>> {
        return ServerlessSharedSocialStrategy.get("/ad-templates");
    },
    create(data: AdTemplateDTO): Promise<AxiosResponse> {
        return ServerlessSharedSocialStrategy.post("/ad-templates", data);
    },
};

export default AdTemplatesService;
