<template>
  <div class="bg-[#F1F0EE] w-full">
    <div class="container">
      <div class="flex px-[32px] pt-[17px] pb-[20px] items-center justify-between">
        <div class="pr-3">
          <img src="../assets/images/logo.svg" alt="main-logo">
        </div>
        <div class="flex flex-wrap justify-center gap-x-[35px] gap-y-4 items-center">
          <div class="main-font font-[500] text-[16px] leading-[22px]" v-for="nav in navbar" :key="nav.id">
            <p v-if="nav.nav === 'Kurslar'">{{nav.nav}}</p>
            <NuxtLink to="/blog" v-else>{{nav.nav}}</NuxtLink>
          </div>
          <div class="flex justify-center gap-x-[35px] gap-y-2 items-center">
            <button @click="signOut" class="font-[500] text-[16px] leading-[22px] main-font w-[140px] rounded-[100px] bg-white h-[44px] items-center">Chiqish</button>
            <img src="~/assets/images/light-mode.svg" alt="light-mode-icon">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import {navbar} from "~/data/allData.js";
import {useAuth} from "~/stores/authentication.js";
const { $toast } = useNuxtApp()
const auth = useAuth();
async function signOut(){
  await auth.logOut()
  $toast.error("Logout successfully!")
}
</script>