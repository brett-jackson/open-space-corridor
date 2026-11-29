// Every open space on the site. `id` is its folder under spaces/ (image, trends_cache.js)
// and its page URL: space.html?id=<id>. `place_id` is the iNaturalist place;
// `location` is its [lat, lng], where its marker sits on the landing page map. `thumb` is a
// 96px-wide copy of `image` for the map's dots (sips -s format jpeg --resampleWidth 96).
// Instead of `place_id`, a space can give `bbox`: two opposite corners, [[lat, lng], [lat, lng]],
// and either kind can list `exclude`: boxes in the same format whose observations are ignored.
window.SPACES = [
  {
    "id": "broomfield",
    "title": "Broomfield Commons Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 150836,
    "description": "Keeping the Field in Broomfield",
    "image": "spaces/broomfield/broomfield-county-commons.avif",
    "thumb": "spaces/broomfield/thumb.jpg",
    "location": [
      39.932,
      -105.0429
    ]
  },
  {
    "id": "metzger",
    "title": "Metzger Farm Open Space",
    "subtitle": "Westminster, Colorado",
    "place_id": 122139,
    "description": "Metzger Farm, Est. 1943",
    "image": "spaces/metzger/metzger-image.jpeg",
    "thumb": "spaces/metzger/thumb.jpg",
    "location": [
      39.9178,
      -105.0284
    ]
  },
  {
    "id": "plaster-reservoir",
    "title": "Plaster Reservoir Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 141433,
    "description": "Plaster Reservoir",
    "image": "spaces/plaster-reservoir/plaster-reservoir-image.jpeg",
    "thumb": "spaces/plaster-reservoir/thumb.jpg",
    "location": [
      39.947,
      -105.0251
    ]
  },
  {
    "id": "markel",
    "title": "Markel Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 241801,
    "description": "",
    "image": "spaces/markel/markel.jpg",
    "thumb": "spaces/markel/thumb.jpg",
    "location": [
      39.9452,
      -105.06
    ]
  },
  {
    "id": "wottge",
    "title": "Wottge Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 241806,
    "description": "",
    "image": "spaces/wottge/wottge.jpg",
    "thumb": "spaces/wottge/thumb.jpg",
    "location": [
      39.9538,
      -105.0554
    ]
  },
  {
    "id": "the-field",
    "title": "The Field Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 243492,
    "description": "",
    "image": "spaces/the-field/the-field.jpeg",
    "thumb": "spaces/the-field/thumb.jpg",
    "location": [
      39.9253,
      -105.0671
    ]
  },
  {
    "id": "mckay-lake",
    "title": "McKay Lake Open Space",
    "subtitle": "Westminster, Colorado",
    "place_id": 150834,
    "description": "",
    "image": "spaces/mckay-lake/mckay-lake.jpeg",
    "thumb": "spaces/mckay-lake/thumb.jpg",
    "location": [
      39.953,
      -105.0128
    ]
  },
  {
    "id": "lac-amora",
    "title": "Lac Amora Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 243491,
    "description": "",
    "image": "spaces/lac-amora/lac-amora.jpg",
    "thumb": "spaces/lac-amora/thumb.jpg",
    "location": [
      39.9326,
      -105.107
    ]
  },
  {
    "id": "ridgeview",
    "title": "Ridgeview Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 243493,
    "description": "",
    "location": [
      39.94,
      -105.0864
    ]
  },
  {
    "id": "alexx-and-michaels-pond",
    "title": "Alexx and Michael's Pond",
    "subtitle": "Broomfield, Colorado",
    "place_id": 243732,
    "description": "",
    "image": "spaces/alexx-and-michaels-pond/alexx-and-michaels-pond.jpg",
    "thumb": "spaces/alexx-and-michaels-pond/thumb.jpg",
    "location": [
      39.935,
      -105.0171
    ]
  },
  {
    "id": "willow-run",
    "title": "Willow Run Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 243748,
    "description": "",
    "location": [
      39.9223,
      -105.0187
    ]
  },
  {
    "id": "wildgrass",
    "title": "Wildgrass Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 243749,
    "description": "",
    "location": [
      39.9696,
      -105.0539
    ]
  },
  {
    "id": "great-western-reservoir",
    "title": "Great Western Reservoir Open Space",
    "subtitle": "Broomfield, Colorado",
    "place_id": 243753,
    "description": "",
    "location": [
      39.8986,
      -105.1557
    ]
  }
];
