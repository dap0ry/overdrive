package com.example.overdrivexandroid.feature_home.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.overdrivexandroid.core.session.SessionManager
import com.example.overdrivexandroid.feature_home.data.DashboardRepository
import com.example.overdrivexandroid.feature_home.domain.DashboardResponse
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class DashboardState(
    val isLoading: Boolean = true,
    val data: DashboardResponse? = null,
    val errorMessage: String? = null
)

class DashboardViewModel(application: Application) : AndroidViewModel(application) {
    private val repository = DashboardRepository()

    private val _state = MutableStateFlow(DashboardState())
    val state: StateFlow<DashboardState> = _state.asStateFlow()

    fun loadDashboard(userId: String) {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true, errorMessage = null) }

            val result = repository.fetchDashboard(userId)

            result.onSuccess { dashData ->
                // Persist avatar URL in SessionManager (like web stores in localStorage)
                if (!dashData.avatar_url.isNullOrEmpty()) {
                    SessionManager.saveAvatarUrl(getApplication(), dashData.avatar_url)
                }
                _state.update { it.copy(isLoading = false, data = dashData) }
            }.onFailure { error ->
                _state.update { it.copy(isLoading = false, errorMessage = error.message) }
            }
        }
    }
}
