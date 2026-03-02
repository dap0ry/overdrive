package com.example.overdrivexandroid.feature_home.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Gamepad
import androidx.compose.material.icons.filled.Group
import androidx.compose.material.icons.filled.Logout
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Timeline
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.viewmodel.compose.viewModel
<<<<<<< HEAD
import coil.compose.AsyncImage
=======
import com.example.overdrivexandroid.core.session.SessionManager
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f
import com.example.overdrivexandroid.feature_home.domain.DashboardResponse
import com.example.overdrivexandroid.feature_home.domain.MatchHistory
import coil.compose.AsyncImage

@Composable
fun DashboardScreen(
    userId: String,
    onLogout: () -> Unit,
    onNavigateToMatchmaking: () -> Unit,
    viewModel: DashboardViewModel = viewModel()
) {
    val context = LocalContext.current
    val state by viewModel.state.collectAsState()
    val characterIcon by SessionManager.getCharacterIconFlow(context).collectAsState(initial = null)

    LaunchedEffect(userId) {
        viewModel.loadDashboard(userId)
    }

    if (state.isLoading) {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            CircularProgressIndicator(color = MaterialTheme.colorScheme.primary)
        }
    } else if (state.errorMessage != null) {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            Text("Error: ${state.errorMessage}", color = MaterialTheme.colorScheme.error)
        }
    } else if (state.data != null) {
<<<<<<< HEAD
        DashboardContent(
            data = state.data!!,
            onLogout = onLogout,
            onNavigateToMatchmaking = onNavigateToMatchmaking
        )
=======
        DashboardContent(data = state.data!!, characterIcon = characterIcon, onLogout = onLogout)
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f
    }
}

