<script setup lang="ts">
import { ref } from 'vue'
import Disconnector from '../schema_elements/Disconnector.vue'
import Breaker from '../schema_elements/Breaker.vue'
import Transformer from '../schema_elements/Transformer.vue'

// Состояния всех элементов
const disconnectorStates = ref<Record<string, boolean>>({
  QS1: false,
  QS5: false,
  QS6: false,
  QS2: false,
  QS7: false,
  QS8: false,
  QS3: false,
  QS4: false,
})
const breakerStates = ref<Record<string, boolean>>({
  Q1: false,
  Q2: false,
})
</script>

<template>
    <!-- Линия 1 -->
    <Disconnector
      id="QS1"
      v-model:modelValue="disconnectorStates.QS1"
      :x="55"
      :y="0"
      orientation="vertical"
    />
    <Disconnector
      id="QS5"
      v-model:modelValue="disconnectorStates.QS5"
      :x="55"
      :y="100"
      orientation="vertical"
    />

    <Breaker
      id="Q1"
      v-model:modelValue="breakerStates.Q1"
      :x="55"
      :y="202"
    />
    <Disconnector
      id="QS6"
      v-model:modelValue="disconnectorStates.QS6"
      :x="55"
      :y="245"
      orientation="vertical"
    />
    <Transformer id="T1" :x="75" :y="373" />
    <!-- Линия 2 -->
    <Disconnector
      id="QS2"
      v-model:modelValue="disconnectorStates.QS2"
      :x="305"
      :y="0"
      orientation="vertical"
    />
    <Disconnector
      id="QS7"
      v-model:modelValue="disconnectorStates.QS7"
      :x="305"
      :y="100"
      orientation="vertical"
    />
    <Breaker
      id="Q2"
      v-model:modelValue="breakerStates.Q2"
      :x="305"
      :y="202"
    />
    <Disconnector
      id="QS8"
      v-model:modelValue="disconnectorStates.QS8"
      :x="305"
      :y="245"
      orientation="vertical"
    />
    <Transformer id="T2" :x="325" :y="373" />
    <!-- Мостик (горизонтальные разъединители) -->
    <Disconnector
      id="QS3"
      v-model:modelValue="disconnectorStates.QS3"
      :x="76"
      :y="80"
      orientation="horizontal-alt"
    />
    <Disconnector
      id="QS4"
      v-model:modelValue="disconnectorStates.QS4"
      :x="215"
      :y="80"
      orientation="horizontal"
    />

</template>
