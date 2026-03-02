package com.example.overdrivexandroid.feature_matchmaking.data

import com.example.overdrivexandroid.core.network.RetrofitClient
import com.example.overdrivexandroid.feature_matchmaking.domain.JoinRequest
import com.example.overdrivexandroid.feature_matchmaking.domain.MatchStatusResponse
import com.example.overdrivexandroid.feature_matchmaking.domain.ReportRequest
import com.example.overdrivexandroid.feature_matchmaking.domain.ReportResponse
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class MatchmakingRepository {
    private val api = RetrofitClient.instance.create(MatchmakingApiService::class.java)

    suspend fun joinQueue(games: List<String>): Result<Unit> = withContext(Dispatchers.IO) {
        try {
            val response = api.joinQueue(JoinRequest(games))
            if (response.isSuccessful) Result.success(Unit)
            else Result.failure(Exception("Error al unirse a la cola: HTTP ${response.code()}"))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun cancelSearch(): Result<Unit> = withContext(Dispatchers.IO) {
        try {
            api.cancelSearch()
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun getStatus(): Result<MatchStatusResponse> = withContext(Dispatchers.IO) {
        try {
            val response = api.getStatus()
            if (response.isSuccessful && response.body() != null) {
                Result.success(response.body()!!)
            } else {
                Result.failure(Exception("Error al obtener estado: HTTP ${response.code()}"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun reportResult(matchId: String, result: String): Result<ReportResponse> = withContext(Dispatchers.IO) {
        try {
            val response = api.reportResult(ReportRequest(matchId, result))
            if (response.isSuccessful && response.body() != null) {
                Result.success(response.body()!!)
            } else {
                Result.failure(Exception("Error al reportar resultado: HTTP ${response.code()}"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
