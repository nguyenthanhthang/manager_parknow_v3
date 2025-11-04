// API Configuration
export const API_BASE_URL = "http://103.56.161.75/api";
export const SIGNALR_URL = "http://103.56.161.75/parkz";

// Helper function to get full API URL
export const getApiUrl = (endpoint) => {
  // Remove leading slash if present to avoid double slashes
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint.slice(1) : endpoint;
  return `${API_BASE_URL}/${cleanEndpoint}`;
};

/**
 * Get Authorization header with debug logging
 * @param {string} token - JWT token from localStorage
 * @param {boolean} useBearerCapital - Use "Bearer" (OAuth2 standard) or "bearer" (lowercase)
 * @returns {string} Authorization header value
 */
export const getAuthHeader = (token, useBearerCapital = true) => {
  const prefix = useBearerCapital ? "Bearer" : "bearer";

  // Debug logging
  if (!token) {
    console.warn("[AUTH DEBUG] Token is null or undefined");
    return `${prefix} `;
  }

  const tokenStr = String(token).trim();
  const parts = tokenStr.split(".");

  console.log("[AUTH DEBUG] Token Info:", {
    exists: !!token,
    length: tokenStr.length,
    partsCount: parts.length,
    isValidFormat: parts.length === 3,
    firstChars: tokenStr.substring(0, 20) + "...",
    lastChars: "..." + tokenStr.substring(tokenStr.length - 20),
  });

  // Try to decode payload for more info
  if (parts.length === 3) {
    try {
      const payload = JSON.parse(atob(parts[1]));
      console.log("[AUTH DEBUG] Token Payload:", {
        userId: payload._id || payload.id,
        name: payload.name,
        role: payload.role,
        exp: payload.exp ? new Date(payload.exp * 1000).toISOString() : "N/A",
        expTimestamp: payload.exp,
        isExpired: payload.exp ? Date.now() > payload.exp * 1000 : false,
        nbf: payload.nbf ? new Date(payload.nbf * 1000).toISOString() : "N/A",
      });
    } catch (e) {
      console.warn("[AUTH DEBUG] Cannot decode token payload:", e);
    }
  } else {
    console.error(
      "[AUTH DEBUG] Invalid token format - should have 3 parts separated by dots"
    );
  }

  return `${prefix} ${tokenStr}`;
};

/**
 * Create request options with Authorization header and debug logging
 * @param {object} options - Request options
 * @param {string} options.method - HTTP method (GET, POST, PUT, DELETE)
 * @param {string} options.token - JWT token
 * @param {object} options.body - Request body (optional)
 * @param {boolean} options.useBearerCapital - Use "Bearer" or "bearer"
 * @returns {object} Request options with headers
 */
export const createRequestOptions = ({
  method = "GET",
  token,
  body,
  useBearerCapital = true,
}) => {
  const authHeader = getAuthHeader(token, useBearerCapital);

  const options = {
    method,
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/json",
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  console.log("[AUTH DEBUG] Request Options:", {
    method: options.method,
    hasAuth: !!options.headers.Authorization,
    authPrefix: options.headers.Authorization.split(" ")[0],
    authLength: options.headers.Authorization.length,
    hasBody: !!options.body,
  });

  return options;
};

const apiConfig = {
  API_BASE_URL,
  SIGNALR_URL,
  getApiUrl,
  getAuthHeader,
  createRequestOptions,
};

export default apiConfig;
