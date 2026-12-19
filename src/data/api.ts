import { FundWalletResponse } from "../components/DashboardHomeComponents/SelectPaymentMethod";
import apiClient from "./apiClient";
import { AccountDetailsResponse } from "./types/AccountDetailsTypes";
import {
  NewPropertyPlanPayload,
  PendingPropertyPlanPayload,
  PropertyPlanPayload,
} from "./types/CreatePropertyPayload";
import { EnquirePayload } from "./types/EnquirePayload";
import { FAQResponse } from "./types/FAQTypes";
import { FundWalletPayload } from "./types/FundWalletPayloadTypes";
import { GetPropertyByIdResponse } from "./types/GetPropertyByIdResponse";
import { NotificationByIDResponse } from "./types/NotificationByIDTypes";
import { PropertyLocationResponse } from "./types/PropertyLocationTypes";
import { PlanPropertiesDetailResponse } from "./types/PropertyPlanDetailTypes";
import { PropertyPlanPaymentResponse } from "./types/PropertyPlanPaymentListTypes";
import { PropertiesRequestResponse } from "./types/PropertyRequestTypes";
import { SavedPropertiesResponse } from "./types/SavedPropertiesResponse";
import { PropertiesSearchResultResponse } from "./types/SearchPropertiesResultTypes";
import { SettingsResponse } from "./types/SettingsTypes";
import { SliderByTypeResponse } from "./types/SliderByTypeTypes";
import { GetUserResponse } from "./types/UserProfileTypes";
import { ApiResponse, ContactParams } from "./types/contractTypes";
import { UserDashboardResponseData } from "./types/dashboardHomeTypes";
import { estatePropertiesResponse } from "./types/estatePropertiesResponse";
import { NotificationsResponse } from "./types/notificationTypes";
import {
  PaginatedProperties,
  PropertiesResponse,
} from "./types/propertiesPageTypes";
import { PropertiesTypeResponse } from "./types/propertyTypes";
import { TransactionApiResponse, TransactionParams } from "./types/transaction";
import { UserPropertyPlanResponse } from "./types/userPropertiesTypes";
import {
  TransactionByIDResponse,
  TransactionRecieptResponse,
  WalletTransactionByIDResponse,
} from "./types/userTransactionByIDTypes";
import { UserTransactionResponse } from "./types/userTransactionsTypes";
import { UserWalletResponse } from "./types/userWalletTypes";
// import { FetchAccountsResponse, SwitchAccountResponse } from "../utils/AccountTypes";

export type ApiError = {
  response?: {
    data?: {
      errors?: Record<string, string[]>;
      message?: string;
    };
  };
  status: number;
  message?: string;
};
// Get User Profile
export const getUser = async (): Promise<GetUserResponse> => {
  const response = await apiClient.get("/user-profile");
  return response.data;
};

//Get Dashboard Home data
export const getDashboardHomeData =
  async (): Promise<UserDashboardResponseData> => {
    const response = await apiClient.get("/user/dashboard");
    return response.data;
  };

//Get user Transactions
export const getUserTransactions = async (
  page: number
): Promise<UserTransactionResponse> => {
  const response = await apiClient.get(`/user/transactions?page=${page}`);
  return response.data;
};

// Get wallet data
export const getUserWallet = async (): Promise<UserWalletResponse> => {
  const response = await apiClient.get("/user/fund-wallet-data");
  return response.data;
};
// Get user Properties data
export const getUserPropertiesPlan = async (
  page: number
): Promise<UserPropertyPlanResponse> => {
  const response = await apiClient.get(`/user/plan-properties?page=${page}`);
  return response.data;
};

//Get Properties Plan Datails by ID Data
export const getPropertyPlanByID = async (
  id: number | string
): Promise<PlanPropertiesDetailResponse> => {
  const response = await apiClient.get(`/user/plan-property/${id}`);
  return response.data;
};

// get User Properties Plan payment history
export const getUserPropertiesPlanPaymentHistory = async (
  id: number | string
): Promise<PropertyPlanPaymentResponse> => {
  const response = await apiClient.get(`/plan-payment-list/${id}`);
  return response.data;
};

