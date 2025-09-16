<script setup lang="ts">
import {reactive, ref} from 'vue'
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from "@/utils/firebase";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/usuario";

const userStore = useUserStore();

const user = reactive({
  email: '',
  password: '',
})

const error = ref(null)
const router = useRouter()

const login = async() => {
  error.value = null
  try {
    await signInWithEmailAndPassword(auth, user.email, user.password);
    await router.push('/admin');
    userStore.setUser(auth.currentUser);
  } catch (error) {
    error.value = "Email ou senha inválidos!"
  }
}

</script>

<template>
  <v-container class="d-flex justify-center align-center box" style="height: 100vh;">
    <v-card width="400" class="pa-6">
      <v-card-title class="text-h5">Login</v-card-title>

      <v-form @submit.prevent="login">
        <v-text-field
            v-model="user.email"
            label="Email"
            type="email"
            required/>
        <v-text-field
            v-model="user.password"
            label="Senha"
            type="password"
            required/>

        <v-btn
            class="mt-4 btn"
            type="submit"
            block>
          Entrar
        </v-btn>
      </v-form>
      <br/>
      <a>Ainda não tem uma conta? <router-link to="/cadastro">Registre-se!</router-link></a>

      <v-alert
          v-if="error"
          type="error"
          class="mt-4">
        {{ error }}
      </v-alert>
    </v-card>
  </v-container>
  <router-view></router-view>
</template>

<style scoped>
.box{
  background-color: #364b93;
  width: 100%;
}

.btn {
  background-color: #3d54a4;
  color: white;
}
</style>