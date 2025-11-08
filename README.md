# Mocks API

## Arranque
1) Copiá `.env.example` a `.env` y ajustá `MONGODB_URI` si es necesario.
2) `npm install`
3) `npm run dev` (o `npm start`)

## Endpoints
- GET /api/mocks/mockingusers?count=50  → genera usuarios (NO inserta)
- GET /api/mocks/mockingpets?count=20   → genera mascotas (NO inserta)
- POST /api/mocks/generateData          → inserta usuarios y/or pets
  Body: { "users": number, "pets": number }

- GET /api/users → verifica usuarios insertados
- GET /api/pets  → verifica mascotas insertadas

## Ejemplos curl
curl -s "http://localhost:3000/api/mocks/mockingusers?count=5" | jq
curl -s "http://localhost:3000/api/mocks/mockingpets?count=5" | jq

curl -s -X POST "http://localhost:3000/api/mocks/generateData" \
  -H "Content-Type: application/json" \
  -d '{"users":50,"pets":40}' | jq

curl -s "http://localhost:3000/api/users" | jq '.count'
curl -s "http://localhost:3000/api/pets"  | jq '.count'

