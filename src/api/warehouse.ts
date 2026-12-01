
import api from "./axios";

export interface Pallet {
  id: number;
  pallet_number: string;
  barcode: string;
  product_name?: string;
  product?: string;
  quantity: number;
  status: string;
}

export interface WarehouseLocation {
  id: number;
  location_code: string;
  row_number: number;
  column_letter: string;
  is_transfer_point: boolean;
  status: "TRANSFER_POINT" | "FREE" | "OCCUPIED";
  pallet: Pallet | null;
}

export interface WarehouseMap {
  total_locations: number;
  storage_locations: number;
  locations: WarehouseLocation[];
}

export const getWarehouseMap = async (): Promise<WarehouseMap> => {
  const response = await api.get("/warehouse/map/");
  return response.data;
};

export const getShuttleStatus = async (): Promise<ShuttleStatus> => {
  const response = await api.get("/warehouse/shuttle/status/");
  return response.data;
};

export interface LoadPalletRequest {
  pallet_number: string;
  barcode: string;
  product_name: string;
  quantity: number;
  destination: string;
}

export interface LoadPalletResponse {
  message: string;
  location: string;
  pallet: Pallet & {
    destination: string;
    status: string;
  };
}

export interface UnloadPalletResponse {
  message: string;
  location: string;
  pallet: {
    id: number;
    pallet_number: string;
    product_name: string;
    status: string;
  };
}

export const loadPallet = async (
  data: LoadPalletRequest
): Promise<LoadPalletResponse> => {
  const response = await api.post(
    "/warehouse/pallets/load/",
    data
  );
  return response.data;
};

export const unloadPallet = async (
  location_code: string
): Promise<UnloadPalletResponse> => {
  const response = await api.post(
    "/warehouse/pallets/unload/",
    { location_code }
  );
  return response.data;
};

export interface ShuttleStatus {
  id: number;
  shuttle_identifier: string;
  status: string;
  battery_percentage: number;
  updated_at: string;
}


export interface WarehouseDashboard {
  current: {
    total_locations: number;
    occupied_locations: number;
    free_locations: number;
    occupancy_percentage: number;
  };
  history: {
    date: string;
    occupied: number;
    free: number;
  }[];
}

export const getWarehouseDashboard =
  async (): Promise<WarehouseDashboard> => {
    const response = await api.get("/warehouse/dashboard/");
    return response.data;
  };


export interface WarehouseActivity {
  id: number;
  action: "LOAD" | "UNLOAD";
  pallet_number: string;
  location_code: string;
  performed_by: string;
  performed_at: string;
}

export const getWarehouseActivities = async (): Promise<WarehouseActivity[]> => {
  const response = await api.get("/warehouse/activities/");

  console.log("Activities API response:", response.data);

  const data = response.data;

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data.results)) {
    return data.results;
  }

  if (Array.isArray(data.activities)) {
    return data.activities;
  }

  if (Array.isArray(data.data)) {
    return data.data;
  }

  throw new Error("Activities API did not return an array.");
};
