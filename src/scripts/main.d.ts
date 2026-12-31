export interface TrackerOptions {
  detailed?: boolean
  ignoreLocalhost?: boolean
  ignoreOwnVisits?: boolean
}

export interface RecordAttributes {
  siteLocation: string
  siteReferrer?: string | null
  source?: string | null
  siteLanguage?: string | null
  screenWidth?: number | null
  screenHeight?: number | null
  screenColorDepth?: number | null
  deviceName?: string | null
  deviceManufacturer?: string | null
  osName?: string | null
  osVersion?: string | null
  browserName?: string | null
  browserVersion?: string | null
  browserWidth?: number | null
  browserHeight?: number | null
}

export interface ActionAttributes {
  key: string
  value?: number | null
  details?: string | null
}

export interface Tracking {
  stop(): void
}

export interface Tracker {
  record(domainId: string, attributes?: RecordAttributes, callback?: (recordId: string) => void): Tracking
  updateRecord(recordId: string): Tracking
  action(eventId: string, attributes: ActionAttributes, callback?: (actionId: string) => void): void
  updateAction(actionId: string, attributes: ActionAttributes): void
}

export declare function create(server: string, options?: TrackerOptions): Tracker
export declare function detect(): void
export declare function attributes(detailed?: boolean): RecordAttributes
