<script setup>
import studentData from '../data/index.js';
import {RouterLink} from 'vue-router';
</script>

<template>
    <h1 class="text-3xl font-semibold">Students List</h1>

  <div class="overflow-x-auto">
  <table class="table">
    <!-- head -->
    <thead>
      <tr>
        <th>Full Name</th>
        <th>Student Number</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="student in studentData" :key="student.id">
        <RouterLink :to="`/student/${student.id}`">
          <td>{{ student.firstName }} {{ student.lastName }}</td>
          
        </RouterLink>
        <td>{{ student.studentNumber}}</td>
      </tr>
      
    </tbody>
  </table>
</div>

 
</template>

<style scoped>
</style>