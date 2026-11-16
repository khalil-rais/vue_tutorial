<template>
  <div>
    <h3>InfoBox.vue</h3>
    <p>The $props object is used in a computed value to create a message based on the weight of the bag:</p>
    <span>{{ this.bagWeightStatus }}</span>
  </div>
</template>

<script>
export default {
  props: [
    'bagWeight'
  ],
  computed: {
    bagWeightStatus() {
      if(this.$props.bagWeight>10) {
        return 'Puh, this bag is heavy!'
      }
      else {
        return 'This bag is not so heavy.'
      }
    }
  }
}
</script>

<style scoped>
  div {
    border: solid black 1px;
    padding: 10px;
    max-width: 350px;
    margin-top: 20px;
  }
  span {
    background-color: lightgreen;
    padding: 5px 10px;
    font-weight: bold;
  }
</style>