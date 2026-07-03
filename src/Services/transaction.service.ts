import { AxiosResponse } from "axios";
import { ServerlessSharedCommunity } from "./httpServerless.service";

const TransactionServices = {

    createPaymentInstance(amount: number): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.post(`/transaction/create-payment-intent`, { amount: amount * 100 });
    },
    getPoints(): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/transaction/getpoints`);
    },
    getRecognition(id: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/transaction/getRekognition/${id}`);
    }
    ,
    updatePoints(points: number): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/transaction/updatePoint/${points}`);
    },

    blockTransaction(id: string, status: boolean): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/transaction/block/${id}/${status}`);
    },
    sendPoints(points: number, type: string, recipientIds: Array<string>, message: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.post(`/transaction/sendPoints`, { points: points, type: type, recipientIds: recipientIds, message: message });
    },
    rewardPoints(body): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.post('/transaction/campaing', body)
    }
}

export default TransactionServices;
