import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5222 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBerthAssignment = defineObject({
  apiName: "BerthAssignment",
  displayName: "Berth Assignment",
  pluralDisplayName: "Berth Assignments",
  description: "A record of a specific berth allocated to a vessel for loading, unloading, or layover, including timing and tug/pilot requirements.",
  primaryKeyPropertyApiName: "berthAssignmentId",
  titlePropertyApiName: "berthAssignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    berthAssignmentId: str(),
    vesselImoNumber: str(),
    berthNumber: str(),
    arrivalTimestamp: ts(),
    departureTimestamp: ts(),
    tugRequired: bool(),
    pilotRequired: bool(),
    movementRecordId: str(),
    clearanceEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNavigationSafetyConcern = defineObject({
  apiName: "NavigationSafetyConcern",
  displayName: "Navigation Safety Concern",
  pluralDisplayName: "Navigation Safety Concerns",
  description: "A flagged concern regarding navigation hazards, restricted zones, or safety deviations within the port authority's scope.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severityLevel: int(),
    locationCoordinates: str(),
    reportedByOperatorId: str(),
    reportTimestamp: ts(),
    resolved: bool(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAidsToNavigationFacility = defineObject({
  apiName: "AidsToNavigationFacility",
  displayName: "Aids to Navigation Facility",
  pluralDisplayName: "Aids to Navigation Facilitys",
  description: "A physical aid-to-navigation asset (buoy, lighthouse, beacon, signal station) under port authority inspection and maintenance coordination.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityType: str(),
    lastInspectionTimestamp: ts(),
    inspectionResult: str(),
    roboticsAssisted: bool(),
    maintenanceDueDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselMovementRecord = defineObject({
  apiName: "VesselMovementRecord",
  displayName: "Vessel Movement Record",
  pluralDisplayName: "Vessel Movement Records",
  description: "A booking and reconciliation record tracking a vessel's entry, transit, and exit through the port authority's controlled waters.",
  primaryKeyPropertyApiName: "movementRecordId",
  titlePropertyApiName: "movementRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    movementRecordId: str(),
    vesselName: str(),
    entryTimestamp: ts(),
    exitTimestamp: ts(),
    reconciliationStatus: str(),
    clearanceGranted: bool(),
    bookingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPilotageBooking = defineObject({
  apiName: "PilotageBooking",
  displayName: "Pilotage Booking",
  pluralDisplayName: "Pilotage Bookings",
  description: "A scheduling record for pilot or towage services requested by a vessel operator within the harbor operations scope.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    requestedVesselImo: str(),
    requestedStartTimestamp: ts(),
    assignedPilotId: str(),
    bookingStatus: str(),
    feeAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNavigationClearanceHistory = defineObject({
  apiName: "NavigationClearanceHistory",
  displayName: "Navigation Clearance History",
  pluralDisplayName: "Navigation Clearance Historys",
  description: "An immutable audit-ledger entry recording navigation-safety clearance decisions made by qualified operators within the port authority's governance scope.",
  primaryKeyPropertyApiName: "clearanceEntryId",
  titlePropertyApiName: "clearanceEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    clearanceEntryId: str(),
    decisionTimestamp: ts(),
    decisionOutcome: str(),
    operatorSignatureId: str(),
    relatedConcernId: str(),
    immutable: bool(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselMovementToBerthAssignment = defineLink({
  apiName: "vesselMovementToBerthAssignment",
  one: {
    object: objVesselMovementRecord,
    metadata: {
      apiName: "berthAssignments",
      displayName: "berthAssignments",
      pluralDisplayName: "berthAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBerthAssignment,
    metadata: {
      apiName: "movementRecords",
      displayName: "movementRecords",
      pluralDisplayName: "movementRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "movementRecordId",
});

export const linkNavigationSafetyConcernToClearanceHistory = defineLink({
  apiName: "navigationSafetyConcernToClearanceHistory",
  one: {
    object: objNavigationSafetyConcern,
    metadata: {
      apiName: "clearanceEntries",
      displayName: "clearanceEntries",
      pluralDisplayName: "clearanceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNavigationClearanceHistory,
    metadata: {
      apiName: "concern",
      displayName: "concern",
      pluralDisplayName: "concern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const linkPilotageBookingToVesselMovementRecord = defineLink({
  apiName: "pilotageBookingToVesselMovementRecord",
  one: {
    object: objPilotageBooking,
    metadata: {
      apiName: "movementRecords",
      displayName: "movementRecords",
      pluralDisplayName: "movementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselMovementRecord,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkAidsToNavigationFacilityToNavigationSafetyConcer = defineLink({
  apiName: "aidsToNavigationFacilityToNavigationSafetyConcer",
  one: {
    object: objAidsToNavigationFacility,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNavigationSafetyConcern,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkNavigationClearanceHistoryToBerthAssignment = defineLink({
  apiName: "navigationClearanceHistoryToBerthAssignment",
  one: {
    object: objNavigationClearanceHistory,
    metadata: {
      apiName: "berthAssignments",
      displayName: "berthAssignments",
      pluralDisplayName: "berthAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBerthAssignment,
    metadata: {
      apiName: "clearanceEntries",
      displayName: "clearanceEntries",
      pluralDisplayName: "clearanceEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "clearanceEntryId",
});

export const actionFlagNavigationSafetyConcern = defineCreateObjectAction({
  objectType: objNavigationSafetyConcern,
  apiName: "flag-navigation-safety-concern",
  displayName: "Flag Navigation Safety Concern",
  description: "Creates a new navigation safety concern record with severity classification per the incident-severity DMN, assigned to the reporting qualified operator.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severityLevel: reqInt(),
    locationCoordinates: reqStr(),
    reportedByOperatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBookPilotageService = defineCreateObjectAction({
  objectType: objPilotageBooking,
  apiName: "book-pilotage-service",
  displayName: "Book Pilotage Service",
  description: "Initiates a pilotage booking for a vessel, validating the vessel's IMO number and checking berth availability before confirming the request.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    requestedVesselImo: reqStr(),
    requestedStartTimestamp: reqTs(),
    assignedPilotId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordVesselMovement = defineCreateObjectAction({
  objectType: objVesselMovementRecord,
  apiName: "record-vessel-movement",
  displayName: "Record Vessel Movement",
  description: "Logs a vessel's entry or exit from controlled waters, triggering reconciliation workflow and linking to any existing berth assignments.",
  status: "active",
  parameterConfiguration: {
    movementRecordId: reqStr(),
    vesselName: reqStr(),
    entryTimestamp: reqTs(),
    exitTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleAidsInspection = defineCreateObjectAction({
  objectType: objAidsToNavigationFacility,
  apiName: "schedule-aids-inspection",
  displayName: "Schedule Aids-to-Navigation Inspection",
  description: "Schedules a robotics-assisted inspection for an aids-to-navigation facility, updating the maintenance due date and inspection result upon completion.",
  status: "active",
  parameterConfiguration: {
    facilityId: reqStr(),
    facilityType: reqStr(),
    lastInspectionTimestamp: reqTs(),
    inspectionResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantNavigationClearance = defineCreateObjectAction({
  objectType: objNavigationClearanceHistory,
  apiName: "grant-navigation-clearance",
  displayName: "Grant Navigation Clearance",
  description: "Records an immutable audit-ledger entry for a navigation clearance decision, requiring qualified operator identity verification and linking to relevant safety concerns.",
  status: "active",
  parameterConfiguration: {
    clearanceEntryId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    operatorSignatureId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignBerthToVessel = defineCreateObjectAction({
  objectType: objBerthAssignment,
  apiName: "assign-berth-to-vessel",
  displayName: "Assign Berth to Vessel",
  description: "Allocates a specific berth to a vessel for a defined time window, checking for conflicts with existing assignments and verifying tug/pilot requirements.",
  status: "active",
  parameterConfiguration: {
    berthAssignmentId: reqStr(),
    vesselImoNumber: reqStr(),
    berthNumber: reqStr(),
    arrivalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
