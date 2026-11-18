<template>
  <div>
    <img v-show="turtleImg" src="/img_turtle.svg" alt="turtle">
    <h3>Turtles</h3>
    <p>{{ turtleText }}</p>
  </div>
</template>

<script>
export default {
  props: ['turtleText','turtleImg']
}
</script>

<style scoped>
  div {
    border: solid black 1px;
    padding: 10px;
    margin: 20px 0;
    width: 270px;
    height: 100px;
  }
  img {
    float: right;
    height: 100%;
  }
</style>