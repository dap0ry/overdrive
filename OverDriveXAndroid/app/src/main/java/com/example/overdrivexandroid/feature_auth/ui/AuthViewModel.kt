package com.example.overdrivexandroid.feature_auth.ui

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.overdrivexandroid.feature_auth.data.AuthRepository
import com.example.overdrivexandroid.feature_auth.domain.LoginRequest
import com.example.overdrivexandroid.feature_auth.domain.RegisterRequest
import com.example.overdrivexandroid.feature_auth.domain.VerifyRegistrationRequest
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class AuthState(
    val isLoading: Boolean = false,
    val successMessage: String? = null,
    val errorMessage: String? = null,
    val token: String? = null,
    val showVerificationStep: Boolean = false
)

class AuthViewModel : ViewModel() {

    private val repository = AuthRepository()

    private val _state = MutableStateFlow(AuthState())
    val state: StateFlow<AuthState> = _state.asStateFlow()

    fun login(request: LoginRequest) {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true, errorMessage = null, successMessage = null) }
            
            val result = repository.login(request)
            
            result.onSuccess { authResp ->
                _state.update { 
                    it.copy(
                        isLoading = false,
                        successMessage = "Welcome ${authResp.username}!",
                        token = authResp.access_token
                    ) 
                }
            }.onFailure { error ->
                _state.update { 
                    it.copy(
                        isLoading = false,
                        errorMessage = error.message ?: "Unknown error occurred"
                    ) 
                }
            }
        }
    }

    fun requestVerification(request: RegisterRequest) {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true, errorMessage = null, successMessage = null) }
            
            val result = repository.requestVerification(request)
            
            result.onSuccess { authResp ->
                _state.update { 
                    it.copy(
                        isLoading = false,
                        successMessage = authResp.msg ?: "Código enviado a tu correo.",
                        showVerificationStep = true
                    ) 
                }
            }.onFailure { error ->
                _state.update { 
                    it.copy(
                        isLoading = false,
                        errorMessage = error.message ?: "Failed to request verification"
                    ) 
                }
            }
        }
    }

    fun verifyRegistration(request: VerifyRegistrationRequest) {
        viewModelScope.launch {
             _state.update { it.copy(isLoading = true, errorMessage = null, successMessage = null) }
            
             val result = repository.verifyRegistration(request)
             
             result.onSuccess { authResp ->
                 _state.update { 
                     it.copy(
                         isLoading = false,
                         successMessage = authResp.msg ?: "¡Cuenta verificada! Puedes iniciar sesión.",
                         showVerificationStep = false
                     ) 
                 }
             }.onFailure { error ->
                 _state.update { 
                     it.copy(
                         isLoading = false,
                         errorMessage = error.message ?: "Failed to verify code"
                     ) 
                 }
             }
        }
    }
    
    fun clearMessages() {
        _state.update { it.copy(errorMessage = null, successMessage = null) }
    }
}
