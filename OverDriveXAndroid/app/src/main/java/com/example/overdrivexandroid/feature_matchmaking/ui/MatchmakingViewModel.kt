package com.example.overdrivexandroid.feature_matchmaking.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.overdrivexandroid.core.session.SessionManager
import com.example.overdrivexandroid.feature_matchmaking.data.MatchmakingRepository
import com.example.overdrivexandroid.feature_matchmaking.domain.MatchmakingGame
import com.example.overdrivexandroid.feature_matchmaking.domain.JoinRequest
import com.example.overdrivexandroid.feature_matchmaking.domain.MatchStatusResponse
import com.example.overdrivexandroid.feature_matchmaking.domain.ReportRequest
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

enum class MatchmakingScreenState {
    SELECTOR,
    SEARCHING,
    VERSUS,
    DISPUTE
}

data class MatchmakingState(
    val screenState: MatchmakingScreenState = MatchmakingScreenState.SELECTOR,
    val availableGames: List<MatchmakingGame> = listOf(
        MatchmakingGame("street-fighter-6", "Street Fighter 6"),
        MatchmakingGame("tekken-8", "Tekken 8"),
        MatchmakingGame("dragon-ball-fighterz", "DB FighterZ"),
        MatchmakingGame("guilty-gear-strive", "Guilty Gear Strive")
    ),
    val selectedGameSlugs: Set<String> = emptySet(),
    val currentMatchId: String? = null,
    val matchData: MatchStatusResponse? = null,
    val activeTimerSeconds: Int = 15 * 60, // 15 mins default
    val errorMessage: String? = null,
    
    // NEW: Loaded from session to render the left player correctly
    val myUsername: String = "TÚ",
    val myFullCharUrl: String? = null
)

class MatchmakingViewModel(application: Application) : AndroidViewModel(application) {
    private val repository = MatchmakingRepository()

    private val _state = MutableStateFlow(MatchmakingState())
    val state: StateFlow<MatchmakingState> = _state.asStateFlow()

    private var pollingJob: Job? = null
    private var timerJob: Job? = null

    init {
        // Load session data for "Versus" screen fallback
        viewModelScope.launch {
            val context = getApplication<Application>()
            val fullChar = SessionManager.getFullCharUrl(context)
            _state.update { it.copy(myFullCharUrl = fullChar) }
            
            checkStatus() // Check on enter just in case
        }
    }

    fun toggleGameSelection(slug: String) {
        _state.update {
            val newSelection = if (it.selectedGameSlugs.contains(slug)) {
                it.selectedGameSlugs - slug
            } else {
                it.selectedGameSlugs + slug
            }
            it.copy(selectedGameSlugs = newSelection, errorMessage = null)
        }
    }

    fun startSearch() {
        val selected = _state.value.selectedGameSlugs.toList()
        if (selected.isEmpty()) {
            _state.update { it.copy(errorMessage = "Selecciona al menos un juego.") }
            return
        }

        viewModelScope.launch {
            val result = repository.joinQueue(selected)
            result.onSuccess {
                _state.update { it.copy(screenState = MatchmakingScreenState.SEARCHING, errorMessage = null) }
                startPolling()
            }.onFailure { err ->
                _state.update { it.copy(errorMessage = err.message) }
            }
        }
    }

    fun cancelSearch() {
        viewModelScope.launch {
            repository.cancelSearch()
            stopPolling()
            _state.update { 
                it.copy(
                    screenState = MatchmakingScreenState.SELECTOR,
                    currentMatchId = null,
                    matchData = null
                ) 
            }
        }
    }

    private fun startPolling() {
        pollingJob?.cancel()
        pollingJob = viewModelScope.launch {
            while (true) {
                checkStatus()
                delay(3000) // Poll every 3s
            }
        }
    }

    private fun stopPolling() {
        pollingJob?.cancel()
        pollingJob = null
    }

    private suspend fun checkStatus() {
        val result = repository.getStatus()
        result.onSuccess { data ->
            when (data.status) {
                "match_found" -> {
                    stopPolling()
                    _state.update { 
                        it.copy(
                            screenState = MatchmakingScreenState.VERSUS,
                            currentMatchId = data.match_id,
                            matchData = data
                        ) 
                    }
                    startMatchTimer()
                }
                "in_queue" -> {
                    _state.update { it.copy(screenState = MatchmakingScreenState.SEARCHING) }
                    if (pollingJob == null) startPolling()
                }
                else -> {
                    _state.update { it.copy(screenState = MatchmakingScreenState.SELECTOR) }
                    stopPolling()
                }
            }
        }
    }

    private fun startMatchTimer() {
        timerJob?.cancel()
        _state.update { it.copy(activeTimerSeconds = 15 * 60) }
        
        timerJob = viewModelScope.launch {
            while (_state.value.activeTimerSeconds > 0) {
                delay(1000)
                _state.update { it.copy(activeTimerSeconds = it.activeTimerSeconds - 1) }
            }
        }
    }

    fun reportResult(resultType: String, onSuccessCallback: () -> Unit) {
        val matchId = _state.value.currentMatchId ?: return

        viewModelScope.launch {
            val result = repository.reportResult(matchId, resultType)
            result.onSuccess { response ->
                timerJob?.cancel()
                if (response.status == "success") {
                    onSuccessCallback()
                } else if (response.status == "disputed") {
                    _state.update { it.copy(screenState = MatchmakingScreenState.DISPUTE) }
                } else {
                    _state.update { it.copy(errorMessage = response.msg) }
                }
            }.onFailure { err ->
                _state.update { it.copy(errorMessage = err.message) }
            }
        }
    }

    fun clearError() {
        _state.update { it.copy(errorMessage = null) }
    }
}
