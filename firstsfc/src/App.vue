

<template>
  <h1>Example</h1>
  <p>Click the button to fetch data with an HTTP request.</p>
  <p>Each click generates an object with a random user from <a href="https://random-data-api.com/" target="_blank">https://random-data-api.com/</a>.</p>
  <p>The robot avatars are lovingly delivered by <a href="http://Robohash.org" target="_blank">RoboHash</a>.</p>
  <button @click="fetchData">Fetch data</button>
  <div v-if="data" id="dataDiv">
    <img :src="data.image" alt="avatar">
    <pre>{{ data.firstname + " " + data.lastname }}</pre>
    <p>"{{ data.website }}"</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      data: null,
    };
  },
  methods: {
    async fetchData() {
      const response = await fetch("https://fakerapi.it/api/v2/persons?_quantity=1");
      this.data = await response.json();
      this.data = this.data.data[0];
    },
  }
};
</script>

<style>
#dataDiv {
  width: 240px;
  background-color: aquamarine;
  border: solid black 1px;
  margin-top: 10px;
  padding: 10px;
}

#dataDiv > img {
  width: 100%;
}

pre {
  font-size: larger;
  font-weight: bold;
}
</style>