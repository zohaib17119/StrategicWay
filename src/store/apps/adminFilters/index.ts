import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FilterState {
  facility: {
    key: string;
    label: string;
    _id: string | null;
  };
  verificationFilter: {
    key: string;
    label: string;
    value: boolean | null;
  };
  vendor: {
    key: string;
    label: string;
    _id: string | null;
  };
  dateRange: {
    start: string;
    end: string;
  };
  debouncedFilters: {
    startDate: string;
    endDate: string;
    facilityName: string | null;
    verified: boolean | null;
    vendorId?: string | null; // Optional for vendors log
  };
}

const getDefaultDateRange = () => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  
  // Get first day of 2 months ago
  // If current month is 0 (Jan), 2 months ago is month 10 (Nov) of previous year
  // If current month is 1 (Feb), 2 months ago is month 11 (Dec) of previous year
  // Otherwise, subtract 2 from current month
  let targetMonth = currentMonth - 2;
  let targetYear = currentYear;
  
  if (targetMonth < 0) {
    targetMonth = targetMonth + 12;
    targetYear = targetYear - 1;
  }
  
  const firstDayOfTargetMonth = new Date(targetYear, targetMonth, 1);
  
  // Format dates as YYYY-MM-DD using local timezone to avoid UTC conversion issues
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  
  const startDate = formatDate(firstDayOfTargetMonth);
  const endDate = formatDate(currentDate);
  
  return {
    start: startDate,
    end: endDate
  };
};

interface AdminFiltersState {
  facilityTable: FilterState;
  vendorsLog: FilterState;
}

const getDefaultFilterState = (): FilterState => {
  const defaultDateRange = getDefaultDateRange();
  
  return {
    facility: {
      key: "default-facility",
      label: "All Facilities",
      _id: null,
    },
    verificationFilter: {
      key: "all",
      label: "All",
      value: null,
    },
    vendor: {
      key: "default-vendor",
      label: "All Vendors",
      _id: null,
    },
    dateRange: defaultDateRange,
    debouncedFilters: {
      startDate: defaultDateRange.start,
      endDate: defaultDateRange.end,
      facilityName: null,
      verified: null,
    },
  };
};

const initialState: AdminFiltersState = {
  facilityTable: getDefaultFilterState(),
  vendorsLog: getDefaultFilterState(),
};

const adminFiltersSlice = createSlice({
  name: 'adminFilters',
  initialState,
  reducers: {
    // Facility Table Actions
    setFacilityTableFacility: (state, action: PayloadAction<FilterState['facility']>) => {
      state.facilityTable.facility = action.payload;
    },
    setFacilityTableVerificationFilter: (state, action: PayloadAction<FilterState['verificationFilter']>) => {
      state.facilityTable.verificationFilter = action.payload;
    },
    setFacilityTableDateRange: (state, action: PayloadAction<FilterState['dateRange']>) => {
      state.facilityTable.dateRange = action.payload;
    },
    setFacilityTableDebouncedFilters: (state, action: PayloadAction<FilterState['debouncedFilters']>) => {
      state.facilityTable.debouncedFilters = action.payload;
    },
    resetFacilityTableFilters: (state) => {
      state.facilityTable = getDefaultFilterState();
    },

    // Vendors Log Actions
    setVendorsLogFacility: (state, action: PayloadAction<FilterState['facility']>) => {
      state.vendorsLog.facility = action.payload;
    },
    setVendorsLogVerificationFilter: (state, action: PayloadAction<FilterState['verificationFilter']>) => {
      state.vendorsLog.verificationFilter = action.payload;
    },
    setVendorsLogDateRange: (state, action: PayloadAction<FilterState['dateRange']>) => {
      state.vendorsLog.dateRange = action.payload;
    },
    setVendorsLogDebouncedFilters: (state, action: PayloadAction<FilterState['debouncedFilters']>) => {
      state.vendorsLog.debouncedFilters = action.payload;
    },
    resetVendorsLogFilters: (state) => {
      state.vendorsLog = getDefaultFilterState();
    },
    setVendorsLogVendor: (state, action: PayloadAction<FilterState['vendor']>) => {
      state.vendorsLog.vendor = action.payload;
    },

    // Reset all filters (for app reload)
    resetAllAdminFilters: (state) => {
      state.facilityTable = getDefaultFilterState();
      state.vendorsLog = getDefaultFilterState();
    },
  },
});

export const {
  // Facility Table
  setFacilityTableFacility,
  setFacilityTableVerificationFilter,
  setFacilityTableDateRange,
  setFacilityTableDebouncedFilters,
  resetFacilityTableFilters,
  
  // Vendors Log
  setVendorsLogFacility,
  setVendorsLogVerificationFilter,
  setVendorsLogDateRange,
  setVendorsLogDebouncedFilters,
  resetVendorsLogFilters,
  setVendorsLogVendor, // Action to set vendor in vendors log
  
  // Reset All
  resetAllAdminFilters,
} = adminFiltersSlice.actions;

export default adminFiltersSlice.reducer;
