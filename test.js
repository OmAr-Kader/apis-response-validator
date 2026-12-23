const { createPostmanAsserter } = require('./index');

const response = {
    "id": 1,
    "name": "Rick Sanchez",
    "status": "Alive",
    "species": "Human",
    "type": "",
    "gender": "male",
    "origin": {
        "name": "Earth (C-137)",
        "url": "https://rickandmortyapi.com/api/location/1"
    },
    "location": {
        "name": "Citadel of Ricks",
        "url": "https://rickandmortyapi.com/api/location/3"
    },
    "image": "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
    "episode": [
        "https://rickandmortyapi.com/api/episode/1"
    ],
    "url": "https://rickandmortyapi.com/api/character/1",
    "created": "2017-11-04T18:48:46.250Z"
}

// --- Mock the Postman `pm` object ---
const mockPm = {
  request: {
    method: 'GET',
    url: {
      toString: () => 'https://api.example.com/v1/users/appdrawer?limit=10'
    }
  },
  response: {
    code: 200,
    json: () => (
      response
    )
  },
  test: (name, fn) => {
    //try { fn(); console.log(`✅ PM Test Passed: ${name}`); } 
    //catch (e) { console.error(`❌ PM Test Failed: ${name}`); }
    try { fn(); } 
    catch (e) { console.error(`❌ PM Test Failed: ${name}`); }
  },
  expect: (val, msg) => ({
    to: {
      equal: (expected) => {
        if (val !== expected) throw new Error(msg || `Expected ${expected} but got ${val}`);
      }
    }
  })
};

// --- Run the test ---
const { assertFields } = createPostmanAsserter(mockPm);

assertFields(mockPm.response.json(), 
{
  'id': 'number',
  'name': 'string',
  'status': 'string',
  'species': 'string',
  'type': 'string',
  'gender': 'male|female',
  'origin.name': 'string',
  'origin.url': 'string',
  'location.name': 'string',
  'location.url': 'string',
  'image': 'string',
  'episode': 'array',
  'url': 'string',
  'created': 'string'
}
)