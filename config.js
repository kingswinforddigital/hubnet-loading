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

    // Short rules list shown on the right.
    rules: [
        "Respect others. Trash talk is fine; stop if asked.",
        "No slurs, spam, politics or advertising.",
        "No RDM. Every kill and KOS needs a valid reason.",
        "No ghosting. The dead don't tell the living anything.",
        "No hacking or exploiting. Report exploits instead.",
        "Staff have the final word. Appeal, don't argue.",
    ],

    // Snowfall. Always on the winter look; true = also on the roles look, false = never.
    // snow: true,

    // Optional background music (an .mp3 or .ogg next to this page). Uses the player's
    // GMod loading-music volume. Leave empty for none.
    music: "",
};
