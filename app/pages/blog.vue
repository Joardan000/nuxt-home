<template>
  <main>
    <div class="max-w-[1150px] w-full mx-auto">
      <section class="max-w-[1118px] px-1 mx-auto py-[32px] flex items-center text-base leading-[22px] font-bold">
        <nuxt-link to="/" class="text-[#C4C4C4]">Bosh sahifa</nuxt-link>
        <img class="ml-[9px] mr-3" src="~/assets/images/arrow.svg" alt="arrow-icon"/>
        <nuxt-link to="/blog" class="text-[#BA8D5B]">Bloglar</nuxt-link>
      </section>
      <section class="max-w-[1150px] px-2 w-full mx-auto mb-[48px]">
        <div class="max-w-[1118px] px-1 mx-auto mb-[56px]">
          <div class="flex flex-wrap gap-4 items-center">
            <div @click="selectCategory(category)"
                 :class="currentTab === category ? 'bg-[#BA8D5B] text-white' : 'bg-[#F7F7F5] text-[#000000B2]'"
                 class="px-[26px] py-4 rounded-[32px] font-semibold text-[14px] leading-[18px] cursor-pointer" v-for="category in uniqueCategories" :key="category">
              {{category}}
            </div>
          </div>
        </div>
        <div class="p-2 mb-14 flex gap-y-12 gap-x-[44.8px] justify-center items-start flex-wrap ">
          <div class="max-w-[342.8px] w-full" v-for="box in allMock" :key="box.id">
            <img class="pb-5" :src="box.image" :alt="box.id + '-image'">
            <div class="flex justify-between items-center font-medium text-[14px] leading-[17px] -tracking-[0.28px] text-[#00000059] pb-[14px]">
              <p>{{box.date}}</p>
              <div class="flex items-center gap-[6px]">
                <img src="~/assets/images/eye.svg" alt="eye-icons">
                <p>{{box.views}}</p>
              </div>
            </div>
            <p class="font-bold text-lg leading-[27px] pb-[14px]">{{box.title}}</p>
            <p class="font-medium text-[14px] leading-[22px] text-[#00000080]">{{box.description}}</p>
          </div>
        </div>
        <button @click="toggleMock" class="max-w-[200px] w-full py-3 text-white text-base leading-[22px] bg-[#BA8D5B] rounded-[100px] flex mx-auto justify-center">
          {{ seeAll }}</button>
      </section>
    </div>
  </main>
</template>

<script setup>
import {blogMockData} from "~/data/allData.js";
import {ref,computed} from "vue";
const isAll = ref(false)
const currentTab = ref("Barchasi")
definePageMeta({
  requiresAuth: true,
})
const allMock = computed(() => {
  const filtered = currentTab.value === "Barchasi" ? blogMockData : blogMockData.filter(item => item.category === currentTab.value)
  return isAll.value ? filtered : filtered.slice(0, 6)
})
const seeAll = computed(() => {
  return isAll.value ? "Yopish" : "Barchasini ko'rish"
})
function toggleMock(){
   isAll.value = !isAll.value;
}
const uniqueCategories = computed(() => {
  return ["Barchasi",...new Set(blogMockData.map(item => item.category))];
});

function selectCategory(category) {
  currentTab.value = category;
}
</script>