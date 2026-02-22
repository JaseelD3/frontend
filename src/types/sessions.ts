export interface RefreshTokenResponse {
  success: boolean
  message: string
  data: string   // new access token
}