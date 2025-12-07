export interface CamperFilters {
  location?: string;
  form?: "alcove" | "panelTruck" | "fullyIntegrated";

  AC?: boolean;
  transmission?: "automatic" | "manual";
  kitchen?: boolean;
  bathroom?: boolean;
  TV?: boolean;

  page?: number;
  limit?: number;
}
