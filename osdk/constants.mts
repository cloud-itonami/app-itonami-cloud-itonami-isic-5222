export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5222" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-522-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.portauthorityharborops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5222" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Port Authority & Harbor Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5222 — port authority and harbor operations including navigation-safety scope management, aids-to-navigation inspection, berth/anchorage monitoring, and vessel-movement booking" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/port-authority-harbor-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BerthAssignment": "berthAssignmentId",
  "NavigationSafetyConcern": "concernId",
  "AidsToNavigationFacility": "facilityId",
  "VesselMovementRecord": "movementRecordId",
  "PilotageBooking": "bookingId",
  "NavigationClearanceHistory": "clearanceEntryId"
} as const;
export const ACTION_BINDINGS = {
  "flag-navigation-safety-concern": {
    "objectType": "NavigationSafetyConcern",
    "primaryKey": "concernId"
  },
  "book-pilotage-service": {
    "objectType": "PilotageBooking",
    "primaryKey": "bookingId"
  },
  "record-vessel-movement": {
    "objectType": "VesselMovementRecord",
    "primaryKey": "movementRecordId"
  },
  "schedule-aids-inspection": {
    "objectType": "AidsToNavigationFacility",
    "primaryKey": "facilityId"
  },
  "grant-navigation-clearance": {
    "objectType": "NavigationClearanceHistory",
    "primaryKey": "clearanceEntryId"
  },
  "assign-berth-to-vessel": {
    "objectType": "BerthAssignment",
    "primaryKey": "berthAssignmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
