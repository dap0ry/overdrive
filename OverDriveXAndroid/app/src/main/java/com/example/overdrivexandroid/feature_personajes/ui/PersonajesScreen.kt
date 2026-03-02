package com.example.overdrivexandroid.feature_personajes.ui

import android.content.Context
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Person
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import coil.request.ImageRequest
import com.example.overdrivexandroid.core.session.SessionManager
import com.example.overdrivexandroid.feature_personajes.domain.Character
import com.example.overdrivexandroid.feature_personajes.domain.GameRoster
import com.example.overdrivexandroid.feature_personajes.domain.RosterData
import kotlinx.coroutines.launch

// ─── Theme colors ────────────────────────────────────────────────────────────
private val DarkBg    = Color(0xFF0A0A0A)
private val SurfaceBg = Color(0xFF141414)
private val CardBg    = Color(0xFF1C1C1E)
private val AccentRed = Color(0xFFFF1A1A)
private val AccentCyan= Color(0xFF00D4FF)
private val TextWhite = Color(0xFFFFFFFF)
private val TextGray  = Color(0xFF9CA3AF)

@Composable
fun PersonajesScreen() {
    val context = LocalContext.current

    // State: which game row and which character are active
    var selectedRow by remember { mutableIntStateOf(0) }
    var selectedCol by remember { mutableIntStateOf(0) }
    var saved by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()

    val rosters = RosterData.ROSTERS
    val currentGame = rosters[selectedRow]
    val currentChar = currentGame.chars[selectedCol]

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(DarkBg)
    ) {
        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(bottom = 100.dp)
        ) {
            // Header title
            item {
                PersonajesHeader()
            }

            // Featured character art
            item {
                FeaturedCharacterPanel(
                    context = context,
                    character = currentChar,
                    gameName = currentGame.gameName
                )
                Spacer(modifier = Modifier.height(16.dp))
            }

            // Game roster rows
            itemsIndexed(rosters) { rowIndex, roster ->
                GameRosterRow(
                    context = context,
                    roster = roster,
                    rowIndex = rowIndex,
                    selectedRow = selectedRow,
                    selectedCol = selectedCol,
                    onCharSelected = { col ->
                        selectedRow = rowIndex
                        selectedCol = col
                        saved = false
                    }
                )
                Spacer(modifier = Modifier.height(8.dp))
            }

            // Save button
            item {
                Spacer(modifier = Modifier.height(16.dp))
                SaveCharacterButton(
                    saved = saved,
                    onClick = {
                        saved = true
                        val iconToSave = if (currentChar.iconAsset.isNotBlank()) {
                            "file:///android_asset/${currentChar.iconAsset}"
                        } else {
                            currentChar.iconUrl ?: ""
                        }
                        if (iconToSave.isNotBlank()) {
                            scope.launch {
                                SessionManager.saveCharacterIcon(context, iconToSave)
                            }
                        }
                    }
                )
                Spacer(modifier = Modifier.height(16.dp))
            }
        }
    }
}

// ─── Header ──────────────────────────────────────────────────────────────────
@Composable
private fun PersonajesHeader() {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .background(
                Brush.horizontalGradient(
                    colors = listOf(Color(0xFF0D0D0D), Color(0xFF1A0A0A), Color(0xFF0D0D0D))
                )
            )
            .padding(vertical = 20.dp, horizontal = 16.dp),
        contentAlignment = Alignment.Center
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Text(
                text = "SELECCIÓN DE PERSONAJE",
                color = AccentCyan,
                fontSize = 18.sp,
                fontWeight = FontWeight.ExtraBold,
                letterSpacing = 2.sp
            )
            Spacer(modifier = Modifier.height(2.dp))
            Box(
                modifier = Modifier
                    .width(120.dp)
                    .height(2.dp)
                    .background(AccentRed)
            )
        }
    }
}

// ─── Featured character art panel ────────────────────────────────────────────
@Composable
private fun FeaturedCharacterPanel(
    context: Context,
    character: Character,
    gameName: String
) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(320.dp)
            .padding(horizontal = 16.dp)
            .clip(RoundedCornerShape(16.dp))
            .border(2.dp, AccentCyan.copy(alpha = 0.6f), RoundedCornerShape(16.dp))
            .background(CardBg)
    ) {
        // Character full art
        val imageModel = buildImageModel(context, character)
        AsyncImage(
            model = imageModel,
            contentDescription = character.name,
            contentScale = ContentScale.Fit,
            modifier = Modifier
                .fillMaxSize()
                .padding(8.dp)
        )

        // Gradient overlay at bottom for text readability
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(120.dp)
                .align(Alignment.BottomCenter)
                .background(
                    Brush.verticalGradient(
                        colors = listOf(Color.Transparent, Color(0xEE0A0A0A))
                    )
                )
        )

        // Name + game overlay
        Column(
            modifier = Modifier
                .align(Alignment.BottomStart)
                .padding(16.dp)
        ) {
            Text(
                text = character.name.uppercase(),
                color = TextWhite,
                fontSize = 22.sp,
                fontWeight = FontWeight.ExtraBold
            )
            Text(
                text = gameName,
                color = AccentRed,
                fontSize = 12.sp,
                fontWeight = FontWeight.SemiBold,
                letterSpacing = 1.sp
            )
        }
    }
}

