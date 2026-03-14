import type TokenExpirationDTO from "./tokenExpiration.dto";

export default interface LoginResponseDTO {
  id: string;
  userName: string;
  email: string;
  roles: string[];
  isActive: boolean;
  token: TokenExpirationDTO;
  hasError: string;
  error: string;
}

