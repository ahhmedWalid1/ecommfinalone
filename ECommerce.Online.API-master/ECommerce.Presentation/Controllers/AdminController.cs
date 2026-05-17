using ECommerce.Services.Abstraction;
using ECommerce.Shared.DTOs.IdentityDTOs;
using ECommerce.Shared.DTOs.OrderDTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ECommerce.Presentation.Controllers
{
    [Authorize(Roles = "Admin,SuperAdmin")]
    public class AdminController : ApiBaseController
    {
        private readonly IAdminService _adminService;

        public AdminController(IAdminService adminService)
        {
            _adminService = adminService;
        }

        [HttpGet("users")]
        public async Task<ActionResult<IEnumerable<AdminUserDTO>>> GetUsers()
        {
            var result = await _adminService.GetAllUsersAsync();
            return HandleResult(result);
        }

        [HttpGet("orders")]
        public async Task<ActionResult<IEnumerable<OrderToReturnDTO>>> GetOrders(
            [FromQuery] AdminOrderQueryParams queryParams
        )
        {
            var result = await _adminService.GetAllOrdersAsync(queryParams);
            return HandleResult(result);
        }

        [HttpGet("orders/{id:guid}")]
        public async Task<ActionResult<OrderToReturnDTO>> GetOrder(Guid id)
        {
            var result = await _adminService.GetOrderByIdAsync(id);
            return HandleResult(result);
        }
    }
}
