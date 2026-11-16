<template>
  <h2>Example $attrs Object</h2>
  <p>There are three elements on the root level of the component, and v-bind="$attrs" adds the "pink" id fallthrough attribute to the p-tag.</p>
  <div>
    <info-box id="pink"/>
  </div>
</template>

<style scoped>
  div {
    border: solid black 1px;
    padding: 0 10px;
    width: 250px;
  }
</style>