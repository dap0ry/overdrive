using System.Windows;
using System.Windows.Input;
using OverDriveXWpf.ViewModels;

namespace OverDriveXWpf
{
    public partial class MainWindow : Window
    {
        private MainViewModel _viewModel;

        public MainWindow()
        {
            InitializeComponent();
            _viewModel = new MainViewModel();
            DataContext = _viewModel;

            _viewModel.RequestLogout += OnLogout;
        }

        private void OnLogout()
        {
            var loginView = new Views.LoginView();
            loginView.Show();
            Close();
        }
    }
}