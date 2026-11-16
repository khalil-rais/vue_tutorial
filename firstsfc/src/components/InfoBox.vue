<template>
  <div>
    <h3>Change Text</h3>
    <p>Click the button to toggle the text in the PRE tag of the parent component.</p>
    <button v-on:click="this.$parent.text='Hello!'">Change text in parent</button>
  </div>
</template>

<style scoped>
  div {
    border: solid black 1px;
    padding: 10px;
    width: 250px;
  }
</style>