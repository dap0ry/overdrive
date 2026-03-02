using System;
using System.Threading.Tasks;
using System.Windows;
using OverDriveXWpf.Core;
using OverDriveXWpf.Models;

namespace OverDriveXWpf.ViewModels
{
    public class LoginViewModel : BaseViewModel
    {
        private string _email = "";
        private string _password = "";
        private string _errorMessage = "";
        private bool _isLoading;

        public string Email { get => _email; set => SetProperty(ref _email, value); }
        public string Password { get => _password; set => SetProperty(ref _password, value); }
        public string ErrorMessage { get => _errorMessage; set => SetProperty(ref _errorMessage, value); }
        public bool IsLoading { get => _isLoading; set { SetProperty(ref _isLoading, value); OnPropertyChanged(nameof(IsNotLoading)); } }
        public bool IsNotLoading => !_isLoading;

        public RelayCommand LoginCommand { get; }
        public RelayCommand NavigateToRegisterCommand { get; }

        public event Action? LoginSuccess;
        public event Action? NavigateToRegister;

        public LoginViewModel()
        {
            LoginCommand = new RelayCommand(async _ => await DoLoginAsync(),
                _ => !IsLoading && !string.IsNullOrWhiteSpace(Email) && !string.IsNullOrWhiteSpace(Password));
            NavigateToRegisterCommand = new RelayCommand(_ => NavigateToRegister?.Invoke());
        }

        private async Task DoLoginAsync()
        {
            IsLoading = true;
            ErrorMessage = "";
            try
            {
                var (success, data, error) = await ApiClient.PostAsync<AuthResponse>("login", new LoginRequest
                {
                    email = Email,
                    password = Password
                });

                if (success && data?.access_token != null)
                {
                    var token = data.access_token;
                    var userId = ExtractUserIdFromToken(token) ?? data.user_id ?? Email;
                    var username = data.username ?? Email;
                    SessionManager.SaveSession(token, userId, username);
                    LoginSuccess?.Invoke();
                }
                else
                {
                    ErrorMessage = error ?? "Credenciales incorrectas";
                }
            }
            catch (Exception ex)
            {
                ErrorMessage = "Error de conexión: " + ex.Message;
            }
            finally
            {
                IsLoading = false;
            }
        }

        private string? ExtractUserIdFromToken(string token)
        {
            try
            {
                var parts = token.Split('.');
                if (parts.Length > 1)
                {
                    var payload = parts[1];
                    payload = payload.Replace('-', '+').Replace('_', '/');
                    switch (payload.Length % 4)
                    {
                        case 2: payload += "=="; break;
                        case 3: payload += "="; break;
                    }
                    var jsonBytes = Convert.FromBase64String(payload);
                    var json = System.Text.Encoding.UTF8.GetString(jsonBytes);
                    var jwtData = Newtonsoft.Json.JsonConvert.DeserializeObject<dynamic>(json);
                    return jwtData?.sub?.ToString();
                }
            }
            catch { }
            return null;
        }
    }
}