@Composable
<<<<<<< HEAD
fun DashboardContent(
    data: DashboardResponse,
    onLogout: () -> Unit,
    onNavigateToMatchmaking: () -> Unit
) {
=======
fun DashboardContent(data: DashboardResponse, characterIcon: String?, onLogout: () -> Unit) {
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
    ) {
        // Header
        item {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 24.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    // Profile picture from API
                    Box(
                        modifier = Modifier
                            .size(48.dp)
                            .clip(RoundedCornerShape(8.dp))
                            .background(MaterialTheme.colorScheme.primary),
                        contentAlignment = Alignment.Center
                    ) {
<<<<<<< HEAD
                        if (!data.avatar_url.isNullOrEmpty()) {
                            AsyncImage(
                                model = data.avatar_url,
                                contentDescription = "Foto de perfil",
                                contentScale = ContentScale.Crop,
                                modifier = Modifier
                                    .fillMaxSize()
                                    .clip(RoundedCornerShape(8.dp))
                            )
                        } else {
                            Icon(
                                imageVector = Icons.Default.Person,
                                contentDescription = "Sin foto",
=======
                        if (characterIcon != null) {
                            AsyncImage(
                                model = characterIcon,
                                contentDescription = "Profile Picture",
                                contentScale = ContentScale.Crop,
                                modifier = Modifier.fillMaxSize()
                            )
                        } else {
                            Icon(
                                imageVector = Icons.Default.EmojiEvents,
                                contentDescription = "Trophy",
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f
                                tint = Color.White
                            )
                        }
                    }
                    Spacer(modifier = Modifier.width(16.dp))
                    Column {
                        Text(
<<<<<<< HEAD
                            text = "OVERDRIVEX",
=======
                            text = "OverDriveX",
>>>>>>> 702319da4e2e6bf584bba4f188e108668b61949f
                            color = Color.White,
                            fontSize = 24.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = "Hola, ${data.username}",
                            color = Color.Gray,
                            fontSize = 14.sp
                        )
                    }
                }

                IconButton(onClick = onLogout) {
                    Icon(
                        imageVector = Icons.Default.Logout,
                        contentDescription = "Cerrar sesión",
                        tint = Color.Gray
                    )
                }
            }
        }

        // Stats Grid
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                StatCard(
                    modifier = Modifier.weight(1f),
                    title = "Rango General",
                    value = data.stats.global_rank,
                    subtitle = "Nivel ${data.level} • ${data.stats.global_elo} pts",
                    icon = Icons.Default.EmojiEvents,
                    accentColor = MaterialTheme.colorScheme.primary
                )
                StatCard(
                    modifier = Modifier.weight(1f),
                    title = "Total Victorias",
                    value = "${data.stats.total_wins} victorias",
                    subtitle = "Racha",
                    icon = Icons.Default.Timeline,
                    accentColor = MaterialTheme.colorScheme.tertiary
                )
            }
            Spacer(modifier = Modifier.height(16.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                StatCard(
                    modifier = Modifier.weight(1f),
                    title = "Amigos Online",
                    value = "${data.friends.online} / ${data.friends.total}",
                    subtitle = "${data.friends.pending} solicitudes",
                    icon = Icons.Default.Group,
                    accentColor = Color(0xFF00BFFF)
                )
                StatCard(
                    modifier = Modifier.weight(1f),
                    title = "Torneos",
                    value = "${data.total_tournaments} activos",
                    subtitle = "Participando",
                    icon = Icons.Default.EmojiEvents,
                    accentColor = MaterialTheme.colorScheme.secondary
                )
            }
        }

        // Buscar Partida Button
        item {
            Spacer(modifier = Modifier.height(24.dp))
            Button(
                onClick = onNavigateToMatchmaking,
                colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.primary),
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(80.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(imageVector = Icons.Default.Gamepad, contentDescription = "Gamepad", modifier = Modifier.size(32.dp))
                        Spacer(modifier = Modifier.width(16.dp))
                        Column {
                            Text("Buscar Partida", fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Color.White)
                            Text("Comienza a luchar ahora", fontSize = 12.sp, color = Color.White.copy(alpha = 0.8f))
                        }
                    }
                    Button(
                        onClick = onNavigateToMatchmaking,
                        colors = ButtonDefaults.buttonColors(containerColor = Color.White),
                        shape = RoundedCornerShape(8.dp)
                    ) {
                        Text("Jugar", color = MaterialTheme.colorScheme.primary, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }

        // Recent Activity
        item {
            Spacer(modifier = Modifier.height(24.dp))
            Text(
                "Actividad Reciente",
                color = Color.White,
                fontSize = 18.sp,
                fontWeight = FontWeight.Bold
            )
            Spacer(modifier = Modifier.height(12.dp))
        }

        items(data.last_matches) { match ->
            MatchRow(match)
            Spacer(modifier = Modifier.height(8.dp))
        }

        item { Spacer(modifier = Modifier.height(80.dp)) }
    }
}

@Composable
fun StatCard(
    modifier: Modifier = Modifier,
    title: String,
    value: String,
    subtitle: String,
    icon: ImageVector,
    accentColor: Color
) {
    Card(
        modifier = modifier
            .border(1.dp, accentColor.copy(alpha = 0.3f), RoundedCornerShape(12.dp)),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        shape = RoundedCornerShape(12.dp)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(imageVector = icon, contentDescription = title, tint = accentColor, modifier = Modifier.size(16.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text(text = title, color = Color.Gray, fontSize = 12.sp)
            }
            Spacer(modifier = Modifier.height(16.dp))
            Text(text = value, color = accentColor, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            Spacer(modifier = Modifier.height(16.dp))
            Text(text = subtitle, color = Color.Gray, fontSize = 12.sp)
        }
    }
}

@Composable
fun MatchRow(match: MatchHistory) {
    val isWin = match.result == "WIN"
    val resultColor = if (isWin) MaterialTheme.colorScheme.tertiary else MaterialTheme.colorScheme.primary

    Card(
        modifier = Modifier
            .fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        shape = RoundedCornerShape(12.dp)
    ) {
        Row(
            modifier = Modifier
                .padding(16.dp)
                .fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(40.dp)
                        .clip(RoundedCornerShape(8.dp))
                        .border(1.dp, resultColor.copy(alpha = 0.5f), RoundedCornerShape(8.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Default.EmojiEvents,
                        contentDescription = "Game",
                        tint = resultColor,
                        modifier = Modifier.size(20.dp)
                    )
                }
                Spacer(modifier = Modifier.width(16.dp))
                Column {
                    Text(text = match.game_name, color = Color.White, fontWeight = FontWeight.Bold)
                    Text(text = "ELO ${match.elo_before} -> ${match.elo_after}", color = Color.Gray, fontSize = 12.sp)
                }
            }

            Column(horizontalAlignment = Alignment.End) {
                Box(
                    modifier = Modifier
                        .background(resultColor.copy(alpha = 0.2f), RoundedCornerShape(4.dp))
                        .padding(horizontal = 8.dp, vertical = 4.dp)
                ) {
                    Text(
                        text = if (isWin) "Victoria" else "Derrota",
                        color = resultColor,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
                Text(text = "Reciente", color = Color.Gray, fontSize = 10.sp, modifier = Modifier.padding(top = 4.dp))
            }
        }
    }
}
