<script setup>

import { useRoute } from 'vue-router';
import studentData from '../data/index.js';
const route = useRoute();
const studentId = parseInt(route.params.id);

const selectedStudent = studentData.find(s => s.id === studentId);

</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen py-2">
    <div class="avatar">
        <div class="w-24 rounded-full">
            <img :src="selectedStudent.avatar" />
        </div>
    </div>
    <h1 class="text-3xl font-semibold mt-4">{{ selectedStudent.firstName }} {{ selectedStudent.lastName }}</h1>
    <p class="text-lg mt-2">Student Number: {{ selectedStudent.studentNumber }}</p>
    <p class="badge badge-primary mt-2">Email: {{ selectedStudent.email }}</p>
    <p class="badge badge-secondary mt-2">Phone: {{ selectedStudent.phone }}</p>
    <div v-if="selectedStudent.courses.length">
        <h2 class="text-2xl font-semibold mt-4">Courses</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <div v-for="course in selectedStudent.courses" :key="course.id" class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h3 class="card-title">{{ course.courseName }}</h3>
                    <p>Course Code: {{ course.courseCode }}</p>
                </div>
            </div>
        </div>

    </div>
  </div>
</template>

<style scoped>

</style>