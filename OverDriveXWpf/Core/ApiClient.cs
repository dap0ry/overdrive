using System;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;
using Newtonsoft.Json;

namespace OverDriveXWpf.Core
{
    public static class ApiClient
    {
        private static readonly HttpClient _client;
        private const string BASE_URL = "https://overdrivexapi.onrender.com/";

        static ApiClient()
        {
            _client = new HttpClient { BaseAddress = new Uri(BASE_URL) };
            _client.DefaultRequestHeaders.Accept.Add(
                new MediaTypeWithQualityHeaderValue("application/json"));
        }

        public static void SetToken(string? token)
        {
            _client.DefaultRequestHeaders.Authorization =
                string.IsNullOrEmpty(token)
                    ? null
                    : new AuthenticationHeaderValue("Bearer", token);
        }

        public static async Task<T?> GetAsync<T>(string endpoint)
        {
            var response = await _client.GetAsync(endpoint);
            var json = await response.Content.ReadAsStringAsync();
            if (!response.IsSuccessStatusCode) 
            {
                string errorMessage = $"HTTP {response.StatusCode}";
                try 
                {
                    var err = JsonConvert.DeserializeObject<dynamic>(json);
                    errorMessage = err?.msg ?? err?.error ?? errorMessage;
                } 
                catch { }
                throw new Exception(errorMessage);
            }
            return JsonConvert.DeserializeObject<T>(json);
        }

        public static async Task<(bool Success, T? Data, string? Error)> PostAsync<T>(string endpoint, object body)
        {
            var json = JsonConvert.SerializeObject(body);
            var content = new StringContent(json, Encoding.UTF8, "application/json");
            var response = await _client.PostAsync(endpoint, content);
            var responseJson = await response.Content.ReadAsStringAsync();
            if (response.IsSuccessStatusCode)
            {
                return (true, JsonConvert.DeserializeObject<T>(responseJson), null);
            }
            // Try to extract error message
            try
            {
                var err = JsonConvert.DeserializeObject<dynamic>(responseJson);
                string? msg = err?.msg ?? err?.error ?? "Error desconocido";
                return (false, default, msg);
            }
            catch
            {
                return (false, default, "Error de conexión");
            }
        }
    }
}
