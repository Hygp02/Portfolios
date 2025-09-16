<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/usuario";
import { signOut } from "firebase/auth";
import { auth } from "@/utils/firebase";

const router = useRouter();
const userStore = useUserStore();
const drawer = ref(false);

async function logout() {
  try {
    await signOut(auth);
    userStore.logout();
    window.location.reload();
  } catch (err) {
    console.error(err);
  }
}

function comunidade() {
  router.push("/projetos");
}

function paginaAdmin() {
  router.push("/admin");
}
</script>

<template>
  <v-app-bar color="#3d54a4" dark elevate-on-scroll app>
    <v-app-bar-nav-icon @click="drawer = !drawer" class="d-md-none"></v-app-bar-nav-icon>

    <v-toolbar-title class="cursor-pointer" @click="$router.push('/projetos')">
      🌐 MeuPortfólio
    </v-toolbar-title>

    <v-spacer></v-spacer>

    <v-toolbar-items class="d-none d-md-flex">
      <v-btn text @click="comunidade">Projetos da Comunidade</v-btn>
      <v-btn text @click="paginaAdmin">Admin</v-btn>

      <v-menu offset-y>
        <template #activator="{ props }">
          <v-btn v-bind="props" text>
            Olá, {{ userStore.user.displayName || userStore.user.email }}
            <v-icon right>mdi-menu-down</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item @click="logout">
            <v-list-item-title>Sair</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-toolbar-items>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary right>
    <v-list>
      <v-list-item @click="comunidade">
        <v-list-item-title>Projetos da Comunidade</v-list-item-title>
      </v-list-item>
      <v-list-item @click="paginaAdmin">
        <v-list-item-title>Admin</v-list-item-title>
      </v-list-item>
      <v-list-item @click="logout">
        <v-list-item-title>Sair</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
</style>
