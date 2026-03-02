package com.example.overdrivexandroid.feature_home.data

import com.example.overdrivexandroid.core.network.RetrofitClient
import com.example.overdrivexandroid.feature_home.domain.DashboardResponse
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class DashboardRepository {
    private val api = RetrofitClient.instance.create(DashboardApiService::class.java)

    suspend fun fetchDashboard(userId: String): Result<DashboardResponse> = withContext(Dispatchers.IO) {
        try {
            val response = api.getDashboard(userId)
            if (response.isSuccessful && response.body() != null) {
                Result.success(response.body()!!)
            } else {
                Result.failure(Exception("Dashboard fetch failed: HTTP ${response.code()}"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
