// utils/jwtDecode.js

export const decodeToken = (token) => {
  if (!token || typeof token !== 'string') {
    console.error('Invalid token provided');
    return null;
  }

  try {
    // Разделяем JWT на части: header.payload.signature
    const payloadBase64 = token.split('.')[1];
    if (!payloadBase64) {
      console.error('Invalid JWT structure');
      return null;
    }

    // Декодируем base64url в строку JSON
    const decodedPayload = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decodedPayload);
  } catch (error) {
    console.error('Failed to decode token:', error);
    return null;
  }
};