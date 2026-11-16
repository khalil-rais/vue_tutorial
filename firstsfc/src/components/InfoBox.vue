<template>
  <div>
    <h3>Received Props</h3>
    <p>This is the $props object:</p>
    <pre>{{ this.$props }}</pre>
  </div>
</template>

<script>
export default {
  props: [
    'bagOwner',
    'bagWeight'
  ]
}
</script>

<style scoped>
  div {
    border: solid black 1px;
    padding: 10px;
    max-width: 250px;
    margin-top: 20px;
  }
  pre {
    background-color: lightgreen;
    font-size: large;
  }
</style>