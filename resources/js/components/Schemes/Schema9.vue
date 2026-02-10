<script setup lang="ts">
import { ref } from 'vue';
import DrawoutBreaker from '@/components/schema_elements/DrawoutBreaker.vue';
import Schina from '../schema_elements/Schina.vue';
import LoadArrow from '../schema_elements/LoadArrow.vue';

const breakerStates = ref<Record<string, boolean>>({
    Q3: false,
    Q4: false,
    Q5: false,
    Q6: false,
    Q7: false,
    Q8: false,
    Q9: false,
    Q10: false,
    Q11: false,
})

const schinaStates = ref<Record<string, boolean>>({
    C1: false,
    C2: false,
})

const loadStates = ref<Record<string, boolean>>({
    H1: false,
    H2: false,
    H3: false,
    H4: false,
    H5: false,
    H6: false,
})

</script>

<template>
    <DrawoutBreaker
        id="Q3"
        v-model:is-active="breakerStates.Q3"
        :x="75"
        :y="450"
        orientation="vertical"
    />

    <Schina
        id="C1"
        v-model:is-active="schinaStates.C1"
        :x="75"
        :y="572"
        :alter=false
    />
    <DrawoutBreaker
        id="Q5"
        v-model:is-active="breakerStates.Q5"
        :x="-75"
        :y="600"
        orientation="vertical"
    />
    <LoadArrow
        id="H1"
        v-model:is-active="loadStates.H1"
        :x="-75"
        :y="700"
    />
    <DrawoutBreaker
        id="Q6"
        v-model:is-active="breakerStates.Q6"
        :x="25"
        :y="600"
        orientation="vertical"
    />
    <LoadArrow
        id="H2"
        v-model:is-active="loadStates.H2"
        :x="25"
        :y="700"
    />
    <DrawoutBreaker
        id="Q7"
        v-model:is-active="breakerStates.Q7"
        :x="125"
        :y="600"
        orientation="vertical"
    />
    <LoadArrow
        id="H3"
        v-model:is-active="loadStates.H3"
        :x="125"
        :y="700"
    />

    <DrawoutBreaker
        id="Q8"
        v-model:is-active="breakerStates.Q8"
        :x="150"
        :y="575"
        orientation="horizontal"
    />

    <DrawoutBreaker
        id="Q4"
        v-model:is-active="breakerStates.Q4"
        :x="325"
        :y="450"
        orientation="vertical"
    />
    <Schina
        id="C2"
        v-model:is-active="schinaStates.C2"
        :x="425"
        :y="572"
        :alter=true
    />
    <DrawoutBreaker
        id="Q9"
        v-model:is-active="breakerStates.Q9"
        :x="275"
        :y="600"
        orientation="vertical"
    />
    <LoadArrow
        id="H4"
        v-model:is-active="loadStates.H4"
        :x="275"
        :y="700"
    />

    <DrawoutBreaker
        id="Q10"
        v-model:is-active="breakerStates.Q10"
        :x="375"
        :y="600"
        orientation="vertical"
    />
    <LoadArrow
        id="H5"
        v-model:is-active="loadStates.H5"
        :x="375"
        :y="700"
    />

    <DrawoutBreaker
        id="Q11"
        v-model:is-active="breakerStates.Q11"
        :x="475"
        :y="600"
        orientation="vertical"
    />
    <LoadArrow
        id="H6"
        v-model:is-active="loadStates.H6"
        :x="475"
        :y="700"
    />
</template>
