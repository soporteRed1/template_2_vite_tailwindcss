const isDevelopment = import.meta.env.MODE === 'development';

export const baseURL = isDevelopment
  ? "https://crmred.co/"
  : "https://crmred.co/";

export const settings = {
  some: 'Settings'
}
