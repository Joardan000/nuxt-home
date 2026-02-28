<template>
  <section>
    <div class="container">
      <div class="pt-10 pb-[90px]">
        <p class="font-extrabold text-[32px] leading-10 text-[#0F1826] pb-6">Bitiruvchilarimizdan izohlar</p>
        <p class="font-semibold text-base leading-6 text-[#607987] pb-12">
          Oʻquv kurslarimiz, ustozlar, qoʻlga kiritilgan bilim va koʻnikmalar, olingan natijalar haqida
          bitiruvchilarimizdan eshiting hamda ulardan kerakli tavsiyalar oling.
        </p>
        <div class="flex gap-12 justify-center">
          <div v-for="t in testimonials" :key="t.id"
               class="w-[232px] h-[420px] rounded-[24px] overflow-hidden relative">
            <div :style="{ backgroundImage: `url(${t.url})` }" class="bg-cover bg-center absolute inset-0 transition-transform duration-300 hover:scale-110"></div>
            <img class="p-4" src="~/assets/images/video.svg" alt="watch-video">
            <div class="absolute w-[224px] left-[4px] top-[4px] h-[412px] inset-0 bg-card-gradient rounded-[22px] flex flex-col linear justify-end p-[18px] pointer-events-none">
              <p class="text-white font-semibold text-xs mb-[7px] leading-[22px] -tracking-[0.24px] ">{{ t.date }}</p>
              <p class="font-semibold text-sm leading-[22px] -tracking-[0.24px] mb-[6px] text-[#7CD1AC]">
                {{ t.category }}
              </p>
              <p class="text-white font-bold text-base leading-5">{{ t.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {testimonials} from "~/data/allData.js";
</script>