// ─── Game row with horizontal scrollable character icons ──────────────────────
@Composable
private fun GameRosterRow(
    context: Context,
    roster: GameRoster,
    rowIndex: Int,
    selectedRow: Int,
    selectedCol: Int,
    onCharSelected: (Int) -> Unit
) {
    val isActiveRow = rowIndex == selectedRow
    val rowBorderColor by animateColorAsState(
        targetValue = if (isActiveRow) AccentCyan else Color.Transparent,
        animationSpec = tween(300),
        label = "rowBorder"
    )

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 12.dp)
            .clip(RoundedCornerShape(12.dp))
            .border(1.dp, rowBorderColor, RoundedCornerShape(12.dp))
            .background(SurfaceBg)
            .padding(10.dp)
    ) {
        // Game logo row header
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.padding(bottom = 8.dp)
        ) {
            // Game logo
            val logoModel = remember(roster.logoAsset) {
                ImageRequest.Builder(context)
                    .data("file:///android_asset/${roster.logoAsset}")
                    .build()
            }
            AsyncImage(
                model = logoModel,
                contentDescription = roster.gameName,
                modifier = Modifier.height(28.dp),
                contentScale = ContentScale.Fit
            )
            Spacer(modifier = Modifier.width(8.dp))
            if (isActiveRow) {
                Box(
                    modifier = Modifier
                        .background(AccentRed.copy(alpha = 0.2f), RoundedCornerShape(4.dp))
                        .padding(horizontal = 6.dp, vertical = 2.dp)
                ) {
                    Text(
                        text = "ACTIVO",
                        color = AccentRed,
                        fontSize = 9.sp,
                        fontWeight = FontWeight.Bold,
                        letterSpacing = 1.sp
                    )
                }
            }
        }

        // Horizontally scrollable character icons
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            roster.chars.forEachIndexed { colIndex, char ->
                CharacterIcon(
                    context = context,
                    character = char,
                    isSelected = isActiveRow && colIndex == selectedCol,
                    onClick = { onCharSelected(colIndex) }
                )
            }
        }
    }
}

// ─── Individual character icon ────────────────────────────────────────────────
@Composable
private fun CharacterIcon(
    context: Context,
    character: Character,
    isSelected: Boolean,
    onClick: () -> Unit
) {
    val scale by animateFloatAsState(
        targetValue = if (isSelected) 1.08f else 1f,
        animationSpec = tween(200),
        label = "iconScale"
    )
    val borderColor by animateColorAsState(
        targetValue = if (isSelected) AccentCyan else Color(0xFF3A3A3A),
        animationSpec = tween(200),
        label = "iconBorder"
    )

    Box(
        modifier = Modifier
            .size(60.dp)
            .scale(scale)
            .clip(RoundedCornerShape(8.dp))
            .border(2.dp, borderColor, RoundedCornerShape(8.dp))
            .background(if (isSelected) CardBg else Color(0xFF111111))
            .clickable { onClick() },
        contentAlignment = Alignment.Center
    ) {
        val iconModel = buildIconModel(context, character)
        AsyncImage(
            model = iconModel,
            contentDescription = character.name,
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize()
        )

        // Selected overlay
        if (isSelected) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(AccentCyan.copy(alpha = 0.15f))
            )
        }
    }
}

// ─── Save character button ────────────────────────────────────────────────────
@Composable
private fun SaveCharacterButton(saved: Boolean, onClick: () -> Unit) {
    val bgColor by animateColorAsState(
        targetValue = if (saved) Color(0xFF16A34A) else AccentRed,
        animationSpec = tween(400),
        label = "saveBg"
    )

    Button(
        onClick = onClick,
        colors = ButtonDefaults.buttonColors(containerColor = bgColor),
        shape = RoundedCornerShape(12.dp),
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp)
            .height(56.dp)
    ) {
        if (saved) {
            Icon(
                imageVector = Icons.Default.Check,
                contentDescription = "Guardado",
                tint = TextWhite,
                modifier = Modifier.size(20.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
                "¡GUARDADO EN EL PERFIL!",
                color = TextWhite,
                fontWeight = FontWeight.ExtraBold,
                fontSize = 15.sp,
                letterSpacing = 1.sp
            )
        } else {
            Icon(
                imageVector = Icons.Default.Person,
                contentDescription = "Guardar",
                tint = TextWhite,
                modifier = Modifier.size(20.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
                "[ENTER] GUARDAR PERSONAJE",
                color = TextWhite,
                fontWeight = FontWeight.ExtraBold,
                fontSize = 15.sp,
                letterSpacing = 1.sp
            )
        }
    }
}

// ─── Helpers to build Coil ImageRequest from asset path or URL ────────────────
private fun buildImageModel(context: Context, character: Character): ImageRequest {
    val uri = if (character.imageAsset.isNotBlank()) {
        "file:///android_asset/${character.imageAsset}"
    } else {
        character.imageUrl ?: "https://placehold.co/400x600/333/FFF?text=${character.name}"
    }
    return ImageRequest.Builder(context).data(uri).build()
}

private fun buildIconModel(context: Context, character: Character): ImageRequest {
    val uri = if (character.iconAsset.isNotBlank()) {
        "file:///android_asset/${character.iconAsset}"
    } else {
        character.iconUrl ?: "https://placehold.co/100x100/333/FFF?text=${character.name.take(3)}"
    }
    return ImageRequest.Builder(context).data(uri).build()
}
