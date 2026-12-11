// HubNet loading screen settings. Edit this file, not index.html.
// Nothing secret goes here: this page is public.
var HUBNET_LOADING = {
    network: "HubNet",
    tagline: "Custom servers. One network.",

    // Look: "roles" (innocent / traitor / detective), "winter" (the Christmas lodge), or "auto":
    // winter all December, roles the rest of the year.
    theme: "auto",
    // Roles look: the line under each role, and the big question (leave out for the defaults)
    // roles: { innocent: "...", traitor: "...", detective: "..." },
    // question: "Which one are you?",
    discord: "",            // e.g. "discord.gg/yourcode" (shown as text: links can't be clicked while loading)
    website: "",            // e.g. "hubnet.gg"

    // Background pictures, shown in turn. Put the files next to this page (e.g. "bg/1.jpg").
    // Map-specific pictures win: "maps/ttt_lego.jpg" is used on ttt_lego if listed in mapImages.
    backgrounds: [],
    mapImages: {},          // { ttt_lego: "maps/ttt_lego.jpg" }

    // Tips, shown one at a time.
    tips: [
        "Press F4 to open the HubNet menu: shop, loadout, season pass and more.",
        "Tap H to play your quick taunt. Hold H for the taunt wheel.",
        "Type !rtv to ask for a map vote.",
        "Crates, cosmetics and your loadout follow you across every HubNet server.",
        "Spotted a rule breaker? Report them from the scoreboard (Tab).",
        "Start a chat message with @ to message staff privately.",
        "Change your crosshair in F4 > Settings > Crosshair.",
        "Daily rewards and the season pass reset on time, so check back.",
    ],

    // Short rules list shown on the right.
    rules: [
        "Be respectful. No harassment, hate speech or slurs.",
        "No cheating, exploiting or scripts.",
        "No RDM. Have a good reason before you kill.",
        "KOS needs a reason. No ghosting when dead.",
        "Staff decisions are final in game.",
    ],

    // Snowfall. Always on the winter look; true = also on the roles look, false = never.
    // snow: true,

    // Optional background music (an .mp3 or .ogg next to this page). Uses the player's
    // GMod loading-music volume. Leave empty for none.
    music: "",
};
