package com.example.overdrivexandroid.feature_personajes.domain

/**
 * Data model for a single character in a game roster.
 */
data class Character(
    val id: String,
    val name: String,
    val iconAsset: String,   // e.g. "personajes/iconos/SolGuiltyGearIcon.png"
    val imageAsset: String,  // e.g. "personajes/imgs/SolGuiltyGear.png"
    val iconUrl: String? = null,   // fallback URL
    val imageUrl: String? = null   // fallback URL
)

/**
 * Data model for a game franchise with its character roster.
 */
data class GameRoster(
    val gameId: String,
    val gameName: String,
    val logoAsset: String,  // e.g. "personajes/logos/GuiltyGearStriveLogo.png"
    val chars: List<Character>
)

/**
 * The full roster data mirroring the web's personajes.js ROSTERS array.
 */
object RosterData {
    val ROSTERS: List<GameRoster> = listOf(
        GameRoster(
            gameId = "ggst",
            gameName = "Guilty Gear Strive",
            logoAsset = "personajes/logos/GuiltyGearStriveLogo.png",
            chars = listOf(
                Character("sol", "Sol Badguy", "personajes/iconos/SolGuiltyGearIcon.png", "personajes/imgs/SolGuiltyGear.png"),
                Character("ky", "Ky Kiske", "personajes/iconos/KiGuiltyGearIcon.png", "personajes/imgs/KiGuiltyGear.png"),
                Character("may", "May", "personajes/iconos/MayGuiltyGearIcon.png", "personajes/imgs/MayGuiltyGear.png"),
                Character("aba", "A.B.A", "personajes/iconos/AbaGuiltyGearIcon.png", "personajes/imgs/AbaGuiltyGear.png"),
                Character("anji", "Anji Mito", "personajes/iconos/AnjiGuiltyGearIcon.png", "personajes/imgs/AnjiGuiltyGear.png"),
                Character("asuka", "Asuka R#", "personajes/iconos/AsukaGuiltyGearIcon.png", "personajes/imgs/AsukaGuiltyGear.png"),
                Character("axl", "Axl Low", "personajes/iconos/AxelGuiltyGearIcon.png", "personajes/imgs/AxelGuiltyGear.png"),
                Character("baiken", "Baiken", "personajes/iconos/BaikenGuiltyGearIcon.png", "personajes/imgs/BaikenGuiltyGear.png"),
                Character("bedman", "Bedman?", "personajes/iconos/BedManGuiltyGearIcon.png", "personajes/imgs/BedManGuiltyGear.png"),
                Character("bridget", "Bridget", "personajes/iconos/BridgetGuiltyGearIcon.png", "personajes/imgs/BridgetGuiltyGear.png"),
                Character("chaos", "Happy Chaos", "personajes/iconos/ChaosGuiltyGearIcon.png", "personajes/imgs/ChaosGuiltyGear.png"),
                Character("chipp", "Chipp Zanuff", "personajes/iconos/ChipGuiltyGearIcon.png", "personajes/imgs/ChipGuiltyGear.png"),
                Character("elphet", "Elphelt Valentine", "personajes/iconos/ElphetGuiltyGearIcon.png", "personajes/imgs/ElphetGuiltyGear.png"),
                Character("faust", "Faust", "personajes/iconos/FaustGuiltyGearIcon.png", "personajes/imgs/FaustGuiltyGear.png"),
                Character("giovanna", "Giovanna", "personajes/iconos/GiovanaGuiltyGearIcon.png", "personajes/imgs/GiovanaGuiltyGear.png"),
                Character("ino", "I-No", "personajes/iconos/InoGuiltyGearIcon.png", "personajes/imgs/InoGuiltyGear.png"),
                Character("jacko", "Jack-O", "personajes/iconos/JackOGuiltyGearIcon.png", "personajes/imgs/JackOGuiltyGear.png"),
                Character("johnny", "Johnny", "personajes/iconos/JonnyGuiltyGearIcon.png", "personajes/imgs/JonnyGuiltyGear.png"),
                Character("leo", "Leo Whitefang", "personajes/iconos/LeoGuiltyGearIcon.png", "personajes/imgs/LeoGuiltyGear.png"),
                Character("lewis", "Goldlewis Dickinson", "personajes/iconos/LewisGuiltyGearIcon.png", "personajes/imgs/LewisGuiltyGear.png"),
                Character("millia", "Millia Rage", "personajes/iconos/MilliaGuiltyGearIcon.png", "personajes/imgs/MilliaGuiltyGear.png"),
                Character("nagoriyuki", "Nagoriyuki", "personajes/iconos/NagoriyukiGuiltyGearIcon.png", "personajes/imgs/NagoriyukiGuiltyGear.png"),
                Character("potemkin", "Potemkin", "personajes/iconos/PotenkinGuiltyGearIcon.png", "personajes/imgs/PotenkinGuiltyGear.png"),
                Character("queendizzy", "Queen Dizzy", "personajes/iconos/QueenDizzyGuityGearIcon.png", "personajes/imgs/QueenDizzyGuiltyGear.png"),
                Character("ramlethal", "Ramlethal Valentine", "personajes/iconos/RamlethalGuiltyGearIcon.png", "personajes/imgs/RamlethalGuiltyGear.png"),
                Character("sin", "Sin Kiske", "personajes/iconos/SinGuiltyGearIcon.png", "personajes/imgs/SinGuiltyGear.png"),
                Character("slayer", "Slayer", "personajes/iconos/SlayerGuiltyGearIcon.png", "personajes/imgs/SlayerGuiltyGear.png"),
                Character("testament", "Testament", "personajes/iconos/TestamentGuiltyGearIcon.png", "personajes/imgs/TestamentGuiltyGear.png"),
                Character("zato", "Zato-1", "personajes/iconos/ZatoGuiltyGearIcon.png", "personajes/imgs/ZatoGuiltyGear.png")
            )
        ),
        GameRoster(
            gameId = "sf6",
            gameName = "Street Fighter 6",
            logoAsset = "personajes/logos/StreetFighterLogo.png",
            chars = listOf(
                Character("ryu", "Ryu", "", "", "https://placehold.co/100x100/444/FFF?text=Ryu", "https://placehold.co/600x800/555/FFF?text=Ryu"),
                Character("chunli", "Chun-Li", "", "", "https://placehold.co/100x100/444/FFF?text=ChunLi", "https://placehold.co/600x800/555/FFF?text=ChunLi"),
                Character("ken", "Ken Masters", "", "", "https://placehold.co/100x100/444/FFF?text=Ken", "https://placehold.co/600x800/555/FFF?text=Ken"),
                Character("juri", "Juri Han", "", "", "https://placehold.co/100x100/444/FFF?text=Juri", "https://placehold.co/600x800/555/FFF?text=Juri"),
                Character("luke", "Luke", "", "", "https://placehold.co/100x100/444/FFF?text=Luke", "https://placehold.co/600x800/555/FFF?text=Luke")
            )
        ),
        GameRoster(
            gameId = "tk8",
            gameName = "Tekken 8",
            logoAsset = "personajes/logos/Tekken8Logo.png",
            chars = listOf(
                Character("jin", "Jin Kazama", "", "", "https://placehold.co/100x100/223/FFF?text=Jin", "https://placehold.co/600x800/223/FFF?text=Jin"),
                Character("kazuya", "Kazuya Mishima", "", "", "https://placehold.co/100x100/223/FFF?text=Kazuya", "https://placehold.co/600x800/223/FFF?text=Kazuya"),
                Character("nina", "Nina Williams", "", "", "https://placehold.co/100x100/223/FFF?text=Nina", "https://placehold.co/600x800/223/FFF?text=Nina")
            )
        ),
        GameRoster(
            gameId = "dbfz",
            gameName = "DB FighterZ",
            logoAsset = "personajes/logos/DragonBallFighterZLogo.png",
            chars = listOf(
                Character("goku", "Son Goku", "", "", "https://placehold.co/100x100/445/FFF?text=Goku", "https://placehold.co/600x800/445/FFF?text=Goku"),
                Character("vegeta", "Vegeta", "", "", "https://placehold.co/100x100/445/FFF?text=Vegeta", "https://placehold.co/600x800/445/FFF?text=Vegeta"),
                Character("cell", "Perfect Cell", "", "", "https://placehold.co/100x100/445/FFF?text=Cell", "https://placehold.co/600x800/445/FFF?text=Cell"),
                Character("frieza", "Frieza", "", "", "https://placehold.co/100x100/445/FFF?text=Frieza", "https://placehold.co/600x800/445/FFF?text=Frieza"),
                Character("gohan", "Gohan", "", "", "https://placehold.co/100x100/445/FFF?text=Gohan", "https://placehold.co/600x800/445/FFF?text=Gohan")
            )
        ),
        GameRoster(
            gameId = "sg",
            gameName = "Skullgirls",
            logoAsset = "personajes/logos/SkullgirlsLogo.png",
            chars = listOf(
                Character("devil", "Devil", "personajes/iconos/DevilSkullGirlsIcon.png", "personajes/imgs/DevilSkullGirls.png")
            )
        ),
        GameRoster(
            gameId = "doa6",
            gameName = "Dead or Alive 6",
            logoAsset = "personajes/logos/Doa6Logo.png",
            chars = listOf(
                Character("kasumi", "Kasumi", "personajes/iconos/KasumiDoa6Icon.png", "personajes/imgs/KasumiDoa6.png"),
                Character("hayabusa", "Ryu Hayabusa", "personajes/iconos/HayabusaDoa6Icon.png", "personajes/imgs/HayabusaDoa6.png"),
                Character("hayate", "Hayate", "personajes/iconos/HayateDoa6Icon.png", "personajes/imgs/HayateDoa6.png"),
                Character("helena", "Helena Douglas", "personajes/iconos/HelenaDoa6Icon.png", "personajes/imgs/HelenaDoa6.png"),
                Character("honoka", "Honoka", "personajes/iconos/HonokaDoa6Icon.png", "personajes/imgs/HonokaDoa6.png"),
                Character("jann", "Jann Lee", "personajes/iconos/JannDoa6Icon.png", "personajes/imgs/JannDoa6.png"),
                Character("diego", "Diego", "personajes/iconos/DiegoDoa6Icon.png", "personajes/imgs/DiegoDoa6.png"),
                Character("zack", "Zack", "personajes/iconos/ZackDoa6Icon.png", "personajes/imgs/ZackDoa6.png")
            )
        )
    )
}
