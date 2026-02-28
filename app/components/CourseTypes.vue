<template>
  <section class="bg-[#F9F8F7] w-full py-[48px]">
    <div class="container">
      <div class="px-[32px]">
        <p class="font-[800] text-[32px] leading-[56px] -tracking-[0.64px] text-[#0F1826] mb-[24px]">Yo‘nalishlar bo‘yicha kurslar</p>
        <p class="font-semibold text-base leading-6 text-[#607987]">Zamonaviy sohalardan birini o‘rganing va talabgir kasb egasi bo‘ling!</p>
        <div class="flex pb-[18px] gap-[33px] pt-6">
          <div v-for="type in courseTypes" :key="type.id">
            <div class="max-w-[254.5px] w-full rounded-[4px] border border-[#607987] px-[17px] py-[16px]">
              <p class="font-bold text-xl leading-[27px] -tracking-[0.4px] text-[#0F1826] pb-[13px]">{{type.title}}</p>
              <p class="font-medium text-base leading-6 -tracking-[0.32px] text-[#607987]">{{type.description}}</p>
            </div>
          </div>
        </div>
        <p class="font-bold text-base leading-[19px] text-[#0EB182] cursor-not-allowed pb-[3px]">Barcha kurslarni ko'rish</p>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import {courseTypes} from "~/data/allData";
</script>