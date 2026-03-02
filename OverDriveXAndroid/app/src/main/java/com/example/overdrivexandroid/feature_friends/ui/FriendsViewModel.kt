package com.example.overdrivexandroid.feature_friends.ui

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.overdrivexandroid.feature_friends.data.FriendsRepository
import com.example.overdrivexandroid.feature_friends.domain.Friend
import com.example.overdrivexandroid.feature_friends.domain.PendingRequest
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class FriendsState(
    val isLoading: Boolean = true,
    val friendsList: List<Friend> = emptyList(),
    val pendingRequests: List<PendingRequest> = emptyList(),
    val errorMessage: String? = null,
    val successMessage: String? = null
)

class FriendsViewModel : ViewModel() {
    private val repository = FriendsRepository()

    private val _state = MutableStateFlow(FriendsState())
    val state: StateFlow<FriendsState> = _state.asStateFlow()

    init {
        loadData()
    }

    fun loadData() {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true, errorMessage = null) }
            
            val friendsResult = repository.getFriendsList()
            val pendingResult = repository.getPendingRequests()

            val friends = friendsResult.getOrDefault(emptyList())
            val pending = pendingResult.getOrDefault(emptyList())

            if (friendsResult.isFailure && pendingResult.isFailure) {
                _state.update { it.copy(isLoading = false, errorMessage = "Error loading friends data") }
            } else {
                _state.update { 
                    it.copy(
                        isLoading = false, 
                        friendsList = friends, 
                        pendingRequests = pending
                    ) 
                }
            }
        }
    }

    fun acceptRequest(requestId: String) {
        viewModelScope.launch {
            val result = repository.acceptRequest(requestId)
            result.onSuccess { msg ->
                _state.update { it.copy(successMessage = msg) }
                loadData() // Refresh list
            }.onFailure { error ->
                _state.update { it.copy(errorMessage = error.message) }
            }
        }
    }

    fun rejectRequest(requestId: String) {
        viewModelScope.launch {
            val result = repository.rejectRequest(requestId)
            result.onSuccess { msg ->
                _state.update { it.copy(successMessage = msg) }
                loadData() // Refresh list
            }.onFailure { error ->
                _state.update { it.copy(errorMessage = error.message) }
            }
        }
    }

    fun sendRequest(username: String) {
        viewModelScope.launch {
            val result = repository.sendFriendRequest(username)
            result.onSuccess { msg ->
                _state.update { it.copy(successMessage = msg) }
            }.onFailure { error ->
                _state.update { it.copy(errorMessage = error.message) }
            }
        }
    }

    fun clearMessages() {
        _state.update { it.copy(errorMessage = null, successMessage = null) }
    }
}
