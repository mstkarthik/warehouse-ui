
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("access_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

export interface Pallet {
  id: number;
  pallet_number: string;
  barcode: string;
  product_name: string;
  quantity: number;
  status: string;
}

export interface WarehouseLocation {
  id: number;
  code: string;
  row: number;
  column: number;
  is_transfer_point: boolean;
  status: string;
  pallet: Pallet | null;
}

export interface WarehouseMap {
  total_locations: number;
  storage_locations: number;
  occupied_count: number;
  free_count: number;
  locations: WarehouseLocation[];
}

export interface Shuttle {
  identifier: string;
  status: string;
  battery_percentage: number;
}

export const getWarehouseMap = async () => {
  const response = await api.get<WarehouseMap>("/warehouse/map/");
  return response.data;
};

export const getShuttleStatus = async () => {
  const response = await api.get<Shuttle>("/warehouse/shuttle/status/");
  return response.data;
};