import { useEffect, useState } from "react";
import { useMergeLink } from "@mergeapi/react-merge-link";
import { useCallback } from "react";
import Button from "../common/Button";
import MergeServices from "src/Services/merge.service";
import { useBusiness } from "src/hooks/form/useBusiness";
import { useAuth } from "src/hooks/useAuth";

type MergeLinkType = "hris" | "crm" | "accounting";

type MergeAuthButtonProps = {
  linkType: MergeLinkType;
  connectLabel?: string;
  syncLabel?: string;
};

const MergeAauthButton = ({ linkType, connectLabel = "Connect", syncLabel }: MergeAuthButtonProps) => {
  const [linkToken, setLinkToken] = useState("");
  const [accountToken, setAccountToken] = useState('');
  const { getEmployeesUsingMerge, disconnectMerge, getBusinessDetails, getMSData, store: { business, disconnectStatus } } = useBusiness(null)
    const { user } = useAuth();


  const onSuccess = useCallback(async (public_token) => {
    try {
      const result = await MergeServices.getAccountToken(
        public_token,
        user?.businessId,
        linkType
      );
      const accToken = result.data?.data?.accountToken;
      setAccountToken(accToken)
      getBusinessDetails()
    } catch (error) {
      console.log('error');
    }
  }, [linkType, user?.businessId]);

  const { open, isReady, error } = useMergeLink({
    linkToken: linkToken,
    onSuccess,
    onExit: () => {
      createLinkToken()
    }
  });

  const getEmployeesData = async (accountToken: string) => {
    await getEmployeesUsingMerge(accountToken)
  }

  const getAccountingData = async (accountToken: string) => {
    await MergeServices.getAccountingData(accountToken)
  }

  const createLinkToken = async () => {
    try {
      const result = await MergeServices.createLinkToken(
        user?.email,
        user?.business?.name,
        user?.businessId,
        linkType
      );
      const linkToken = result.data?.data?.linkToken;
      setLinkToken(linkToken);
    } catch (error) {
      console.log("error", error?.response?.data?.message);
    }
  };

  useEffect(() => {
    getBusinessDetails()
  }, [])

  useEffect(() => {
    if (!business) return
    const accessTok = business?.info?.merge?.find(
      (info) => (info.type == linkType && info.accountToken
      ))?.accountToken
    setAccountToken(accessTok);
  }, [business]);

  useEffect(() => {
    if (!accountToken) {
      createLinkToken();
    }
  }, [accountToken]);

  const onDisconnect = () => {
    disconnectMerge(linkType).then(({ payload }) => {
      if (payload?.statusCode === "10000") {
        getBusinessDetails()
        setAccountToken('')
      }
    })
  }


  return (
    <>
      {accountToken ?
        <Button onClick={() => onDisconnect()} label="Disconnect" isLoading={disconnectStatus === "pending"} disable={disconnectStatus === "pending"} />
        :
        <Button onClick={open} label={isReady ? connectLabel : "Loading...."} />
      }
      {
        accountToken ?
          <>
            {
              linkType == "crm" ?
                <Button onClick={() => getMSData(accountToken)} label={syncLabel ?? "Get Data"} color="secondary" />
                : linkType == "accounting" ?
                <Button onClick={() => getAccountingData(accountToken)} label={syncLabel ?? "Sync Data"} color="secondary" />
                :
                <Button onClick={() => getEmployeesData(accountToken)} label={syncLabel ?? "Get Employees"} color="secondary" />
            }
          </>
          :
          ''
      }
    </>
  );
};

export default MergeAauthButton;
