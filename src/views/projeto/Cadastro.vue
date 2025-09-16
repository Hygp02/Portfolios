<script setup lang="ts">
import {reactive, ref} from "vue";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/utils/firebase";
import { useRouter } from "vue-router";

const user = reactive({
  nome: "",
  email: '',
  password: '',
})


const error = ref(null);
const success = ref(null);
const router = useRouter();

const register = async () => {
  error.value = null;
  success.value = null;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, user.email, user.password);

    await updateProfile(userCredential.user, {
      displayName: user.nome
    });

    success.value = "Conta criada com sucesso!";
    setTimeout(() => router.push("/"), 1500);
  } catch (err) {
    error.value = "Erro ao criar conta. Verifique os dados.";
  }
};
</script>

<template>
  <v-container class="d-flex justify-center align-center box" style="height: 100vh;">
    <v-card width="400" class="pa-6">
      <v-card-title class="text-h5">Cadastro</v-card-title>

      <v-form @submit.prevent="register">
        <v-text-field
            v-model="user.nome"
            label="Nome"
            required
        />
        <v-text-field
            v-model="user.email"
            label="Email"
            type="email"
            required
        />
        <v-text-field
            v-model="user.password"
            label="Senha"
            type="password"
            required
        />

        <v-btn
            class="mt-4 btn"
            type="submit"
            block
        >
          Criar Conta
        </v-btn>

      </v-form>
      <br/>
      <a>Já possui uma conta? <router-link to="/">Login!</router-link></a>
      <v-alert
          v-if="error"
          type="error"
          class="mt-4"
      >
        {{ error }}
      </v-alert>

      <v-alert
          v-if="success"
          type="success"
          class="mt-4"
      >
        {{ success }}
      </v-alert>
    </v-card>
  </v-container>
</template>


<style scoped>
.box{
  background-color: #364b93;
  width: 100%;
}

.btn {
  background-color: #364b93;
  color: white;
}
</style>