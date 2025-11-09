<script setup lang="ts">
import { ref } from 'vue';

const centerX = ref(1000);
const centerY = ref(1000);

const disconnectorStates = ref<Record<string, boolean>>({
    QS1: false,
    QS5: false,
    QS6: false,
    QS2: false,
    QS7: false,
    QS8: false,
    QS3: false,
    QS4: false
});

const breakerStates = ref<Record<string, boolean>>({
    Q1: false,
    Q2: false
});
</script>

<template>
    <g stroke-width="3" class="color-schema"
       :transform="`translate(${centerX - 200}, ${centerY - 200})`">
        <!--Линия 1-->
        <g id="QS1" class="disconnector"
           :stroke="disconnectorStates.QS1 ? 'green' : 'red'"
           @click="() => ( disconnectorStates.QS1 = !disconnectorStates.QS1)"
        >
            <rect x="54" y="24" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none" />
            <line x1="74" y1="24" x2="74" y2="56" />
            <line x1="67" y1="56" x2="81" y2="56" />
            <line x1="74" y1="92" x2="74" y2="124" />
            <line x1="74" y1="92" x2="74" y2="55"
                  class="disconnector_active"
                  :class="{ rotated: !disconnectorStates.QS1 }" />
        </g>
        <g id="QS5" class="disconnector"
           :stroke="disconnectorStates.QS5 ? 'green' : 'red'"
           @click="() => (disconnectorStates.QS5 = !disconnectorStates.QS5)"
        >
            <rect x="54" y="124" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none" />
            <line x1="74" y1="124" x2="74" y2="156" />
            <line x1="67" y1="156" x2="81" y2="156" />
            <line x1="74" y1="192" x2="74" y2="224" />
            <line x1="74" y1="192" x2="74" y2="155"
                  class="disconnector_active"
                  :class="{ rotated: !disconnectorStates.QS5 }" />
        </g>
        <g id="Q1" class="breaker"
           :stroke="breakerStates.Q1 ? 'green' : 'red'"
           @click="() => (breakerStates.Q1 = !breakerStates.Q1)"
        >
            <rect x="53" y="223" width="40" height="40" fill="transparent" />
            <line x1="60" y1="244" x2="85" y2="244"
                  class="breaker_on"
                  :class="{ rotated: breakerStates.Q1 }"
            />
        </g>
        <g id="QS6" class="disconnector"
           :stroke="disconnectorStates.QS6 ? 'green' : 'red'"
           @click="() => (disconnectorStates.QS6 = !disconnectorStates.QS6)"
        >
            <rect x="54" y="264" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none" />
            <line x1="74" y1="264" x2="74" y2="296" />
            <line x1="67" y1="296" x2="81" y2="296" />
            <line x1="74" y1="332" x2="74" y2="364" />
            <line x1="74" y1="332" x2="74" y2="295"
                  class="disconnector_active"
                  :class="{ rotated: !disconnectorStates.QS6 }" />
        </g>
        <g id="T1" class="transformer">
            <circle cx="74" cy="394" r="29" />
            <circle cx="74" cy="434" r="29" />
            <line x1="73" y1="494" x2="73" y2="464" />
        </g>

        <!--Линия 2-->
        <g id="QS2" class="disconnector"
           :stroke="disconnectorStates.QS2 ? 'green' : 'red'"
           @click="() => (disconnectorStates.QS2 = !disconnectorStates.QS2)"
        >
            <rect x="343" y="24" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none" />
            <line x1="363" y1="24" x2="363" y2="56" />
            <line x1="356" y1="56" x2="370" y2="56" />
            <line x1="363" y1="92" x2="363" y2="124" />
            <line x1="363" y1="92" x2="363" y2="55"
                  class="disconnector_active"
                  :class="{ rotated: !disconnectorStates.QS2 }" />
        </g>
        <g id="QS7" class="disconnector"
           :stroke="disconnectorStates.QS7 ? 'green' : 'red'"
           @click="() => (disconnectorStates.QS7 = !disconnectorStates.QS7)"
        >
            <rect x="343" y="124" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none" />
            <line x1="363" y1="124" x2="363" y2="156" />
            <line x1="356" y1="156" x2="370" y2="156" />
            <line x1="363" y1="192" x2="363" y2="224" />
            <line x1="363" y1="192" x2="363" y2="156"
                  class="disconnector_active"
                  :class="{ rotated: !disconnectorStates.QS7 }" />
        </g>
        <g id="Q2" class="breaker"
           :stroke="breakerStates.Q2 ? 'green' : 'red'"
           @click="() => (breakerStates.Q2 = !breakerStates.Q2)"
        >
            <rect x="342" y="224" width="40" height="40" fill="transparent" />
            <line x1="350" y1="244" x2="375" y2="244"
                  class="breaker_on"
                  :class="{ rotated: breakerStates.Q2 }"
            />
        </g>
        <g id="QS8" class="disconnector"
           :stroke="disconnectorStates.QS8 ? 'green' : 'red'"
           @click="() => (disconnectorStates.QS8 = !disconnectorStates.QS8)"
        >
            <rect x="343" y="264" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none" />
            <line x1="363" y1="264" x2="363" y2="296" />
            <line x1="356" y1="296" x2="370" y2="296" />
            <line x1="363" y1="332" x2="363" y2="364" />
            <line x1="363" y1="332" x2="363" y2="295"
                  class="disconnector_active"
                  :class="{ rotated: !disconnectorStates.QS8 }" />
        </g>
        <g id="T2" class="transformer">
            <circle cx="363" cy="394" r="29" />
            <circle cx="363" cy="434" r="29" />
            <line x1="362" y1="494" x2="362" y2="464" />
        </g>

        <!--Мостик-->
        <g id="QS3" class="disconnector"
           :stroke="disconnectorStates.QS3 ? 'green' : 'red'"
           @click="() => (disconnectorStates.QS3 = !disconnectorStates.QS3)"
        >
            <rect x="74" y="104" width="130" height="40" rx="25" ry="25" fill="transparent" stroke="none" />
            <line x1="104" y1="124" x2="74" y2="124" />
            <line x1="104" y1="124" x2="136" y2="124" />
            <line x1="136" y1="131" x2="136" y2="117" />
            <line x1="204" y1="124" x2="172" y2="124" />
            <line x1="172" y1="124" x2="136" y2="124"
                  class="disconnector_active"
                  :class="{ rotated: !disconnectorStates.QS3 }" />
        </g>
        <g id="QS4" class="disconnector"
           :stroke="disconnectorStates.QS4 ? 'green' : 'red'"
           @click="() => (disconnectorStates.QS4 = !disconnectorStates.QS4)"
        >
            <rect x="234" y="104" width="130" height="40" rx="25" ry="25" fill="transparent" stroke="none" />
            <line x1="364" y1="124" x2="334" y2="124" />
            <line x1="334" y1="124" x2="302" y2="124" />
            <line x1="303" y1="117" x2="303" y2="131" />
            <line x1="266" y1="124" x2="234" y2="124" />
            <line x1="266" y1="124" x2="302" y2="124"
                  class="disconnector_active"
                  :class="{ rotated: !disconnectorStates.QS4 }" />
            <line x1="234" y1="124" x2="204" y2="124" />
        </g>
    </g>
