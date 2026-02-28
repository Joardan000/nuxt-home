<script setup>
import {ref} from "vue";
import {useAuth} from "~/stores/authentication.js";
const { $toast } = useNuxtApp()

definePageMeta({
  requiresAuth: false,
  layout: false,
})

const auth = useAuth();
const phone = ref('')
const pass = ref('')

async function signIn() {
  await auth.login({
    phoneNumber: phone.value,
    password: pass.value,
  })
  $toast.success("Login successfully!")
}
</script>

<template>
  <div class="min-h-screen bg-[#F7F7F5] flex items-center justify-center px-4">
    <div class="w-full max-w-[460px]">
      <div class="flex justify-center mb-10">
        <img src="~/assets/images/logo.svg" alt="logo" class="h-12"/>
      </div>
      <form @submit.prevent="signIn" class="bg-white rounded-[24px] shadow-sm px-8 py-10">
        <h1 class="text-[26px] font-bold leading-tight text-[#1A1A1A] mb-1">Kirish</h1>
        <p class="text-[14px] text-[#00000059] mb-8">Shaxsiy kabinetga kirish uchun ma'lumotlarni kiriting</p>
        <div class="mb-5">
          <label for="phone" class="block text-[13px] font-semibold text-[#1A1A1A] mb-2">Telefon raqam</label>
          <input id="phone" v-model="phone" type="text" placeholder="+998 90 000 00 00" class="w-full px-4 py-3 rounded-[12px] border border-[#E5E5E5] bg-[#F7F7F5] text-[14px] text-[#1A1A1A] outline-none focus:border-[#BA8D5B] transition-colors"/>
        </div>

        <div class="mb-8">
          <label for="pass" class="block text-[13px] font-semibold text-[#1A1A1A] mb-2">Parol</label>
          <input id="pass" v-model="pass" type="password" placeholder="••••••••"
                 class="w-full px-4 py-3 rounded-[12px] border border-[#E5E5E5] bg-[#F7F7F5] text-[14px] text-[#1A1A1A] outline-none focus:border-[#BA8D5B] transition-colors"/>
        </div>
        <button class="w-full py-4 bg-[#BA8D5B] text-white font-semibold text-[15px] rounded-[100px]">
          Kirish
        </button>
      </form>
    </div>
  </div>
</template>