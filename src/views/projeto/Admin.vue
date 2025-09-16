<template>
  <div class="form">
    <Header />
    <v-container class="formulario-container">
      <h1 class="mb-4">Admin - Meus Portfólios</h1>

      <v-progress-linear
          v-if="loading"
          indeterminate
          color="primary"
          class="mb-4"
      ></v-progress-linear>

      <v-btn color="primary" @click="modalPortfolioAberto = true">Adicionar Portfolio</v-btn>

      <v-dialog v-model="modalPortfolioAberto" max-width="500">
        <v-card>
          <v-card-title>Novo Portfolio</v-card-title>
          <v-card-text>
            <v-form @submit.prevent="addPortfolio">
              <v-text-field v-model="portfolio.titulo" label="Título" required />
              <v-textarea v-model="portfolio.descricao" label="Descrição" required />
              <v-text-field v-model="portfolio.github" label="GitHub" />
              <v-text-field v-model="portfolio.contato" label="Contato" />
              <v-text-field v-model="portfolio.email" label="Email" />
              <v-card-actions>
                <v-btn type="submit" color="primary">Salvar</v-btn>
                <v-btn text @click="modalPortfolioAberto=false">Cancelar</v-btn>
              </v-card-actions>
            </v-form>
          </v-card-text>
        </v-card>
      </v-dialog>
    </v-container>

    <v-container class="portfolios-container">
      <v-col
          v-for="port in meusPortfolios"
          :key="port.id"
          cols="12"
          md="12"
          class="col">
        <v-card class="pa-4 portfolio-card">
          <h2>{{ port.titulo }}</h2>
          <p><b>Descrição:</b> {{ port.descricao }}</p>
          <p><strong>Contato:</strong> {{ port.contato }} | <strong>Email:</strong> {{ port.email }}</p>
          <a :href="port.github" target="_blank">🔗 GitHub</a>

          <br/><br/>

          <v-btn color="secondary" @click="openModal(port)">Adicionar Projeto</v-btn>
          <v-card-actions class="mt-2">
            <v-btn color="primary" @click="abrirEdicao(port)">Editar</v-btn>
            <v-btn color="error" @click="excluirPortfolio(port)">Excluir</v-btn>
          </v-card-actions>

          <v-carousel
              v-if="port.projetos.length"
              hide-delimiters
              height="150"
              class="mt-4 projeto-carousel"
              show-arrows="hover"
          >
            <v-carousel-item
                v-for="proj in port.projetos"
                :key="proj.id"
            >
              <v-card class="pa-2 projeto-card">
                <h4>{{ proj.nome }}</h4>
                <p><b>Descrição:</b> {{ proj.descricao }}</p>
                <p><strong>Linguagens:</strong> {{ proj.linguagens }}</p>
                <a :href="proj.link" target="_blank">🔗 Ver Projeto</a>
              </v-card>
            </v-carousel-item>
          </v-carousel>
        </v-card>
      </v-col>
    </v-container>

    <v-dialog v-model="modalAberto" max-width="500">
      <v-card>
        <v-card-title>Adicionar Projeto - {{ portSelecionado?.titulo }}</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="submitProjeto">
            <v-text-field v-model="novoProjeto.nome" label="Nome do Projeto" required />
            <v-textarea v-model="novoProjeto.descricao" label="Descrição do Projeto" required />
            <v-text-field v-model="novoProjeto.link" label="Link do Projeto" />
            <v-text-field v-model="novoProjeto.linguagens" label="Linguagens usadas" />
            <v-card-actions class="mt-2">
              <v-btn color="primary" type="submit">Salvar Projeto</v-btn>
              <v-btn text @click="modalAberto=false">Cancelar</v-btn>
            </v-card-actions>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import {ref, reactive, onMounted, nextTick} from "vue";
import { auth, db } from "@/utils/firebase";
import { addDoc, collection, query, where, getDocs, serverTimestamp, writeBatch, updateDoc, doc, deleteDoc } from "firebase/firestore";

import Swal from "sweetalert2";
import Header from "@/views/projeto/Header.vue";

const portfolio = reactive({
  titulo: "",
  descricao: "",
  contato: "",
  email: "",
  github: "",
});

const novoProjeto = reactive({
  nome: "",
  descricao: "",
  link: "",
  linguagens: "",
});

const meusPortfolios = ref([]);
const loading = ref(false);
const modalAberto = ref(false);
const modalPortfolioAberto = ref(false);
const portSelecionado = ref(null);

function abrirEdicao(port) {
  portfolio.titulo = port.titulo;
  portfolio.descricao = port.descricao;
  portfolio.contato = port.contato;
  portfolio.email = port.email;
  portfolio.github = port.github;
  portfolio.id = port.id;
  modalPortfolioAberto.value = true;
}


function openModal(port) {
  portSelecionado.value = port;
  modalAberto.value = true;
}

