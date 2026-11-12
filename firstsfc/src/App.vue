<template>
  <p>Choose what part of this page you want to see:</p>
  <button @click="$router.push('/animals')">Animals</button>
  <button @click="$router.push('/food')">Food</button><br>
  <div>
    <router-view></router-view>
  </div>
</template>

<style scoped>
button {
  padding: 5px;
  margin: 10px;
}

div {
  border: dashed black 1px;
  padding: 20px;
  margin: 10px;
  display: inline-block;
}
</style>