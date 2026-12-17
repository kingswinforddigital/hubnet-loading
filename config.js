// Seabright (was HubNet) loading screen settings. Edit this file, not index.html.
// Nothing secret goes here: this page is public.
var HUBNET_LOADING = {
    network: "Seabright",
    tagline: "Custom servers. One network.",

    // Look: "roles" (innocent / traitor / detective), "winter" (the Christmas lodge), or "auto":
    // winter all December, roles the rest of the year.
    theme: "auto",
    // Roles look: the line under each role, and the big question (leave out for the defaults)
    // roles: { innocent: "...", traitor: "...", detective: "..." },
    // question: "Which one are you?",
    discord: "",            // e.g. "discord.gg/yourcode" (shown as text: links can't be clicked while loading)
    website: "",            // e.g. "seabright.gg"

    // Background pictures, shown in turn. Put the files next to this page (e.g. "bg/1.jpg").
    // Map-specific pictures win: "maps/ttt_lego.jpg" is used on ttt_lego if listed in mapImages.
    backgrounds: [],
    mapImages: {},          // { ttt_lego: "maps/ttt_lego.jpg" }

    // Tips, shown one at a time.
    tips: [
        "Press F4 to open the Seabright menu: shop, loadout, season pass and more.",
        "Tap H to play your quick taunt. Hold H for the taunt wheel.",
        "Type /rtv to ask for a map vote.",
        "Crates, cosmetics and your loadout follow you across every Seabright server.",
        "Spotted a rule breaker? Report them from the scoreboard (Tab).",
        "Start a chat message with @ to message staff privately.",
        "Change your crosshair in F4 > Settings > Crosshair.",
        "Daily rewards and the season pass reset on time, so check back.",
        "Crates drop at the end of rounds you play. Some are collection crates: see them in F4 > Collections.",
        "Ten collection skins of one grade trade up for one of the next grade (F4 > Inventory > Trade up).",
        "Press G with a gun out to inspect its skin.",
    ],

    // Short rules list (TTT servers). Full rules in game: F4 > Rules.
    rules: [
        "Be decent. Banter is fine; stop when asked.",
        "No hate, spam or advertising.",
        "Every shot needs a reason you could explain to staff.",
        "Dead means silent: no ghosting.",
        "No cheats or exploits. Report bugs instead.",
        "Staff make the call. Appeal on Discord, not in game.",
    ],

    // Per-map profiles: the first whose "match" (a regular expression) fits the map name replaces the
    // settings it lists. The hub (hub_seabright_vN) gets the Seabright sunset look and its own tips and rules.
    profiles: [
        { match: "^hub_", theme: "seabright", tagline: "Casino \u00b7 Arcade \u00b7 Pier \u00b7 Cinema",
          tips: [
            "Press E on almost anything: machines, seats, booths, shop counters and the change machines.",
            "Swap Coins for chips at the change machines in the Lucky Tide casino, and cash out there too.",
            "Sitting at a slot? SPACE spins. Tap the screen's AUTO and TURBO buttons to play faster.",
            "Pier games, claw machines and the arcade cost a few Coins and pay out tickets for the prize counter.",
            "Every bench and seat works: walk up and press E to sit.",
            "The escalators by the fountain take you down to the lower market.",
            "Want to watch something together? Request a video at any cinema screen.",
            "Press F4 for your menu: shop, items, servers and settings.",
            "Day and night in Seabright follow real UK time.",
            "The game portals in the concourse take you to TTT and the other servers.",
            "Need help? Start a chat message with @ to reach staff.",
          ],
          rules: [
            "Be decent. Banter is fine; stop when asked.",
            "No hate, slurs or sexual content. Ever.",
            "Play fair: no cheats, macros, alts or exploits.",
            "Coins, chips and items have no cash value.",
            "Share the space: don't block seats, machines or escalators.",
            "Cinema: pick videos the whole room can watch.",
          ] },
    ],

    // Snowfall. Always on the winter look; true = also on the roles look, false = never.
    // snow: true,

    // Optional background music (an .mp3 or .ogg next to this page). Uses the player's
    // GMod loading-music volume. Leave empty for none.
    music: "",
};