async function submitProjeto() {
  if (!portSelecionado.value) return;

  loading.value = true;
  try {
    await addDoc(collection(db, "portfolios", portSelecionado.value.id, "projetos"), {
      nome: novoProjeto.nome,
      descricao: novoProjeto.descricao,
      link: novoProjeto.link,
      linguagens: novoProjeto.linguagens,
      createdAt: serverTimestamp(),
    });

    novoProjeto.nome = "";
    novoProjeto.descricao = "";
    novoProjeto.link = "";
    novoProjeto.linguagens = "";

    await loadPortfolios();
    modalAberto.value = false;
    await nextTick();
    await Swal.fire("Sucesso", "Projeto adicionado!", "success");
  } catch (err) {
    console.error(err);
    modalAberto.value = false;
    await nextTick();
    await Swal.fire("Erro", "Não foi possível adicionar o projeto.", "error");
  } finally {
    loading.value = false;
  }
}

async function addPortfolio() {
  if (!auth.currentUser) return;
  loading.value = true;

  try {
    if (portfolio.id) {
      const portRef = doc(db, "portfolios", portfolio.id);
      await updateDoc(portRef, {
        titulo: portfolio.titulo,
        descricao: portfolio.descricao,
        contato: portfolio.contato,
        email: portfolio.email,
        github: portfolio.github,
      });
      portfolio.id = null;
      Swal.fire("Sucesso", "Portfolio atualizado!", "success");
    } else {
      await addDoc(collection(db, "portfolios"), {
        titulo: portfolio.titulo,
        descricao: portfolio.descricao,
        contato: portfolio.contato,
        email: portfolio.email,
        github: portfolio.github,
        ownerId: auth.currentUser.uid,
        ownerName: auth.currentUser.displayName || "Dev Anônimo",
        createdAt: serverTimestamp(),
      });
      Swal.fire("Sucesso", "Portfolio adicionado!", "success");
    }
    portfolio.titulo = "";
    portfolio.descricao = "";
    portfolio.contato = "";
    portfolio.email = "";
    portfolio.github = "";
    modalPortfolioAberto.value = false;
    await loadPortfolios();
  } catch (err) {
    console.error(err);
    Swal.fire("Erro", "Não foi possível salvar o portfolio.", "error");
  } finally {
    loading.value = false;
  }
}

async function loadPortfolios() {
  if (!auth.currentUser) return;

  loading.value = true;
  try {
    const q = query(collection(db, "portfolios"), where("ownerId", "==", auth.currentUser.uid));
    const snapshot = await getDocs(q);

    const portfolios = [];
    for (const docSnap of snapshot.docs) {
      const portfolioData = { id: docSnap.id, ...docSnap.data(), projetos: [] };

      const projectsSnap = await getDocs(collection(db, "portfolios", docSnap.id, "projetos"));
      portfolioData.projetos = projectsSnap.docs.map((proj) => ({
        id: proj.id,
        ...proj.data(),
      }));

      portfolios.push(portfolioData);
    }

    meusPortfolios.value = portfolios;
  } catch (err) {
    console.error(err);
    modalPortfolioAberto.value = false;
    await nextTick();
    await Swal.fire("Erro", "Não foi possível carregar os portfólios.", "error");
  } finally {
    loading.value = false;
  }
}

async function excluirPortfolio(port) {
  const confirm = await Swal.fire({
    title: "Confirma exclusão?",
    text: "Todos os projetos desse portfolio serão excluídos!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Sim, excluir",
  });

  if (confirm.isConfirmed) {
    loading.value = true;
    try {
      const projetosSnap = await getDocs(collection(db, "portfolios", port.id, "projetos"));
      const batch = writeBatch(db);
      projetosSnap.forEach(p => batch.delete(p.ref));
      batch.delete(doc(db, "portfolios", port.id));
      await batch.commit();

      await loadPortfolios();
      Swal.fire("Excluído!", "Portfolio e projetos removidos.", "success");
      window.location.reload();
    } catch (err) {
      console.error(err);
      Swal.fire("Erro", "Não foi possível excluir o portfolio.", "error");
    } finally {
      loading.value = false;
    }
  }
}

onMounted(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (user) loadPortfolios();
    unsubscribe();
  });
});
</script>

<style scoped>
.formulario-container {
  padding: 20px;
  background-color: #faf7f7;
  border-radius: 8px;
  width: 100%;
  margin-top: 5%;

}

.portfolios-container {
  display: flex;
  width: 100%;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 40px;
}
.portfolio-card {
  background-color: #faf7f7;
}

.projeto-card {
  background-color: #b5d0db;
}

.projeto-card {
  background-color: #b5d0db;
  height: 130px;
  overflow: auto;
}

.v-carousel__controls {
  position: relative !important;
  bottom: 0 !important;
  margin-top: 10px;
  justify-content: center;
  background-color:transparent;
}



</style>
