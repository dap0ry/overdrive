package com.example.overdrivexandroid.feature_auth.data

import com.example.overdrivexandroid.core.network.RetrofitClient
import com.example.overdrivexandroid.feature_auth.domain.AuthResponse
import com.example.overdrivexandroid.feature_auth.domain.LoginRequest
import com.example.overdrivexandroid.feature_auth.domain.RegisterRequest
import com.example.overdrivexandroid.feature_auth.domain.VerifyRegistrationRequest
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class AuthRepository {

    private val api = RetrofitClient.instance.create(AuthApiService::class.java)

    suspend fun login(request: LoginRequest): Result<AuthResponse> = withContext(Dispatchers.IO) {
        try {
            val response = api.login(request)
            if (response.isSuccessful) {
                Result.success(response.body() ?: AuthResponse(msg = "Success but empty body"))
            } else {
                // If API returns 401 or 400
                Result.failure(Exception("Error: ${response.code()} - ${response.message()}"))
            }
        } catch (e: Exception) {
            // Network errors
            Result.failure(e)
        }
    }

    suspend fun requestVerification(request: RegisterRequest): Result<AuthResponse> = withContext(Dispatchers.IO) {
        try {
            val response = api.requestVerification(request)
            if (response.isSuccessful) {
                Result.success(response.body() ?: AuthResponse(msg = "Verification email sent"))
            } else {
                Result.failure(Exception("Error: ${response.code()} - ${response.message()}"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun verifyRegistration(request: VerifyRegistrationRequest): Result<AuthResponse> = withContext(Dispatchers.IO) {
        try {
            val response = api.verifyRegistration(request)
            if (response.isSuccessful) {
                Result.success(response.body() ?: AuthResponse(msg = "Verified successfully"))
            } else {
                Result.failure(Exception("Error: ${response.code()} - ${response.message()}"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
