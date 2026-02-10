<script setup lang="ts">
import { dashboard, laboratory } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/vue3';
import AppLayout from '@/layouts/AppLayout.vue';
// import AppearanceTabs from '@/components/AppearanceTabs.vue';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url
    },
    {
        title: 'Laboratory',
        href: laboratory().url
    }
];

</script>

<template>
    <Head title="Laboratory" />

    <AppLayout :breadcrumbs="breadcrumbs">
<!--        <AppearanceTabs class="m-2 w-70" />-->


    </AppLayout>
</template>
