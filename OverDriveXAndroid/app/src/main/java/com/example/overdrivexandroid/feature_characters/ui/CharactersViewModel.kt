package com.example.overdrivexandroid.feature_characters.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.overdrivexandroid.core.session.SessionManager
import com.example.overdrivexandroid.feature_characters.data.CharactersRepository
import com.example.overdrivexandroid.feature_characters.domain.Character
import com.example.overdrivexandroid.feature_characters.domain.GameRoster
import com.example.overdrivexandroid.feature_characters.domain.WEB_ROSTERS
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class CharactersState(
    val rosters: List<GameRoster> = WEB_ROSTERS,
    val selectedGameIndex: Int = 0,
    val selectedCharacter: Character? = null,
    val isSaving: Boolean = false,
    val saveSuccess: Boolean = false,
    val errorMessage: String? = null
)

class CharactersViewModel(application: Application) : AndroidViewModel(application) {
    private val repository = CharactersRepository()

    private val _state = MutableStateFlow(CharactersState())
    val state: StateFlow<CharactersState> = _state.asStateFlow()

    fun selectGame(index: Int) {
        _state.update { 
            it.copy(
                selectedGameIndex = index,
                selectedCharacter = null, // Reset char when changing game
                saveSuccess = false,
                errorMessage = null
            ) 
        }
    }

    fun selectCharacter(character: Character) {
        _state.update {
            it.copy(
                selectedCharacter = character,
                saveSuccess = false,
                errorMessage = null
            )
        }
    }

    fun saveSelectedCharacter() {
        val character = _state.value.selectedCharacter ?: return

        viewModelScope.launch {
            _state.update { it.copy(isSaving = true, errorMessage = null, saveSuccess = false) }

            val result = repository.updateAvatar(character.icon, character.image)
            
            result.onSuccess {
                // Save locally so the app reflects it immediately everywhere (Dashboard, Matchmaking)
                SessionManager.saveAvatarUrl(getApplication(), character.icon, character.image)
                
                _state.update { it.copy(isSaving = false, saveSuccess = true) }
            }.onFailure { error ->
                _state.update { it.copy(isSaving = false, errorMessage = error.message) }
            }
        }
    }

    fun clearMessages() {
        _state.update { it.copy(saveSuccess = false, errorMessage = null) }
    }
}
