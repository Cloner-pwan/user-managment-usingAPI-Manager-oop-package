import add_user from "./functions/add_user.js";
import dark_mode from "./functions/dark_mode.js";
import homebtn from "./functions/homebtn.js";
import show_all_users from "./functions/show_all_users.js";
import side_panel from "./functions/side_panel.js";
import user_getter from "./functions/user_getter.js";

if (window.location.pathname.includes("index.html")) {
    side_panel();
    user_getter();
    show_all_users();
    dark_mode();
}

if (window.location.pathname.includes("add_user.html")) {
    add_user();
    homebtn();
}