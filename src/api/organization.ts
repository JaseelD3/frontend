import { CreateOrganizationPayload, CreateOrganizationResponse, GetOrganizationDetailsResponse, GetOrganizationsResponse } from "@/types/organization";
import apiClient from "./client";
import { API_ENDPOINTS } from "./endpoints";

interface GetOrganizationParams {
  page?: number;
  limit?: number;
}

class OrganizationService {

async getOrganization(
  params: GetOrganizationParams = {}
): Promise<GetOrganizationsResponse> {
  const response = await apiClient.get<{ data: GetOrganizationsResponse }>(
    API_ENDPOINTS.ORGS.LIST,
    { params }
  );
  return response.data.data; 
}
  // Create organization
async createOrganization(
  payload: CreateOrganizationPayload 
): Promise<CreateOrganizationResponse> {
  const response = await apiClient.post<CreateOrganizationResponse>(
    API_ENDPOINTS.ORGS.CREATE,
    payload
  );
  return response.data;
}

    async getOrganizationDetails(
    orgId: string
  ): Promise<GetOrganizationDetailsResponse> {
    const response = await apiClient.get<GetOrganizationDetailsResponse>(
      API_ENDPOINTS.ORGS.DETAILS(orgId)
    )

    return response.data
  }
}

export const organizationService = new OrganizationService();