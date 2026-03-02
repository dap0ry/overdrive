package com.example.overdrivexandroid.core.session

import android.content.Context
import android.util.Base64
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import org.json.JSONObject

private val Context.dataStore by preferencesDataStore(name = "user_prefs")

object SessionManager {
    private val TOKEN_KEY = stringPreferencesKey("jwt_token")
<<<<<<< HEAD
    private val AVATAR_KEY = stringPreferencesKey("avatar_url")
    private val FULL_CHAR_KEY = stringPreferencesKey("full_char_url")

=======
    private val CHARACTER_ICON_KEY = stringPreferencesKey("character_icon")

    /** Persists the selected character's asset path (or URL) for display as profile picture. */
    suspend fun saveCharacterIcon(context: Context, iconPath: String) {
        context.dataStore.edit { prefs ->
            prefs[CHARACTER_ICON_KEY] = iconPath
        }
    }

    /** Returns a Flow of the stored character icon path/URL, or null if never set. */
    fun getCharacterIconFlow(context: Context): Flow<String?> {
        return context.dataStore.data.map { prefs -> prefs[CHARACTER_ICON_KEY] }
    }
    
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f
    // In-memory cache for OkHttp synchronous interceptor
    var currentToken: String? = null
    var currentAvatarUrl: String? = null
    var currentFullCharUrl: String? = null

    suspend fun saveToken(context: Context, token: String) {
        context.dataStore.edit { prefs ->
            prefs[TOKEN_KEY] = token
            currentToken = token
        }
    }

    suspend fun saveAvatarUrl(context: Context, avatarUrl: String, fullCharUrl: String? = null) {
        currentAvatarUrl = avatarUrl
        if (fullCharUrl != null) currentFullCharUrl = fullCharUrl
        context.dataStore.edit { prefs ->
            prefs[AVATAR_KEY] = avatarUrl
            if (fullCharUrl != null) {
                prefs[FULL_CHAR_KEY] = fullCharUrl
            }
        }
    }

    suspend fun getAvatarUrl(context: Context): String? {
        return context.dataStore.data.first()[AVATAR_KEY]
    }

    suspend fun getFullCharUrl(context: Context): String? {
        return context.dataStore.data.first()[FULL_CHAR_KEY]
    }

    suspend fun clearSession(context: Context) {
        context.dataStore.edit { prefs ->
            prefs.remove(TOKEN_KEY)
            prefs.remove(AVATAR_KEY)
            prefs.remove(FULL_CHAR_KEY)
            currentToken = null
            currentAvatarUrl = null
            currentFullCharUrl = null
        }
    }

    fun getTokenFlow(context: Context): Flow<String?> {
        return context.dataStore.data.map { prefs ->
            val token = prefs[TOKEN_KEY]
            currentToken = token
            token
        }
    }

    /**
     * Extracts the user_id (identity) from the JWT token.
     * The token format is header.payload.signature
     */
    fun extractUserIdFromToken(token: String): String? {
        try {
            val parts = token.split(".")
            if (parts.size == 3) {
                val payload = String(Base64.decode(parts[1], Base64.URL_SAFE))
                val json = JSONObject(payload)
                // In flask_jwt_extended, the sub (subject) field usually holds the identity
                return json.optString("sub", null)
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
        return null
    }

    /**
     * Checks if the JWT token is expired by reading the "exp" claim.
     */
    fun isTokenExpired(token: String): Boolean {
        try {
            val parts = token.split(".")
            if (parts.size == 3) {
                val payload = String(Base64.decode(parts[1], Base64.URL_SAFE))
                val json = JSONObject(payload)
                if (json.has("exp")) {
                    val exp = json.getLong("exp")
                    val currentTimeSeconds = System.currentTimeMillis() / 1000
                    return currentTimeSeconds >= exp
                }
            }
        } catch (e: Exception) {
            e.printStackTrace()
        }
        return false
    }
}
