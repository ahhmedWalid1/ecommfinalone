using ECommerce.Domain.Contracts;
using ECommerce.Domain.Entities.IdentityModule;
using ECommerce.Domain.Entities.OrderModule;
using ECommerce.Services.Abstraction;
using ECommerce.Services.Specifications.OrderSpecifications;
using ECommerce.Shared.CommonResponses;
using ECommerce.Shared.DTOs.IdentityDTOs;
using ECommerce.Shared.DTOs.OrderDTOs;
using Microsoft.AspNetCore.Identity;

namespace ECommerce.Services
{
    public class AdminService : IAdminService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IOrderService _orderService;
        private readonly IUnitOfWork _unitOfWork;

        public AdminService(
            UserManager<ApplicationUser> userManager,
            IOrderService orderService,
            IUnitOfWork unitOfWork
        )
        {
            _userManager = userManager;
            _orderService = orderService;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result<IEnumerable<OrderToReturnDTO>>> GetAllOrdersAsync(
            AdminOrderQueryParams queryParams
        )
        {
            var spec = new OrderSpecification();
            var orders = await _unitOfWork.GetRepository<Order, Guid>().GetAllAsync(spec);

            var filtered = orders.AsEnumerable();

            if (!string.IsNullOrWhiteSpace(queryParams.UserEmail))
            {
                filtered = filtered.Where(o =>
                    o.UserEmail.Contains(queryParams.UserEmail, StringComparison.OrdinalIgnoreCase)
                );
            }

            if (!string.IsNullOrWhiteSpace(queryParams.Status))
            {
                filtered = filtered.Where(o =>
                    o.Status.ToString().Equals(queryParams.Status, StringComparison.OrdinalIgnoreCase)
                );
            }

            if (!filtered.Any())
                return Error.NotFound("Orders.NotFound", "No orders found for the provided filters.");

            var mappedResults = new List<OrderToReturnDTO>();
            foreach (var order in filtered)
            {
                var orderResult = await _orderService.GetOrderByIdAsync(order.Id, order.UserEmail);
                if (orderResult.IsSuccess)
                    mappedResults.Add(orderResult.Value);
            }

            return Result<IEnumerable<OrderToReturnDTO>>.Ok(mappedResults);
        }

        public async Task<Result<OrderToReturnDTO>> GetOrderByIdAsync(Guid id)
        {
            var spec = new OrderSpecification();
            var order = (await _unitOfWork.GetRepository<Order, Guid>().GetAllAsync(spec)).FirstOrDefault(o =>
                o.Id == id
            );

            if (order is null)
                return Error.NotFound("Order.NotFound", $"No order found with Id:{id}");

            return await _orderService.GetOrderByIdAsync(order.Id, order.UserEmail);
        }

        public async Task<Result<IEnumerable<AdminUserDTO>>> GetAllUsersAsync()
        {
            var users = _userManager.Users.ToList();

            if (!users.Any())
                return Error.NotFound("Users.NotFound", "No users found.");

            var orders = await _unitOfWork.GetRepository<Order, Guid>().GetAllAsync();
            var usersDto = new List<AdminUserDTO>(users.Count);

            foreach (var user in users)
            {
                var roles = await _userManager.GetRolesAsync(user);
                var ordersCount = orders.Count(o =>
                    string.Equals(o.UserEmail, user.Email, StringComparison.OrdinalIgnoreCase)
                );

                usersDto.Add(
                    new AdminUserDTO(
                        user.Id,
                        user.Email ?? string.Empty,
                        user.DisplayName,
                        user.PhoneNumber,
                        roles.ToList(),
                        ordersCount
                    )
                );
            }

            return Result<IEnumerable<AdminUserDTO>>.Ok(usersDto);
        }
    }
}
