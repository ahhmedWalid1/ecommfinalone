namespace ECommerce.Shared.DTOs.WishlistDTOs
{
    public class WishlistDTO
    {
        public string UserEmail { get; set; } = default!;
        public ICollection<int> ProductIds { get; set; } = [];
    }
}
