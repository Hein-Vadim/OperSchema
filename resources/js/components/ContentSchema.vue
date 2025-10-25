<script setup lang="ts">
import { ref } from 'vue';

const centerX = ref(1000);
const centerY = ref(1000);

</script>

<template>
<!--    <svg width="450" height="500" viewBox="0 0 450 500" fill="none" xmlns="http://www.w3.org/2000/svg" >-->
        <g stroke="black" stroke-width="3" :transform="`translate(${centerX - 200}, ${centerY - 200})`">
            <!--Линия 1-->
            <g id="QS1" class="disconnector">
                <rect x="54" y="24" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none"/>
                <line x1="74" y1="24" x2="74" y2="56" />
                <line x1="67" y1="56" x2="81" y2="56" />
                <line x1="74" y1="92" x2="74" y2="124" />
                <line x1="74" y1="92" x2="74" y2="55"
                      class="disconnector_active"
                      transform="rotate(-25 74 92)"/>
            </g>
            <g id="QS5" class="disconnector">
                <rect x="54" y="124" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none"/>
                <line x1="74" y1="124" x2="74" y2="156" />
                <line x1="67" y1="156" x2="81" y2="156" />
                <line x1="74" y1="192" x2="74" y2="224" />
                <line x1="74" y1="192" x2="74" y2="155"
                      class="disconnector_active"
                      transform="rotate(-25 74 192)"/>
            </g>
            <g id="Q1" class="circuit_breaker">
                <rect x="53" y="223" width="40" height="40" fill="transparent"/>
                <line x1="61" y1="244" x2="86" y2="244"
                      class="circuit_breaker_off"/>
                <line x1="74" y1="230" x2="74" y2="257"
                      class="circuit_breaker_on hidden"/>
            </g>
            <g id="QS6" class="disconnector" >
                <rect x="54" y="264" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none"/>
                <line x1="74" y1="264" x2="74" y2="296" />
                <line x1="67" y1="296" x2="81" y2="296" />
                <line x1="74" y1="332" x2="74" y2="364" />
                <line x1="74" y1="332" x2="74" y2="295"
                      class="disconnector_active"
                      transform="rotate(-25 74 332)"/>
            </g>
            <g id="T1" class="transformer">
                <circle cx="74" cy="394" r="29" />
                <circle cx="74" cy="434" r="29" />
                <line x1="73" y1="494" x2="73" y2="464" />
            </g>

            <!--Линия 2-->
            <g id="QS2" class="disconnector">
                <rect x="343" y="24" width="40" height="140" rx="25" ry="25" fill="transparent" stroke="none"/>
                <line x1="363" y1="24" x2="363" y2="56" />
                <line x1="356" y1="56" x2="370" y2="56" />
                <line x1="363" y1="92" x2="363" y2="124" />
                <line x1="363" y1="92" x2="363" y2="55"
                      class="disconnector_active"
                      transform="rotate(-25 363 92)"/>
            </g>
            <g id="QS7" class="disconnector">
                <rect x="343" y="124" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none"/>
                <line x1="363" y1="124" x2="363" y2="156" />
                <line x1="356" y1="156" x2="370" y2="156" />
                <line x1="363" y1="192" x2="363" y2="224" />
                <line x1="363" y1="192" x2="363" y2="155"
                      class="disconnector_active"
                      transform="rotate(-25 363 192)"/>
            </g>
            <g id="Q2" class="circuit_breaker">
                <rect x="342" y="224" width="40" height="40" fill="transparent"/>
                <line x1="350" y1="244" x2="375" y2="244"
                      class="circuit_breaker_off"/>
                <line x1="363" y1="230" x2="363" y2="257"
                      class="circuit_breaker_on hidden"/>
            </g>
            <g id="QS8" class="disconnector">
                <rect x="343" y="264" width="40" height="100" rx="25" ry="25" fill="transparent" stroke="none"/>
                <line x1="363" y1="264" x2="363" y2="296" />
                <line x1="356" y1="296" x2="370" y2="296" />
                <line x1="363" y1="332" x2="363" y2="364" />
                <line x1="363" y1="332" x2="363" y2="295"
                      class="disconnector_active"
                      transform="rotate(-25 363 332)"/>
            </g>
            <g id="T2" class="transformer">
                <circle cx="363" cy="394" r="29" />
                <circle cx="363" cy="434" r="29" />
                <line x1="362" y1="494" x2="362" y2="464" />
            </g>

            <!--Мостик-->
            <g id="QS3" class="disconnector" >
                <rect x="74" y="104" width="130" height="40" rx="25" ry="25" fill="transparent" stroke="none"/>
                <line x1="104" y1="124" x2="74" y2="124" />
                <line x1="104" y1="124" x2="136" y2="124"  />
                <line x1="136" y1="131" x2="136" y2="117" />
                <line x1="204" y1="124" x2="172" y2="124" />
                <line x1="172" y1="124" x2="136" y2="124"
                      class="disconnector_active"
                      transform="rotate(25 172 124)"/>
            </g>
            <g id="QS4" class="disconnector" >
                <rect x="234" y="104" width="130" height="40" rx="25" ry="25" fill="transparent" stroke="none"/>
                <line x1="364" y1="124" x2="334" y2="124" />
                <line x1="334" y1="124" x2="302" y2="124" />
                <line x1="303" y1="117" x2="303" y2="131" />
                <line x1="266" y1="124" x2="234" y2="124" />
                <line x1="266" y1="124" x2="302" y2="124"
                      class="disconnector_active"
                      transform="rotate(-25 265 124)"/>
                <line x1="234" y1="124" x2="204" y2="124" />
            </g>
        </g>
<!--    </svg>-->
</template>

<style scoped>

</style>
