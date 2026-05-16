import { Train } from "@/models/train";

export const trains = [
  new Train(1, 'A102', 'Москва', '09:30'),
  new Train(2, 'B305', 'Санкт-Петербург', '13:10'),
  new Train(3, 'C450', 'Казань', '18:45')
]

export const addTrain = (list, form) => {
  if (!form.trainNumber || !form.destination || !form.departureTime) {
    alert('Заполните все поля')
    return
  }

  list.push(
    new Train(
      Date.now(),
      form.trainNumber,
      form.destination,
      form.departureTime
    )
  )
}

export const deleteTrain = (list, id) => {
  return list.filter((train) => train.id !== id)
}

export const findTrainByNumber = (list, trainNumber) => {
  return list.find((train) => train.trainNumber === trainNumber)
}

export const findByDestination = (list, destination) => {
  return list.filter(
    (train) =>
      train.destination.toLowerCase() === destination.toLowerCase()
  )
}