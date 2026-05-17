import { apiClient } from "@/lib/services/api-client";
import type { BasketDTO } from "@/lib/types";

export async function createOrUpdatePaymentIntent(basketId: string): Promise<BasketDTO> {
  return apiClient<BasketDTO>(`/Payments/${basketId}`, {
    method: "POST",
    skipAuth: true,
  });
}
