package com.example.overdrivexandroid.feature_friends.data

import com.example.overdrivexandroid.core.network.RetrofitClient
import com.example.overdrivexandroid.feature_friends.domain.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class FriendsRepository {
    private val api = RetrofitClient.instance.create(FriendsApiService::class.java)

    suspend fun getFriendsList(): Result<List<Friend>> = withContext(Dispatchers.IO) {
        try {
            val response = api.getFriendsList()
            if (response.isSuccessful) {
                Result.success(response.body() ?: emptyList())
            } else {
                Result.failure(Exception("Failed to fetch friends"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun getPendingRequests(): Result<List<PendingRequest>> = withContext(Dispatchers.IO) {
        try {
            val response = api.getPendingRequests()
            if (response.isSuccessful) {
                Result.success(response.body() ?: emptyList())
            } else {
                Result.failure(Exception("Failed to fetch pending requests"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun acceptRequest(requestId: String): Result<String> = withContext(Dispatchers.IO) {
        try {
            val response = api.acceptRequest(FriendActionRequest(requestId))
            if (response.isSuccessful) {
                Result.success(response.body()?.msg ?: "Accepted")
            } else {
                Result.failure(Exception("Failed to accept request"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun rejectRequest(requestId: String): Result<String> = withContext(Dispatchers.IO) {
        try {
            val response = api.rejectRequest(FriendActionRequest(requestId))
            if (response.isSuccessful) {
                Result.success(response.body()?.msg ?: "Rejected")
            } else {
                Result.failure(Exception("Failed to reject request"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun sendFriendRequest(username: String): Result<String> = withContext(Dispatchers.IO) {
        try {
            val response = api.sendFriendRequest(AddFriendRequest(username))
            if (response.isSuccessful) {
                Result.success(response.body()?.msg ?: "Request sent")
            } else {
                // Return error from body if exists, else generic
                val errorBody = response.errorBody()?.string() ?: "Failed to send request"
                Result.failure(Exception(errorBody))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
