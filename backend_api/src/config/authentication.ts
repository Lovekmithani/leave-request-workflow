import CryptoJS from 'crypto-js';

export const SECRET_KEY = process.env.SECRET_KEY || 'mysecretkey';

export const createToken = (payload: object, expiresInMinutes = 60): string => {
  const exp = Date.now() + expiresInMinutes * 60 * 1000;
  const data = { ...payload, exp };
  const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();

  return encrypted;
};

export const verifyToken = (token: string): any | null => {
  try {
    const bytes = CryptoJS.AES.decrypt(token, SECRET_KEY);
    const decrypted = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
    if (Date.now() > decrypted.exp) return null;

    return decrypted;
  } catch {
    return null;
  }
};
