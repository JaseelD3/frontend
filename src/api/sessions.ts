import { RefreshTokenResponse } from '@/types/sessions'
import apiClient from './client'
import { API_ENDPOINTS } from './endpoints'

class SessionService {
  async refreshToken(): Promise<RefreshTokenResponse> {
    const response = await apiClient.get<RefreshTokenResponse>(
      API_ENDPOINTS.SESSION.REFRESH_TOKEN,
    )
    return response.data
  }

  //   async logout(): Promise<SuccessResponse> {
  //     const response = await apiClient.post<SuccessResponse>(
  //       API_ENDPOINTS.SESSION.LOGOUT,
  //     );
  //     return response.data;
  //   }
}
export const sessionService = new SessionService();
