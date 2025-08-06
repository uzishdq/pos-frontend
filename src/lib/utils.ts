import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import axios, { AxiosError } from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;

    const status = axiosError.response?.status;
    const statusText = axiosError.response?.statusText;
    const data = axiosError.response?.data;

    if (typeof data === "string") {
      return data;
    }

    if (
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof (data as Record<string, unknown>).message === "string"
    ) {
      return (data as Record<string, unknown>).message as string;
    }

    if (status || statusText) {
      return `Axios error: ${status ?? ""} ${statusText ?? ""}`.trim();
    }

    return axiosError.message || "Axios error tidak diketahui";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Error tidak diketahui";
}

export function formatUSD(value: string | number | undefined): string {
  const number =
    typeof value === "string"
      ? parseFloat(value)
      : typeof value === "number"
      ? value
      : 0;

  const safeNumber = isNaN(number) ? 0 : number;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(safeNumber);
}
