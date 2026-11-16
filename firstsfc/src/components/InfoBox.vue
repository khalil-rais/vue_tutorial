<template>
  <h3>Tigers</h3>
  <img src="/img_tiger_small.jpg" alt="tiger">
  <p v-bind="$attrs">Tigers eat meat and not plants, so they are called carnivores.</p>
</template>

<style>
  #pink {
    background-color: pink;
    border-radius: 15px;
    padding: 10px;
  }
  img {
    width: 100%;
    border-radius: 15px;
  }
</style>