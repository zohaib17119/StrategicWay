import { useEffect, useState } from "react";
import Services from "src/Services/fhir.service";
import moment from "moment";
import { toast } from "react-toastify";
import { useAuth } from "src/hooks/useAuth";
import Button from "../common/Button";


const AUTHORIZATION_URL = import.meta.env.VITE_FHIR_AUTHORIZATION_URL

const FhirAuthButton = ({ onLoginSuccess }: { onLoginSuccess?: (accessToken) => void; }) => {
  const [loading, setLoading] = useState(false);
    const { user } = useAuth();

  const urlParams = new URLSearchParams(window.location.search);
  const authorizationCode = urlParams.get("code");

  const [userSyncedData, setSyncedData] = useState(null)

  useEffect(() => {
    if (authorizationCode) {
      getToken(authorizationCode);
    }
    fetchUserPrevFhirData()
  }, [authorizationCode]);

  const fetchUserPrevFhirData = async () => {
    const data = await Services.fetchUser(user?._id, user?.businessId)
    if (data.status == 200) {
      setSyncedData(data?.data?.data)
    }
  }


  const onConnect = () => {
    let fullUrl = AUTHORIZATION_URL + `${window.location.origin}/setting/account-sync`;
    window.open(fullUrl, "_blank");
  };

  const getToken = async (code) => {
    try {
      setLoading(true)
      const data = await Services.getToken(code)
      const patient = await Services.getPatientData(data.access_token);
      const observation = await Services.getPatientObservations(data.access_token, data.patient);
      const appointments = await Services.getPatientAppointments(data.access_token)
      const syncDataResult = await Services.syncData(user?._id, user?.businessId, {
        tokenData: data,
        patient,
        observation,
        appointments,
      })
      await fetchUserPrevFhirData()
      setLoading(false)
      toast.success("FHIR Epic synced successfully");
    } catch (error) {
      setLoading(false)
      console.error("Error fetching token:", error);
    }
  };

  return (
    <>
      <Button
        variant="transparent"
        customClasses="c-primary"
        onClick={onConnect}
        label={!loading ? `Sync FHIR` : "Syncing...."}
      />
      {userSyncedData &&
        <p>
          <span className="f14 c-gray">Last Sync At </span>{" "}
          <span className="f14">{moment(userSyncedData?.updatedAt).format("lll")}</span>
        </p>}
    </>
  );
};


export default FhirAuthButton;
