<template>
  <v-container class="portfolio-page">
    <v-card class="portfolio-header pa-6 mb-6" elevation="10">
      <h1 class="portfolio-title">{{ portfolio.titulo }}</h1>
      <p class="portfolio-description">{{ portfolio.descricao }}</p>
      <p class="portfolio-contact">
        <strong>Contato:</strong> {{ portfolio.contato }} |
        <strong>Email:</strong> {{ portfolio.email }}
      </p>
      <v-btn color="secondary" class="mt-4" @click="copyLink" rounded>
        📋 Copiar Link
      </v-btn>
      <v-btn
          v-if="portfolio.github"
          :href="portfolio.github"
          target="_blank"
          color="primary"
          class="mt-4 ml-2"
          rounded
      >
        🔗 GitHub
      </v-btn>
    </v-card>

    <div v-if="portfolio.projetos.length" class="projects-section">
      <h2 class="projects-title mb-4">Projetos</h2>

      <v-carousel
          hide-delimiters
          height="250"
          show-arrows="hover"
          class="projects-carousel"
      >
        <v-carousel-item
            v-for="proj in portfolio.projetos"
            :key="proj.id"
            class="d-flex justify-center"
        >
          <v-card class="project-card pa-4" elevation="8">
            <h4 class="project-name">{{ proj.nome }}</h4>
            <p class="project-description">{{ proj.descricao }}</p>
            <p class="project-languages">
              <strong>Linguagens:</strong> {{ proj.linguagens }}
            </p>
            <v-btn
                v-if="proj.link"
                :href="proj.link"
                target="_blank"
                color="primary"
                class="mt-auto"
                rounded
            >
              🔗 Ver Projeto
            </v-btn>
          </v-card>
        </v-carousel-item>
      </v-carousel>
    </div>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { db } from "@/utils/firebase";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { useRoute } from "vue-router";

const route = useRoute();
const portfolio = ref({ projetos: [] });

onMounted(async () => {
  const docRef = doc(db, "portfolios", route.params.id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    const projetosSnap = await getDocs(
        collection(db, "portfolios", route.params.id, "projetos")
    );
    portfolio.value = {
      ...data,
      projetos: projetosSnap.docs.map((p) => ({ id: p.id, ...p.data() })),
    };
  }
});

function copyLink() {
  navigator.clipboard.writeText(window.location.href);
  alert("Link copiado!");
}
</script>

<style scoped>
.portfolio-page {
  padding-top: 40px;
  padding-bottom: 40px;
}

.portfolio-header {
  background: linear-gradient(135deg, #6e8efb, #a777e3);
  color: white;
  border-radius: 16px;
  text-align: center;
}

.portfolio-title {
  font-size: 2.4rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.portfolio-description {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  opacity: 0.9;
}

.portfolio-contact {
  font-size: 0.95rem;
  opacity: 0.8;
}

.projects-section {
  margin-top: 20px;
}

.projects-title {
  font-size: 1.8rem;
  font-weight: 600;
  color: #fff;
  text-align: center;
}

.project-card {
  width: 250px;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  border-radius: 16px;
  background-color: #f5f5f5;
}

.project-name {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.project-description {
  flex-grow: 1;
  font-size: 0.95rem;
  opacity: 0.85;
  margin-bottom: 0.5rem;
}

.project-languages {
  font-size: 0.85rem;
  color: #555;
  margin-bottom: 0.5rem;
}

@media (max-width: 960px) {
  .project-card {
    width: 200px;
  }
}

@media (max-width: 600px) {
  .project-card {
    width: 100%;
  }
}
</style>
