import axios from "axios";
import requests from './http.service';
import { AxiosResponse } from 'axios'

const CLIENT_ID = import.meta.env.VITE_FHIR_CLIENT_ID
const TOKEN_URL = import.meta.env.VITE_FHIR_TOKEN_URL
const CLIENT_SECRET = import.meta.env.VITE_FHIR_CLIENT_SECRET
const REDIRECT_URI =  `${window.location.origin}/setting/account-sync`

const transformFHIRToPatientResource = (fhirResponse) => {
  const patientEntry = fhirResponse.entry.find(
    (entry) => entry.resource.resourceType === "Patient"
  );

  if (!patientEntry || patientEntry.resource.resourceType !== "Patient") {
    throw new Error("Patient resource not found in the FHIR response.");
  }

  const fhirPatient = patientEntry.resource;

  const transformedPatient = {
    id: fhirPatient.id || "",
    active: fhirPatient.active || false,
    name:
      fhirPatient.name?.map((name) => ({
        family: name.family || "",
        given: name.given || [],
        text: name.text || "",
        use: name.use || "",
      })) || [],
    gender: fhirPatient.gender || "",
    birthDate: fhirPatient.birthDate || "",
    deceasedBoolean: fhirPatient.deceasedBoolean || false,
    address:
      fhirPatient.address?.map((address) => ({
        use: address.use || "",
        line: address.line || [],
        city: address.city || "",
        district: address.district || "",
        state: address.state || "",
        postalCode: address.postalCode || "",
        country: address.country || "",
        period: {
          start: address.period?.start || "",
          end: address.period?.end || "",
        },
      })) || [],
    telecom:
      fhirPatient.telecom?.map((contact) => ({
        system: contact.system || "",
        value: contact.value || "",
        use: contact.use || "",
        rank: contact.rank || 1,
      })) || [],
    maritalStatus: fhirPatient.maritalStatus?.text || "",
    communication:
      fhirPatient.communication?.map((communication) => ({
        language: communication.language?.text || "",
        preferred: communication.preferred || false,
      })) || [],
    managingOrganization: fhirPatient.managingOrganization?.display || "",
    generalPractitioner:
      fhirPatient.generalPractitioner?.map((practitioner) => ({
        display: practitioner.display || "",
        type: practitioner.type || "",
        reference: practitioner.reference || "",
      })) || [],
  };

  return transformedPatient;
};

const processVitals = (entries) => {
  return entries.reduce(
    (acc, entry) => {
      const resource = entry.resource;
      const date = new Date(resource.effectiveDateTime);
      const formattedDate = `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;

      // Extract the type of vital sign
      const vitalType = resource?.code?.text;

      // Process different vital types
      if (vitalType === "Blood Pressure") {
        const systolic = resource.component.find((c) =>
          c.code.coding.some((coding) => coding.code === "8480-6")
        )?.valueQuantity.value;
        const diastolic = resource.component.find((c) =>
          c.code.coding.some((coding) => coding.code === "8462-4")
        )?.valueQuantity.value;

        acc.bloodPressure.push({
          date: formattedDate,
          timestamp: date.getTime(),
          systolic,
          diastolic,
          value: `${systolic}/${diastolic}`,
          patient: resource?.subject?.display,
          department: resource?.encounter?.display,
        });
      } else if (vitalType === "Pulse") {
        acc.pulse.push({
          date: formattedDate,
          timestamp: date.getTime(),
          value: resource.valueQuantity?.value,
          patient: resource?.subject?.display,
          department: resource?.encounter?.display,
        });
      } else if (vitalType === "Weight") {
        acc.weight.push({
          date: formattedDate,
          timestamp: date.getTime(),
          value: resource.valueQuantity?.value,
          patient: resource?.subject?.display,
          department: resource?.encounter?.display,
        });
      } else {
        if (acc?.[vitalType]) {
          acc?.[vitalType].push({
            date: formattedDate,
            timestamp: date.getTime(),
            value: resource.valueQuantity?.value,
            patient: resource?.subject?.display,
            department: resource?.encounter?.display,
          });
        } else {
          acc[vitalType] = [
            {
              date: formattedDate,
              timestamp: date.getTime(),
              value: resource.valueQuantity?.value,
              patient: resource?.subject?.display,
              department: resource?.encounter?.display,
            },
          ];
        }
      }

      return acc;
    },
    {
      bloodPressure: [],
      pulse: [],
      weight: [],
    }
  );
};

function transformFHIRAppointments(data) {
    if (data.resourceType !== "Bundle" || !data.entry) {
      console.error("Invalid FHIR data");
      return;
    }
  
    const appointments = data.entry
      .filter((entry) => entry.resource.resourceType === "Appointment")
      .map((entry) => {
        const resource = entry.resource;
        const appointment = {
          id: resource.id,
          status: resource.status,
          serviceCategory: resource.serviceCategory?.[0]?.coding?.[0]?.display || "N/A",
          serviceType: resource.serviceType?.[0]?.coding?.[0]?.display || "N/A",
          appointmentType: resource.appointmentType?.coding?.[0]?.display || "N/A",
          start: resource.start,
          end: resource.end,
          duration: resource.minutesDuration,
          created: resource.created,
          patientInstruction: resource.patientInstruction || "N/A",
          participants: resource.participant.map((participant) => ({
            actorDisplay: participant.actor.display,
            actorReference: participant.actor.reference,
            required: participant.required,
            status: participant.status,
            periodStart: participant.period?.start || "N/A",
            periodEnd: participant.period?.end || "N/A",
          })),
        };
        return appointment;
      });
  
  
    return { appointments };
}
  
const Services = {
  getToken: async (code) => {
    try {
      const response = await axios.post(
        TOKEN_URL,
        new URLSearchParams({
          grant_type: "authorization_code",
          code,
          redirect_uri: REDIRECT_URI,
        }),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${btoa(`${CLIENT_ID}:${CLIENT_SECRET}`)}`, // Basic Auth
          },
        }
      );
      const data = response.data;
      return data;
    } catch (error) {
      console.error("Error fetching token:", error);
    }
  },

  getPatientData: async (token) => {
    try {
      const response = await axios.get(
        "https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/R4/Patient/",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return transformFHIRToPatientResource(response.data);
    } catch (error) {
      console.error("FHIR getPatientData error", error);
    }
  },

  getPatientObservations: async (token, patient) => {
    try {
      const response = await axios.get(
        `https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/R4/Observation?patient=${patient}&category=vital-signs`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return processVitals(response.data?.entry);
    } catch (error) {
      console.error("FHIR getPatientObservations error", error);
    }
  },

  getPatientAppointments: async (token) => {
    try {
        const response = await axios.get(
          `https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/R4/Appointment`,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
  
        return transformFHIRAppointments(response.data);
      } catch (error) {
        console.error("FHIR getPatientObservations error", error);
      }
  },

  syncData: async (userId: string, businessId, data): Promise<AxiosResponse> => {
    return requests.post(`fhir/sync/`, {
      userId: userId,
      businessId: businessId,
      data: {
        patient: data,
      },
    });
  },
  fetchUser: async (userId: string, businessId: string): Promise<AxiosResponse> => {
    return await requests.get(`fhir/fetchUser/${userId}/${businessId}`);
  },
};

export default Services;
