import type LoginResponseDTO from "../types/auth/loginResponse.dto";

const tokenKey = "token";
const expirationTokenKey = "expiration-token";

export function getToken(){
  var token = localStorage.getItem(tokenKey);
  return token;
}

export function saveTokenAtLogin(responseDTO: LoginResponseDTO){
  localStorage.setItem(tokenKey, responseDTO.token.token);
  localStorage.setItem(expirationTokenKey, responseDTO.token.expiration);
}

export function removeAtLogout(){
  localStorage.removeItem(tokenKey);
  localStorage.removeItem(expirationTokenKey);
}

export function isAuthenticated(){
  //nos aseguramos que el usuario este autenticado
  getToken();
  return !!getToken() && getToken()?.trim() !== "";
}

export function userByTokenId(token: string | null): string | null {
  if (!token) return null;

  try {
    const payload = token.split('.')[1];
    const decoded = atob(payload);
    const data = JSON.parse(decoded);
    return data.id ?? null;
  } catch {
    return null;
  }
}