// Get Transaction by ID
export const getTransactionByID = async (
  id: number | string
): Promise<TransactionByIDResponse> => {
  const res = await apiClient.get(`/user/transaction/${id}`);
  return res.data;
};
// Get Wallet Transaction by ID
export const getWalletTransactionByID = async (
  id: number | string
): Promise<WalletTransactionByIDResponse> => {
  const res = await apiClient.get(`/user/wallet-transaction/${id}`);
  return res.data;
};
export const getWalletTransactionReciept = async (
  id: number | string
): Promise<TransactionRecieptResponse> => {
  const res = await apiClient.get(`/get-receipt/transaction/${id}`);
  return res.data;
};
export const getPaymentReciept = async (
  id: number | string
): Promise<TransactionRecieptResponse> => {
  const res = await apiClient.get(`/get-receipt/payment/${id}`);
  return res.data;
};
const receiptFileUrl = (downloadUrl: string) => {
  const url = new URL(downloadUrl, window.location.origin);
  if (url.pathname.startsWith("/storage/")) {
    return `${url.pathname}${url.search}`;
  }
  return downloadUrl;
};

export const getContractTransactionReceipt = async (
  id: number | string
): Promise<Blob> => {
  const res = await apiClient.get(`/get-receipt/contract/${id}`, {
    responseType: "blob",
  });
  const payload = res.data as Blob;
  if ((payload.type || "").includes("application/pdf")) {
    return payload;
  }

  const receipt = JSON.parse(await payload.text()) as {
    download_url?: string;
    message?: string;
  };
  if (!receipt.download_url) {
    throw new Error(receipt.message || "Could not generate receipt");
  }

  const fileResponse = await fetch(receiptFileUrl(receipt.download_url));
  if (!fileResponse.ok) {
    throw new Error("Download failed");
  }
  return fileResponse.blob();
};

//get Notifications
export const getNotifications = async (
  page: number
): Promise<NotificationsResponse> => {
  const response = await apiClient.get(`/notifications?page=${page}`);
  return response.data;
};
// Get Transaction by ID
export const getNotificationByID = async (
  id: number | string
): Promise<NotificationByIDResponse> => {
  const res = await apiClient.get(`/notification/${id}`);
  return res.data;
};

export const getContact = async (
  params: ContactParams
): Promise<ApiResponse> => {
  const res = await apiClient.get<ApiResponse>("/user/erp-contracts", {
    params,
  });
  return res.data;
};

