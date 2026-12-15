<!-- @content -->

<script setup>
import SeriesPage from '../.vitepress/theme/components/SeriesPage.vue'
</script>

<SeriesPage :name="$params.name" :description="$frontmatter.description" :posts="$params.posts" />
