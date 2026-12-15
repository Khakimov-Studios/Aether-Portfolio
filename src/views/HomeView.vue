<script setup lang="ts">
import HeroSection from '@/components/HeroSection.vue'
import LazySection from '@/components/LazySection.vue'
import AboutSection from '@/components/AboutSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
</script>

<template>
  <div>
    <HeroSection />
    <LazySection id="about" min-height="900px"><AboutSection /></LazySection>
    <LazySection id="skills" min-height="1400px"><SkillsSection /></LazySection>
    <LazySection id="projects" min-height="1300px"><ProjectsSection /></LazySection>
    <LazySection id="contact" min-height="900px"><ContactSection /></LazySection>
  </div>
</template>
