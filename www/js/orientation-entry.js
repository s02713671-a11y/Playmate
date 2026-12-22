import { ScreenOrientation } from "@capacitor/screen-orientation";

window.playmateOrientation = {

    landscape: async function () {
        try {
            await ScreenOrientation.lock({
                orientation: "landscape"
            });
            console.log("PLAYMATE: Landscape locked");
        } catch (error) {
            console.warn("Landscape lock failed:", error);
        }
    },

    portrait: async function () {
        try {
            await ScreenOrientation.lock({
                orientation: "portrait"
            });
            console.log("PLAYMATE: Portrait locked");
        } catch (error) {
            console.warn("Portrait lock failed:", error);
        }
    },

    unlock: async function () {
        try {
            await ScreenOrientation.unlock();
        } catch (error) {
            console.warn("Orientation unlock failed:", error);
        }
    }

};