</template>

<style scoped>
.disconnector,
.breaker {
    cursor: pointer;
}

.disconnector_active {
    transition: transform 0.3s ease-in-out;
    transform-origin: 74px 92px; /* Нужно для каждого элемента — см. ниже */
}

/* Пример для QS1 */
#QS1 .disconnector_active.rotated {
    transform: rotate(-25deg);
}

#QS1 .disconnector_active {
    transform-origin: 74px 92px;
}

/* QS5 */
#QS5 .disconnector_active.rotated {
    transform: rotate(-25deg);
}

#QS5 .disconnector_active {
    transform-origin: 74px 192px;
}

/* QS6 */
#QS6 .disconnector_active.rotated {
    transform: rotate(-25deg);
}

#QS6 .disconnector_active {
    transform-origin: 74px 332px;
}

/* QS2 */
#QS2 .disconnector_active.rotated {
    transform: rotate(-25deg);
}

#QS2 .disconnector_active {
    transform-origin: 363px 92px;
}

/* QS7 */
#QS7 .disconnector_active.rotated {
    transform: rotate(-25deg);
}

#QS7 .disconnector_active {
    transform-origin: 363px 192px;
}

/* QS8 */
#QS8 .disconnector_active.rotated {
    transform: rotate(-25deg);
}

#QS8 .disconnector_active {
    transform-origin: 363px 332px;
}

/* QS3 */
#QS3 .disconnector_active.rotated {
    transform: rotate(25deg);
}

#QS3 .disconnector_active {
    transform-origin: 172px 124px;
}

/* QS4 */
#QS4 .disconnector_active.rotated {
    transform: rotate(-25deg);
}

#QS4 .disconnector_active {
    transform-origin: 265px 124px; /* ближе к центру поворота */
}

.breaker_on {
    transition: transform 0.3s ease-in-out;
    stroke-width: 3;
}

/* Q1: середина линии — (73.5, 244) */
#Q1 .breaker_on {
    transform-origin: 73.5px 244px;
}

#Q1 .breaker_on.rotated {
    transform: rotate(90deg);
}

/* Q2: середина линии — (362.5, 244) */
#Q2 .breaker_on {
    transform-origin: 362.5px 244px;
}

#Q2 .breaker_on.rotated {
    transform: rotate(90deg);
}
</style>
