<script setup lang="ts">
import { dashboard, laboratory } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/vue3';
import AppLayout from '@/layouts/AppLayout.vue';
import AppearanceTabs from '@/components/AppearanceTabs.vue';
import Heading from '@/components/Heading.vue';
// import Heading from '@/components/Heading.vue';
// import HeadingSmall from '@/components/HeadingSmall.vue';
// import TextLink from '@/components/TextLink.vue';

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
        <AppearanceTabs class="m-2 w-70" />
        <Heading title="Это компонент заголовка"
                 description="description - текст поменьше"
                 class="pl-5"
        />

<!--        <HeadingSmall-->
<!--            title="Это компонент маленького заголовка"-->
<!--            description="description - тотже"-->
<!--            class="pl-5"-->
<!--        />-->
<!--        <TextLink href="/schema" class="pl-5">Схема</TextLink>-->
<!--        <TextLink href="/settings" class="pl-5">Настройки</TextLink>-->



    </AppLayout>
</template>
