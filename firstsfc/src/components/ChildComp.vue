<template>
  <div>
    <h3>ChildComp.vue</h3>
    <p>Write something, and send the message up to the parent component using the $emit() method.</p>
    <input type="text" v-model="message" placeholder="write something..">
    <button v-on:click="send">Send</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      message: null
    }
  },
  methods: {
    send() {
      this.$emit('message-sent',this.message);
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
  input {
    display: block;
    margin-bottom: 15px;
  }
</style>