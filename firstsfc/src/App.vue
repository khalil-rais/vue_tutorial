

<template>
  <h1>App.vue</h1>
  <p>The component has two &lt;div&gt; tags with one &lt;slot&gt; in each.</p>
  <slot-comp v-slot:default>'Default slot'</slot-comp>
</template>

<script></script>

<style>
#app {
  width: 300px;
}
</style>