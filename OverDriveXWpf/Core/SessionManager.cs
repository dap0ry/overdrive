namespace OverDriveXWpf.Core
{
    public static class SessionManager
    {
        public static string? Token { get; private set; }
        public static string? UserId { get; private set; }
        public static string? Username { get; private set; }
        public static string? AvatarUrl { get; set; }
        public static string? UserFullChar { get; set; }

        public static void SaveSession(string token, string userId, string username)
        {
            Token = token;
            UserId = userId;
            Username = username;
            ApiClient.SetToken(token);
        }

        public static void ClearSession()
        {
            Token = null;
            UserId = null;
            Username = null;
            AvatarUrl = null;
            UserFullChar = null;
            ApiClient.SetToken(null);
        }

        public static bool IsLoggedIn => !string.IsNullOrEmpty(Token);
    }
}
