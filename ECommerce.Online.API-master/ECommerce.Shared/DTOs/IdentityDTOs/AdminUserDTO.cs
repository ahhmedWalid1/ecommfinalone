namespace ECommerce.Shared.DTOs.IdentityDTOs
{
    public record AdminUserDTO(
        string Id,
        string Email,
        string DisplayName,
        string? PhoneNumber,
        IReadOnlyList<string> Roles,
        int OrdersCount
    );
}
