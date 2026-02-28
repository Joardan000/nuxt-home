<template>
  <section>
    <div class="container">
      <div class="px-6 my-12">
        <p class="font-[800] text-[32px] leading-[40px] -tracking-[0.64px] mb-[48px]">Bizning afzalliklarimiz</p>
        <div class="flex items-start flex-wrap gap-x-[44.75px] gap-y-[40px] justify-between mb-4">
          <div class="flex gap-x-[40px] max-w-[536.63px] w-full" v-for="item in visibleAdvantages" :key="item.id">
            <img class="w-[48px] h-[48px]" :src="item.icon" :alt="item.id + '-advantage'">
            <div class="h-[138px]">
              <p class="mb-[14px] font-[600] text-[20px] leading-[30px] -tracking-[0.4px] text-[#0F1826]">
                {{ item.title }}</p>
              <p class="text-[14px] leading-[20px] -tracking-[0.28px] text-[#607987]">{{ item.description }}</p>
            </div>
          </div>
        </div>
        <button @click="toggleOpen" class="flex gap-x-3">
          <p class="font-[600] text-[16px] leading-[20px] -tracking-[0.32px] text-[#0EB182]">{{ itemsLength }}</p>
          <div class="w-6 h-6 rounded-full bg-[#BA8D5B1A] flex justify-center items-center">
            <img :class="rotate" src="~/assets/images/scroll.svg" alt="scroll-icon">
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
<script setup>
import { advantages } from "~/data/allData.js"
import { ref, computed } from "vue"

const isOpen = ref(false)

const itemsLength = ref("Ko'proq")

const rotate = ref('rotate-0')

const visibleAdvantages = computed(() => {
   return isOpen.value ? advantages : advantages.slice(0, 4)
})

const toggleOpen = () => {
  isOpen.value = !isOpen.value
  itemsLength.value = isOpen.value ? "Kamroq" : "Ko'proq"
  rotate.value = isOpen.value ? "rotate-180" : "rotate-0"
}
</script>