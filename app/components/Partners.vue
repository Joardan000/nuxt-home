<template>
  <section>
    <div class="container">
      <div class="px-8 py-12">
        <p class="font-extrabold text-[32px] text-[#0F1826] leading-10 pb-6">Bitiruvchilarimizning ish joylari:</p>
        <p class="font-semibold text-base leading-6 text-[#607987] pb-12">Eng yaxshi bitiruvchilarimiz nufuzli tashkilot va kompaniyalarda faoliyat yuritadi. Zamonaviy kasb egalariga doim va har yerda talab yuqori bo‘ladi.</p>
        <div class="flex w-full flex-wrap justify-center gap-x-[28px] gap-y-[31px]">
          <div v-for="partner in partners" :key="partner.id">
            <img :src="partner.url" :alt="partner.name">
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import {partners} from "~/data/allData";
</script>
