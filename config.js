// HubNet loading screen settings. Edit this file, not index.html.
// Nothing secret goes here: this page is public.
var HUBNET_LOADING = {
    network: "HubNet",
    tagline: "Custom servers. One network.",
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
        "Staff decisions are final in game. Appeal on our Discord.",
    ],

    // Snowfall. Leave this out and it snows by itself in December; true = always, false = never.
    // snow: true,

    // Optional background music (an .mp3 or .ogg next to this page). Uses the player's
    // GMod loading-music volume. Leave empty for none.
    music: "",
};
