/**
 * Fixed values the specs select or type.
 *
 * The three ids below are database primary keys, copied from the original
 * spec's selectOption('5') / ('3') / ('12'). They are not labels: when the
 * test DB is reseeded the ids shift, and every test that uses them fails
 * for a reason unrelated to the feature under test.
 *
 * Two ways to make them durable — pick one:
 *  1. Label-driven: select by visible option text instead of value, e.g.
 *     await select.selectOption({ label: 'Test Company' }).
 *  2. Seed-driven: read ids from the test DB fixture and pass them in.
 */
export const COMPANY_ID = '5';
export const PARKING_SYSTEM_ID = '3';
export const FACILITY_ID = '12';

export type CompanyInput = {
  name: string;
};

export type FacilityInput = {
  name: string;
  location: string;
  companyId: string;
};

export type ParkingAreaInput = {
  companyId: string;
  parkingSystemId: string;
  facilityId: string;
  name: string;
  facilityCode: string;
  level: string;
  maxCarCapacity: string;
  maxMotorcycleCapacity: string;
  operationStartTime: string;
  operationEndTime: string;
  mallClassificationHours: string;
  /** Omit to leave the grace-period toggle off. */
  gracePeriodMessage?: string;
};

export type SettingInput = {
  category: string;
  key: string;
  value: string;
  description: string;
};

export type ParkingSystemInput = {
  name: string;
  code: string;
  /** Label typed into the Generate New Token dialog. */
  tokenLabel: string;
};

export type ActivityLogFilter = {
  date: string;
  userId: string;
  facilityName: string;
  searchTerm: string;
  
};

export type UserEditInput = {
  companyId: string;
  parkingSystemId: string;
};


type TestData = {
  company: CompanyInput;
  facility: FacilityInput;
  parkingArea: ParkingAreaInput;
  setting: SettingInput;
  parkingSystem: ParkingSystemInput;
  parkingTicket: { plateNumber: string };
  payment: { reference: string };
  activityLog: ActivityLogFilter;
  subscriber: { name: string; searchTerm: string };
  user: {
    name: string;
    searchTerm: string;
    companyId: string;
    parkingSystemId: string;
  };
};


export const TEST_DATA: TestData = {
  company: {
    name: 'Test Company',
  },
  facility: {
    name: 'Test Facility',
    location: 'Manila',
    companyId: COMPANY_ID,
  },
  parkingArea: {
    companyId: COMPANY_ID,
    parkingSystemId: PARKING_SYSTEM_ID,
    facilityId: FACILITY_ID,
    name: 'Test Parking Area',
    facilityCode: 'TPAR',
    level: 'Metro base',
    maxCarCapacity: '1000',
    maxMotorcycleCapacity: '800',
    operationStartTime: '07:00',
    operationEndTime: '22:00',
    mallClassificationHours: '15',
    gracePeriodMessage: 'Exit within 15 minutes grace period!',
  },
  setting: {
    category: 'integration',
    key: '12345',
    value: 'test12345test',
    description: 'for testing only',
  },
    parkingSystem: {
    name: 'Test Parking System',
    code: 'TPS1',
    tokenLabel: 'Test Token',
  },
  parkingTicket: {
    plateNumber: '279XXT',
  },
  payment: {
    reference: '279XXT',
  },
   activityLog: {
    date: '2026-12-22',
    userId: '1',
    facilityName: 'SM Nuvali',
    searchTerm: 'CREATE',
  },


  subscriber: {
    name: 'Renier Jimenez',
    searchTerm: 'Renier',
  },
  user: {
    name: 'Renier',
    searchTerm: 'Renier',
    companyId: '2',
    parkingSystemId: '1',
  },

};