// https://adron.microf10.sg-host.com/api/erp-contract/3000001759/transactions
export const getContractTransactions = async (
  params: TransactionParams
): Promise<TransactionApiResponse> => {
  const { contractId, search, page = 1, per_page = 15 } = params;

  const res = await apiClient.get<TransactionApiResponse>(
    `/erp-contract/${contractId}/transactions`,
    {
      params,
    }
  );
  return res.data;
};
export const linkExistingContracts = async (formData: FormData) => {
  const response = await apiClient.post(`/user/erp-contracts-link`, formData, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
};
// types.ts (or at the top of your file)
//Get Properties
// export const fetchPropertiesPageData = async (
//   page: number,
//   filters: Record<string, any> = {}
// ): Promise<PropertiesResponse> => {
//   const hasFilters = Object.values(filters).some((v) => v !== "");
//   const params = new URLSearchParams({
//     page: String(page),
//     ...(filters.state && { state: filters.state }),
//     ...(filters.type && { type: filters.type }),
//     ...(filters.minPrice && { minPrice: filters.minPrice }),
//     ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
//   });

//   const endpoint = hasFilters
//     ? `/filter-property?${params.toString()}`
//     : `/properties-page?page=${page}`;

//   const response = await apiClient.get(endpoint);
//   return response.data;
// };
export interface PropertyFilters {
  state?: string;
  propertyType?: string;
  status?: string;
  bedrooms?: string;
  min?: string | number;
  max?: string | number;
}
export const fetchPropertiesPageData = async (
  page: number,
  filters: PropertyFilters = {} // Use the defined type
): Promise<PropertiesResponse> => {
  const hasFilters = Object.values(filters).some(
    (v) => v !== "" && v !== undefined
  );
  const params = new URLSearchParams({
    page: String(page),
    state: String(filters.state),
    type: String(filters.propertyType),
    minPrice: String(filters.min),
    maxPrice: String(filters.max),
    status: String(filters.status),
  });

  const endpoint = hasFilters
    ? `/filter-property?${params.toString()}`
    : `/properties-page?page=${page}`;

  const response = await apiClient.get(endpoint);
  return response.data;
};

export const filterProperties = async (
  page: number,
  filters: PropertyFilters = {} // Use the defined type
): Promise<PaginatedProperties> => {
  const params = new URLSearchParams({
    is_auth: String(1),
    page: String(page),
  });
  if (filters.state) {
    params.append("state", String(filters.state));
  }
  if (filters.propertyType) {
    params.append("type", String(filters.propertyType));
  }
  if (filters.status) {
    params.append("status", String(filters.status));
  }
  if (filters.bedrooms) {
    params.append("no_of_bedrooms", String(filters.bedrooms));
  }
  if (filters.max) {
    params.append("maxPrice", String(filters.max));
  }
  if (filters.min) {
    params.append("minPrice", String(filters.min));
  }

  const endpoint = `/filter-property?${params.toString()}`;

  const response = await apiClient.get(endpoint);
  return response.data;
};

export interface SearchParam {
  search?: string;
}
//Search Properties
export const searchProperties = async (
  // filters: Record<string, any>
  filters: SearchParam = {}
): Promise<PropertiesSearchResultResponse> => {
  const params = new URLSearchParams({
    ...(filters.search && { name: filters.search }),
  });

  const endpoint = `/search?${params.toString()}`;

  const response = await apiClient.post(endpoint);
  return response.data;
};

// Get Saved Properties
export const fetchSavedProperties =
  async (): Promise<SavedPropertiesResponse> => {
    const res = await apiClient.get("/user/saved-property");
    return res.data;
  };

//Get Properties by ID Data
export const getPropertyByID = async (
  id?: number | string
): Promise<GetPropertyByIdResponse> => {
  const response = await apiClient.get(`/property/${id}`);
  return response.data;
};

//Get all Property Locations Data
export const getAllPropertyLocations =
  async (): Promise<PropertyLocationResponse> => {
    const response = await apiClient.get("/property-locations");
    return response.data;
  };
//Get all Property Type Data
export const getAllPropertyType = async (): Promise<PropertiesTypeResponse> => {
  const response = await apiClient.get("/properties-type");
  return response.data;
};

// Toggle Save Property
interface SavedStatusResponse {
  status: boolean;
  message: string;
}
export const toggleSaveProperty = async (
  propertyId: number
): Promise<SavedStatusResponse> => {
  const formData = new FormData();
  formData.append("property_id", propertyId.toString());

  const response = await apiClient.post("/user/save-property-toggle", formData);
  return response.data;
};

// Fund Wallet
export const fundWallet = async (
  payload: Partial<FundWalletPayload>
): Promise<FundWalletResponse> => {
  const formData = new FormData();
  if (payload.payment_method !== undefined)
    formData.append("payment_method", payload.payment_method);

  if (payload.bank_name !== undefined)
    formData.append("bank_name", payload.bank_name);

  if (payload.amount !== undefined)
    formData.append("amount", payload.amount.toString());

  if (payload.proof_of_payment && payload.proof_of_payment instanceof File) {
    formData.append("proof_of_payment", payload.proof_of_payment);
  } else {
    console.warn("proof_of_payment is not a File:", payload.proof_of_payment);
  }
  const res = await apiClient.post("/user/fund-wallet", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};
export type InitiatePropertyPurchaseResponse = {
  payable_code: string;
  merchant_code: string;
  success: boolean;
  message: string;
  plan: {
    id: number;
    payment_type: string; // "2" as a string — you can also type it more strictly if needed
    monthly_duration: string;
    repayment_schedule: string;
    start_date: string | null; // ISO date or null
    end_date: string | null; // ISO date or null
    property_id: number;
    user_id: number;
    property_type: number;
    total_amount: number;
    paid_amount: string;
    marketer_id: number;
    remaining_balance: number;
    next_payment_date: string; // ISO date string
    payment_percentage: number;
    updated_at: string;
    created_at: string;
  };
  payment: {
    id: number;
    user_id: number;
    property_id: number;
    property_plan_id: number;
    amount_paid: string;
    reference: string;
    payment_type: "Paystack" | string;
    purpose: "property" | string;
    proof_of_payment: string | null;
    updated_at: string;
    created_at: string;
  };
  total_amount: number;
};

// Create Property Plan
export const createPropertyPlan = async (
  payload: Partial<NewPropertyPlanPayload>
): Promise<InitiatePropertyPurchaseResponse> => {
  const formData = new FormData();
  console.log("buy property payload:", payload);
  if (payload.property_id !== undefined)
    formData.append("property_id", payload.property_id.toString());

  if (payload.payment_type !== undefined)
    formData.append("payment_type", payload.payment_type.toString());

  if (payload.monthly_duration !== undefined)
    formData.append("monthly_duration", payload.monthly_duration.toString());

  if (payload.repayment_schedule)
    formData.append("repayment_schedule", payload.repayment_schedule);

  if (payload.start_date) formData.append("start_date", payload.start_date);

  if (payload.end_date) formData.append("end_date", payload.end_date);

  if (payload.paid_amount !== undefined)
    formData.append("paid_amount", payload.paid_amount.toString());

  if (payload.payment_method)
    formData.append("payment_method", payload.payment_method);
  if (payload.purpose) formData.append("purpose", payload.purpose);

  if (payload.marketer_code)
    formData.append("marketer_code", payload.marketer_code);

  if (payload.bank_name) formData.append("bank_name", payload.bank_name);

  if (payload.number_of_unit)
    formData.append("number_of_unit", payload.number_of_unit.toString());

  if (payload.proof_of_payment)
    formData.append("proof_of_payment", payload.proof_of_payment);

  // Append contract details fields
  if (payload.contract_business_type)
    formData.append("contract_business_type", payload.contract_business_type);
  if (payload.contract_subscriber_name_1)
    formData.append(
      "contract_subscriber_name_1",
      payload.contract_subscriber_name_1
    );
  if (payload.contract_subscriber_name_2)
    formData.append(
      "contract_subscriber_name_2",
      payload.contract_subscriber_name_2
    );
  if (payload.contract_subscriber_name_3)
    formData.append(
      "contract_subscriber_name_3",
      payload.contract_subscriber_name_3
    );
  if (payload.contract_additional_name)
    formData.append(
      "contract_additional_name",
      payload.contract_additional_name
    );
  if (payload.contract_marital_status)
    formData.append("contract_marital_status", payload.contract_marital_status);
  if (payload.contract_gender)
    formData.append(
      "contract_gender",
      payload.contract_gender.toLocaleLowerCase()
    );
  if (payload.contract_date_of_birth)
    formData.append("contract_date_of_birth", payload.contract_date_of_birth);
  if (payload.contract_nationality)
    formData.append("contract_nationality", payload.contract_nationality);
  if (payload.contract_residential_address)
    formData.append(
      "contract_residential_address",
      payload.contract_residential_address
    );
  if (payload.contract_town)
    formData.append("contract_town", payload.contract_town);
  if (payload.contract_state)
    formData.append("contract_state", payload.contract_state);
  if (payload.contract_country)
    formData.append("contract_country", payload.contract_country);
  if (payload.contract_email)
    formData.append("contract_email", payload.contract_email);
  if (payload.contract_sms)
    formData.append("contract_sms", payload.contract_sms);
  if (payload.contract_employer_address)
    formData.append(
      "contract_employer_address",
      payload.contract_employer_address
    );
  if (payload.contract_occupation)
    formData.append("contract_occupation", payload.contract_occupation);
  if (payload.contract_employer)
    formData.append("contract_employer", payload.contract_employer);
  if (payload.contract_next_of_kin_phone)
    formData.append("next_of_kin_phone", payload.contract_next_of_kin_phone);
  if (payload.contract_next_of_kin_address)
    formData.append(
      "contract_next_of_kin_address",
      payload.contract_next_of_kin_address
    );
  if (payload.contract_next_of_kin)
    formData.append("contract_next_of_kin", payload.contract_next_of_kin);
  if (payload.contract_next_of_kin_relationship)
    formData.append(
      "contract_next_of_kin_relationship",
      payload.contract_next_of_kin_relationship
    );

  if (payload.contract_profile_picture) {
    formData.append(
      "contract_profile_picture",
      payload.contract_profile_picture
    );
  }
  if (payload.contract_profile_picture_2) {
    formData.append(
      "contract_profile_picture_2",
      payload.contract_profile_picture_2
    );
  }
  if (payload.means_of_ids)
    payload.means_of_ids.forEach((file, index) => {
      formData.append(`means_of_ids[${index}]`, file);
    });

  const res = await apiClient.post("/user/buy-property", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};
export const makePendingPropertyPlanPayment = async (
  payload: Partial<PendingPropertyPlanPayload>
): Promise<InitiatePropertyPurchaseResponse> => {
  const formData = new FormData();

  if (payload.user_property_id !== undefined)
    formData.append("user_property_id", payload.user_property_id.toString());

  if (payload.payment_type !== undefined)
    formData.append("payment_type", payload.payment_type.toString());

  if (payload.payment_method)
    formData.append("payment_method", payload.payment_method);
  if (payload.bank_name) formData.append("bank_name", payload.bank_name);

  if (payload.proof_of_payment)
    formData.append("proof_of_payment", payload.proof_of_payment);

  const res = await apiClient.post("/user/make-pending-payment", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// Propperty Plan Repayment
export const propertyPlanRepayment = async (
  payload: Partial<PropertyPlanPayload>
): Promise<void> => {
  const formData = new FormData();

  if (payload.plan_id !== undefined)
    formData.append("plan_id", payload.plan_id.toString());

  if (payload.payment_method)
    formData.append("payment_method", payload.payment_method);

  if (payload.paid_amount !== undefined)
    formData.append("amount", payload.paid_amount.toString());

  if (payload.bank_name) formData.append("bank_name", payload.bank_name);

  if (payload.proof_of_payment)
    formData.append("proof_of_payment", payload.proof_of_payment);

  const res = await apiClient.post("/user/repayment", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const infrastructurePayment = async (
  payload: Partial<PropertyPlanPayload>
): Promise<void> => {
  const formData = new FormData();
  if (payload.plan_id !== undefined)
    formData.append("plan_id", payload.plan_id.toString());
  if (payload.payment_method)
    formData.append("payment_method", payload.payment_method);
  if (payload.paid_amount !== undefined)
    formData.append("paid_amount", payload.paid_amount.toString());
  if (payload.purpose) formData.append("purpose", payload.purpose);
  if (payload.bank_name) formData.append("bank_name", payload.bank_name);

  if (payload.proof_of_payment)
    formData.append("proof_of_payment", payload.proof_of_payment);
  const res = await apiClient.post("/user/pay-for-infrastructure", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};
export interface StatementPayload {
  start_date: string;
  end_date: string;
}

export interface StatementResponse {
  success: boolean;
  message: string;
  file: string;
}
export const requestStatement = async (
  payload: Partial<StatementPayload>
): Promise<StatementResponse> => {
  const res = await apiClient.post("/user/send-account-statement", payload, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};

//Get All Account Details
export const getAllAccountDetails =
  async (): Promise<AccountDetailsResponse> => {
    const response = await apiClient.get("/account-details");
    return response.data;
  };

export const makeEnquire = async (payload: Partial<EnquirePayload>) => {
  const formData = new FormData();
  if (payload.name !== undefined)
    formData.append("name", payload.name.toString());
  if (payload.email !== undefined)
    formData.append("email", payload.email.toString());
  if (payload.phone !== undefined)
    formData.append("phone", payload.phone.toString());
  if (payload.interest_option !== undefined)
    formData.append("interest_option", payload.interest_option.toString());
  if (payload.property_id !== undefined)
    formData.append("property_id", payload.property_id.toString());
  if (payload.description !== undefined)
    formData.append("description", payload.description.toString());

  const response = await apiClient.post("/enquiry-request", formData, {
    headers: { "Content-Type": "application/json" },
  });
};

export const getPropertyRequests =
  async (): Promise<PropertiesRequestResponse> => {
    const response = await apiClient.get("/properties-requests");
    return response.data;
  };

//Get Sliders By Type
export const getSliderByType = async (
  type: string
): Promise<SliderByTypeResponse> => {
  const endpoint = `/sliders?type=${type.toString()}`;
  const response = await apiClient.get(endpoint);
  return response.data;
};

export const getFAQs = async (): Promise<FAQResponse> => {
  const response = await apiClient.get("/faqs");
  return response.data;
};
export const getSettings = async (type: string): Promise<SettingsResponse> => {
  const response = await apiClient.get(`/settings?type=${type}`);
  return response.data;
};
export const getFeaturedProperties = async (): Promise<PropertiesResponse> => {
  const response = await apiClient.get(
    "/filter-property?page=1&is_featured=1&is_auth=1"
  );
  return response.data;
};

export const getEstates = async (): Promise<estatePropertiesResponse> => {
  const response = await apiClient.get("/property-estate");
  return response.data;
};

export const deleteAccount = async () => {
  const response = await apiClient.get("/delete-account-request");
  return response.data;
};

export const filterPropertiesnoauth = async (
  page: number,
  // is_auth?: number,
  filters: PropertyFilters = {} // Use the defined type
): Promise<PaginatedProperties> => {
  const params = new URLSearchParams({
    // is_auth: String(is_auth),
    page: String(page),
  });
  if (filters.state) {
    params.append("state", String(filters.state));
  }
  if (filters.propertyType) {
    params.append("type", String(filters.propertyType));
  }
  if (filters.status) {
    params.append("status", String(filters.status));
  }
  if (filters.bedrooms) {
    params.append("no_of_bedrooms", String(filters.bedrooms));
  }
  if (filters.max) {
    params.append("maxPrice", String(filters.max));
  }
  if (filters.min) {
    params.append("minPrice", String(filters.min));
  }

  const endpoint = `/filter-property?${params.toString()}`;

  const response = await apiClient.get(endpoint);
  return response.data;
};

export const resolveVirtualAccount = async () => {
  const response = await apiClient.post(`/resolve-virtual-account`);
  return response.data;
};

export const generateNewRef = async (payment_id: number) => {
  const response = await apiClient.get(`/payment-retry/${payment_id}`);
  return response.data;
};

// data/api/accounts.ts or wherever your API functions are
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useUserStore } from "../zustand/UserStore";
import { PayForContractRequest, PayForContractResponse } from "./types/PayForContractRequest";

// Define types
export interface Account {
  first_name: string;
  last_name: string;
  email: string;
  customer_code: string;
  profile_image?: string;
  is_default?: boolean;
  phone_number?: string;
}

export interface FetchAccountsResponse {
  success: boolean;
  accounts: Account[];
}

export interface SwitchAccountResponse {
  success: boolean;
  token: string;
  message: string;
  account: Account;
}

// Fetch all accounts (GET request)
export const useFetchAccounts = () => {
  const { token, identifier, deviceId } = useUserStore.getState();

  return useQuery<FetchAccountsResponse>({
    queryKey: ["user-accounts"],
    queryFn: async () => {
      const response = await apiClient.get<FetchAccountsResponse>(
        "/user/fetch-accounts",
        {}
      );
      return response.data;
    },
    enabled: !!token,
  });
};

// Switch between accounts (POST request)
export const useSwitchAccount = () => {
  const queryClient = useQueryClient();
  const { setToken, setUser, identifier, deviceId, token } =
    useUserStore.getState();

  return useMutation({
    mutationFn: async (
      customerCode: string
    ): Promise<SwitchAccountResponse> => {
      const response = await apiClient.post<SwitchAccountResponse>(
        "/user/switch-account",
        {
          customer_code: customerCode,
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      if (data.success && data.token) {
        // Update token with the new one from switch response
        setToken(data.token);

        // Invalidate and refetch user profile with new token
        queryClient.invalidateQueries({ queryKey: ["user-profile"] });

        // Update user store with new account info
        if (data.account) {
          // Get current user data to merge with new account info
          const currentUser = useUserStore.getState().user;

          setUser({
            ...currentUser,
            first_name: data.account.first_name,
            last_name: data.account.last_name,
            email: data.account.email,
            unique_customer_id: data.account.customer_code,
          } as any);
        }

        // Clear old account list cache to refresh with new token
        queryClient.invalidateQueries({ queryKey: ["user-accounts"] });

        // Invalidate other queries that might depend on user data
        queryClient.invalidateQueries({ queryKey: ["user-notifications"] });
        queryClient.invalidateQueries({ queryKey: ["user-wallet"] });
      }
    },
    onError: (error: any) => {
      console.error("Failed to switch account:", error);
      // You can add more detailed error handling here
      if (error.response?.status === 401) {
        // Handle unauthorized error
        console.error("Unauthorized - token might be invalid");
      }
    },
  });
};

export const getIfUserExists = async (
  email: string
): Promise<UserExistsResponse> => {
  const response = await apiClient.get(`/is-user-exist/${email}`);
  return response.data;
};

export const verifyMarketer = async (
  id: string
): Promise<VerifyMarketerResponse> => {
  const response = await apiClient.get(`/referral-marketer/${id}`);
  return response.data;
};

export const subscribe = async (payload: Partial<BuyPropertyPayload>) => {
  const response = await apiClient.post("/subscribe", payload, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const payForContract = async (params: PayForContractRequest): Promise<PayForContractResponse> => {
  const formData = new FormData();
  formData.append('amount', params.amount.toString());
  formData.append('payment_type', params.payment_type);
  formData.append('contract_id', params.contract_id);
  const response = await apiClient.post('/user/pay-for-contract', formData);
  return response.data;
}
