import { wedding } from "../config";

export type Attendance =
  | "Hadir"
  | "Tidak Hadir"
  | "Masih Ragu";

export type RsvpPayload = {
  name: string;
  attendance: Attendance;
  count: number;
  message: string;
};

export type WeddingWish = {
  id: string;
  name: string;
  attendance: Attendance;
  message: string;
  createdAt: string;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};

function getApiUrl() {
  const url = wedding.rsvp.apiUrl.trim();

  if (!url) {
    throw new Error(
      "API RSVP belum dikonfigurasi."
    );
  }

  return url;
}

export async function getWeddingWishes(): Promise<
  WeddingWish[]
> {
  const response = await fetch(getApiUrl(), {
    method: "GET",
    redirect: "follow",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      "Gagal mengambil ucapan tamu."
    );
  }

  const result: ApiResponse<WeddingWish[]> =
    await response.json();

  if (!result.success) {
    throw new Error(
      result.message ||
        "Gagal mengambil ucapan tamu."
    );
  }

  return Array.isArray(result.data)
    ? result.data
    : [];
}

export async function submitRsvp(
  payload: RsvpPayload
): Promise<ApiResponse<null>> {
  const response = await fetch(getApiUrl(), {
    method: "POST",

    headers: {
      "Content-Type": "text/plain;charset=UTF-8",
    },

    body: JSON.stringify(payload),

    redirect: "follow",
  });

  if (!response.ok) {
    throw new Error(
      "Server tidak dapat menerima konfirmasi."
    );
  }

  const result: ApiResponse<null> =
    await response.json();

  if (!result.success) {
    throw new Error(
      result.message ||
        "Gagal mengirim konfirmasi."
    );
  }

  return result;
}