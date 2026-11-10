<template>
  <h1>Scoped Slots</h1>
  <p>App.vue controls how local data from the scoped slot is rendered.</p>
  <hr>
  <slot-comp v-slot="texts">
    <h2>{{ texts.staticText }}</h2>
    <p class="greenP">{{ texts.dynamicText }}</p>
  </slot-comp>
</template>

<script></script>

<style>
#app {
  width: 300px;
}
h2, .greenP {
  background-color: lightgreen;
  padding: 10px;
}
</style>