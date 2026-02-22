import apiClient from "./client"
import { API_ENDPOINTS } from "./endpoints"
import type { MetadataOrgCreateResponse } from "@/types/public"

class PublicService {
  
  async getMetadataOrgCreate(): Promise<MetadataOrgCreateResponse> {
    const response = await apiClient.get<MetadataOrgCreateResponse>(
      API_ENDPOINTS.PUBLIC.METADATA_ORG_CREATE
    );
    return response.data;
  }

}

export const publicService = new PublicService();
