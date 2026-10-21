import { IGetOperationalAlertsResponse } from "@/types";

export const DUMMY_OPERATIONAL_ALERTS: IGetOperationalAlertsResponse["data"] = {
  estateName: "Phoenix Park Village 1",
  statusMessage: "All estate systems operational • Live sync active",
  alerts: [
    {
      _id: "alert-verifications",
      kind: "VERIFICATIONS",
      title: "3 Resident Verifications Pending",
      description: "Proof of ownership & TRN documents submitted for Community review.",
      tone: "amber",
    },
    {
      _id: "alert-bank",
      kind: "BANK_RECONCILIATION",
      title: "Bank Reconciliation Ready for Sign-Off",
      description: "NCB September Statement tie-out prepared by Treasurer.",
      tone: "green",
    },
  ],
};
