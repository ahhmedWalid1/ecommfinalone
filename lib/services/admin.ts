import { apiClient } from "@/lib/services/api-client";
import type { AdminOrderQueryParams, AdminUserDTO, OrderToReturnDTO } from "@/lib/types";

export async function getAdminUsers(): Promise<AdminUserDTO[]> {
  return apiClient<AdminUserDTO[]>("/Admin/users");
}

export async function getAdminOrders(
  params: AdminOrderQueryParams = {},
): Promise<OrderToReturnDTO[]> {
  return apiClient<OrderToReturnDTO[]>("/Admin/orders", {
    params: {
      userEmail: params.userEmail,
      status: params.status,
    },
  });
}

export async function getAdminOrderById(id: string): Promise<OrderToReturnDTO> {
  return apiClient<OrderToReturnDTO>(`/Admin/orders/${id}`);
}
