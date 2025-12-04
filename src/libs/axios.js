import axios from "axios";
import { baseURL } from "@/config.js";

export const axiosIns = axios.create({baseURL});

// Detectar si está en producción o desarrollo
const isProduction = import.meta.env.MODE === 'production';
const isLocalhost = window.location.hostname === 'localhost' ||
                    window.location.hostname === '127.0.0.1' ||
                    window.location.hostname === '';

// Exportar hostname según el ambiente
export const hostname = isProduction && !isLocalhost
  ? window.location.hostname.replace('www.','').split('.')[0]
  : 'emporiobienesycapitalessas'; // valor por defecto para desarrollo
