<script setup>
import { ref } from 'vue'

import { trains as initialTrains, addTrain, deleteTrain, findByDestination, findTrainByNumber } from './services/trainService'

const trains = ref(initialTrains)

const form = ref({
  trainNumber: '',
  destination: '',
  departureTime: ''
})

const searchTrainNumber = ref('')
const searchDestination = ref('')

const foundTrain = ref(null)
const filteredTrains = ref([])

const handleAddTrain = () => {
  addTrain(trains.value, form.value)

  form.value = {
    trainNumber: '',
    destination: '',
    departureTime: ''
  }
}

const handleDeleteTrain = (id) => {
  trains.value = deleteTrain(trains.value, id)
}

const handleFindTrainByNumber = () => {
  foundTrain.value = findTrainByNumber(
    trains.value,
    searchTrainNumber.value
  )

  if (!foundTrain.value) {
    alert('Поезд не найден')
  }
}

const handleFindByDestination = () => {
  filteredTrains.value = findByDestination(
    trains.value,
    searchDestination.value
  )

  if (!filteredTrains.value.length) {
    alert('Поезда не найдены')
  }
}
</script>

<template>
  <div class="container">
    <h1>Лабораторная работа — Вариант 19</h1>
    <h2>Информационная система железнодорожного вокзала</h2>

    <div class="card">
      <h3>Добавить поезд</h3>

      <input v-model="form.trainNumber" placeholder="Номер поезда" />
      <input v-model="form.destination" placeholder="Станция назначения" />
      <input v-model="form.departureTime" type="time" />

      <button @click="handleAddTrain">Добавить</button>
    </div>

    <div class="card">
      <h3>Поиск по номеру поезда</h3>

      <input
        v-model="searchTrainNumber"
        placeholder="Введите номер поезда"
      />

      <button @click="handleFindTrainByNumber">Найти</button>

      <div v-if="foundTrain" class="result">
        <p><b>Номер:</b> {{ foundTrain.trainNumber }}</p>
        <p><b>Станция:</b> {{ foundTrain.destination }}</p>
        <p><b>Время:</b> {{ foundTrain.departureTime }}</p>
      </div>
    </div>

    <div class="card">
      <h3>Поиск по станции назначения</h3>

      <input
        v-model="searchDestination"
        placeholder="Введите станцию"
      />

      <button @click="handleFindByDestination">Найти</button>

      <div v-if="filteredTrains.length">
        <table>
          <thead>
            <tr>
              <th>Номер</th>
              <th>Станция</th>
              <th>Время</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="train in filteredTrains" :key="train.id">
              <td>{{ train.trainNumber }}</td>
              <td>{{ train.destination }}</td>
              <td>{{ train.departureTime }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Список всех поездов</h3>

      <table>
        <thead>
          <tr>
            <th>Номер</th>
            <th>Станция</th>
            <th>Время</th>
            <th>Действия</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="train in trains" :key="train.id">
            <td>{{ train.trainNumber }}</td>
            <td>{{ train.destination }}</td>
            <td>{{ train.departureTime }}</td>
            <td>
              <button class="delete" @click="handleDeleteTrain(train.id)">
                Удалить
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  margin: 0;
  padding: 0;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 30px;
}

h1 {
  color: #222;
}

h2 {
  margin-bottom: 30px;
  color: #666;
}

.card {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 25px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

input {
  width: 100%;
  padding: 12px;
  margin-bottom: 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

button {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #2563eb;
  color: white;
  font-size: 14px;
}

button:hover {
  opacity: 0.9;
}

.delete {
  background: #dc2626;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

th,
td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

th {
  background: #f3f4f6;
}

.result {
  margin-top: 15px;
  padding: 12px;
  background: #f9fafb;
  border-radius: 8px;
}
</style>