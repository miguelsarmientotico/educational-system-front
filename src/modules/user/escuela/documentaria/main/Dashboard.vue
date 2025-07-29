<script setup lang="ts">
import BestSellingWidget from '@/core/components/dashboard/BestSellingWidget.vue';
import NotificationsWidget from '@/core/components/dashboard/NotificationsWidget.vue';
import RecentSalesWidget from '@/core/components/dashboard/RecentSalesWidget.vue';
import RevenueStreamWidget from '@/core/components/dashboard/RevenueStreamWidget.vue';
import StatsWidget from '@/core/components/dashboard/StatsWidget.vue';
</script>

<template>
    <div class="grid grid-cols-12 gap-8">
        <StatsWidget />

        <div class="col-span-12 xl:col-span-6">
            <RecentSalesWidget />
            <BestSellingWidget />
        </div>
        <div class="col-span-12 xl:col-span-6">
            <RevenueStreamWidget />
            <NotificationsWidget />
        </div>
    </div>
</template>
