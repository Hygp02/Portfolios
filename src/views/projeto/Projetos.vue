<template>
  <Header />

  <v-container class="container">
    <h1 class="mb-4">Portfólios da Comunidade</h1>
    <v-row align="stretch">
      <v-col
          v-for="portfolio in portfolios"
          :key="portfolio.id"
          cols="12" sm="6" md="4"
      >
        <v-card class="pa-4">
          <h3>{{ portfolio.titulo }}</h3>
          <p>{{ portfolio.descricao }}</p>
          <p><strong>Dev:</strong> {{ portfolio.ownerName }}</p>
          <a target="_blank"><router-link :to="{path: `portfolio/${portfolio.id}`}">🔗 Ver Projeto</router-link></a>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { db } from "@/utils/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import Header from "@/views/projeto/Header.vue";

const portfolios = ref([]);

const loadProjects = async () => {
  const q = query(collection(db, "portfolios"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  portfolios.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

onMounted(loadProjects);
</script>

<style>
.container h1{
  color: white;
}

.v-col > .v-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.v-col > .v-card a {
  margin-top: auto;
}
</style>
