using ECommerce.Shared.CommonResponses;
using ECommerce.Shared.DTOs.IdentityDTOs;
using ECommerce.Shared.DTOs.OrderDTOs;

namespace ECommerce.Services.Abstraction
{
    public interface IAdminService
    {
        Task<Result<IEnumerable<AdminUserDTO>>> GetAllUsersAsync();
        Task<Result<IEnumerable<OrderToReturnDTO>>> GetAllOrdersAsync(AdminOrderQueryParams queryParams);
        Task<Result<OrderToReturnDTO>> GetOrderByIdAsync(Guid id);
    }
}
