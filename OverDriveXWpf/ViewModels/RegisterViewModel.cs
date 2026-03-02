using System;
using System.Threading;
using System.Threading.Tasks;
using System.Windows;
using OverDriveXWpf.Core;
using OverDriveXWpf.Models;

namespace OverDriveXWpf.ViewModels
{
    public class RegisterViewModel : BaseViewModel
    {
        // Step 1 fields
        private string _username = "";
        private string _email = "";
        private string _password = "";
        private string _confirmPassword = "";

        // Step 2 fields
        private string _verificationCode = "";
        private int _timerSeconds = 120;
        private CancellationTokenSource? _timerCts;

        private bool _showVerificationStep;
        private bool _isLoading;
        private string _errorMessage = "";
        private string _successMessage = "";

        public string Username { get => _username; set => SetProperty(ref _username, value); }
        public string Email { get => _email; set => SetProperty(ref _email, value); }
        public string Password { get => _password; set => SetProperty(ref _password, value); }
        public string ConfirmPassword { get => _confirmPassword; set => SetProperty(ref _confirmPassword, value); }
        public string VerificationCode { get => _verificationCode; set => SetProperty(ref _verificationCode, value); }
        public int TimerSeconds { get => _timerSeconds; set { SetProperty(ref _timerSeconds, value); OnPropertyChanged(nameof(TimerDisplay)); OnPropertyChanged(nameof(TimerExpired)); } }
        public string TimerDisplay => TimerExpired ? "EXPIRADO" : $"{_timerSeconds / 60:D2}:{_timerSeconds % 60:D2}";
        public bool TimerExpired => _timerSeconds <= 0;

        public bool ShowVerificationStep { get => _showVerificationStep; set { SetProperty(ref _showVerificationStep, value); OnPropertyChanged(nameof(ShowRegistrationStep)); } }
        public bool ShowRegistrationStep => !_showVerificationStep;
        public bool IsLoading { get => _isLoading; set { SetProperty(ref _isLoading, value); OnPropertyChanged(nameof(IsNotLoading)); } }
        public bool IsNotLoading => !_isLoading;
        public string ErrorMessage { get => _errorMessage; set { SetProperty(ref _errorMessage, value); OnPropertyChanged(nameof(HasError)); } }
        public string SuccessMessage { get => _successMessage; set { SetProperty(ref _successMessage, value); OnPropertyChanged(nameof(HasSuccess)); } }
        public bool HasError => !string.IsNullOrEmpty(_errorMessage);
        public bool HasSuccess => !string.IsNullOrEmpty(_successMessage);

        public RelayCommand RequestVerificationCommand { get; }
        public RelayCommand VerifyCodeCommand { get; }
        public RelayCommand ResendCodeCommand { get; }
        public RelayCommand NavigateToLoginCommand { get; }

        public event Action? NavigateToLogin;

        public RegisterViewModel()
        {
            RequestVerificationCommand = new RelayCommand(async _ => await DoRequestVerificationAsync(), _ => !IsLoading);
            VerifyCodeCommand = new RelayCommand(async _ => await DoVerifyAsync(), _ => !IsLoading && !TimerExpired);
            ResendCodeCommand = new RelayCommand(async _ => await DoRequestVerificationAsync(), _ => !IsLoading);
            NavigateToLoginCommand = new RelayCommand(_ => NavigateToLogin?.Invoke());
        }

        private async Task DoRequestVerificationAsync()
        {
            if (string.IsNullOrWhiteSpace(Username) || string.IsNullOrWhiteSpace(Email) || string.IsNullOrWhiteSpace(Password))
            {
                ErrorMessage = "Todos los campos son obligatorios";
                return;
            }
            if (Password != ConfirmPassword)
            {
                ErrorMessage = "Las contraseñas no coinciden";
                return;
            }

            IsLoading = true;
            ErrorMessage = "";
            SuccessMessage = "";
            try
            {
                var (success, data, error) = await ApiClient.PostAsync<AuthResponse>("auth/request-verification",
                    new RegisterRequest { username = Username, email = Email, password = Password });

                if (success)
                {
                    ShowVerificationStep = true;
                    SuccessMessage = "Código enviado a tu email";
                    StartTimer();
                }
                else
                {
                    ErrorMessage = error ?? "Error al solicitar verificación";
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

        private async Task DoVerifyAsync()
        {
            if (string.IsNullOrWhiteSpace(VerificationCode) || VerificationCode.Length != 6)
            {
                ErrorMessage = "Introduce un código válido de 6 dígitos";
                return;
            }

            IsLoading = true;
            ErrorMessage = "";
            SuccessMessage = "";
            try
            {
                var (success, data, error) = await ApiClient.PostAsync<AuthResponse>("auth/verify-registration",
                    new VerifyRegistrationRequest { email = Email, code = VerificationCode });

                if (success)
                {
                    _timerCts?.Cancel();
                    SuccessMessage = "¡Cuenta creada con éxito! Redirigiendo...";
                    await Task.Delay(1500);
                    NavigateToLogin?.Invoke();
                }
                else
                {
                    ErrorMessage = error ?? "Código inválido";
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

        private void StartTimer()
        {
            _timerCts?.Cancel();
            _timerCts = new CancellationTokenSource();
            var token = _timerCts.Token;
            TimerSeconds = 120;

            Task.Run(async () =>
            {
                while (_timerSeconds > 0 && !token.IsCancellationRequested)
                {
                    await Task.Delay(1000, token).ContinueWith(_ => { });
                    if (!token.IsCancellationRequested)
                    {
                        App.Current.Dispatcher.Invoke(() => TimerSeconds--);
                    }
                }
            }, token);
        }
    }
}
