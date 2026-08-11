export interface CustomerCreateRequest {
  name: string;
  email: string;
  phone_number?: string | null;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone_number: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomerListResponse {
  total: number;
  customers: Customer[];
}
