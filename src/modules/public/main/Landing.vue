<script setup lang="ts">
import FeaturesWidget from '@/core/components/molecules/landing/FeaturesWidget.vue';
import FooterWidget from '@/core/components/molecules/landing/FooterWidget.vue';
import HeroWidget from '@/core/components/molecules/landing/HeroWidget.vue';
import HighlightsWidget from '@/core/components/molecules/landing/HighlightsWidget.vue';
import PricingWidget from '@/core/components/molecules/landing/PricingWidget.vue';
import TopbarWidget from '@/core/components/molecules/landing/TopbarWidget.vue';
</script>

<template>
    <div class="bg-surface-0 dark:bg-surface-900">
        <div id="home" class="landing-wrapper overflow-hidden">
            <div class="py-6 px-6 mx-0 md:mx-12 lg:mx-20 lg:px-20 flex items-center justify-between relative lg:static">
                <TopbarWidget />
            </div>
            <HeroWidget />
            <FeaturesWidget />
            <HighlightsWidget />
            <PricingWidget />
            <FooterWidget />
        </div>
    </div>
</template>
