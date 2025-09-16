import { defineStore } from "pinia";
import { auth } from "@/utils/firebase";

export const useUserStore = defineStore("user", {
    state: () => ({
        user: null,
        loaded: false,
    }),
    actions: {
        setUser(u) {
            this.user = u;
            this.loaded = true;
        },
        logout() {
            auth.signOut().then(r => {
                this.user = null;
                this.loaded = true;
            });
        }
    },
    persist: true,
});
