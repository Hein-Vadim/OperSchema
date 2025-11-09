<script setup lang="ts">
import { dashboard, laboratory } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/vue3';
import AppLayout from '@/layouts/AppLayout.vue';
import AppCanvas from '@/components/AppCanvas.vue';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Laboratory',
        href: laboratory().url,

    },
];
</script>

<template>
    <Head title="Laboratory" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <AppCanvas />
    </AppLayout>
</template>
