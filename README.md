1. Запуск
docker compose up --build

2. Стоп
docker compose down

3. Створити запис
Invoke-RestMethod -Method POST http://localhost:3000/api/items `
  -Headers @{ "Content-Type"="application/json" } `
  -Body '{"name":"first entry"}'

4. Отримати всі записи
Invoke-RestMethod -Method GET http://localhost:3000/api/items

5. Отримати один запис
$id = "<айді запиу>"
Invoke-RestMethod -Method GET "http://localhost:3000/api/items/$id"

6. Оновити запис
$id = "<айді запиу>"
Invoke-RestMethod -Method PUT "http://localhost:3000/api/items/$id" `
  -Headers @{ "Content-Type"="application/json" } `
  -Body '{"name":"updated name"}'

7. Видалити
$id = "<айді запиу>"
Invoke-RestMethod -Method DELETE "http://localhost:3000/api/items/$id"


