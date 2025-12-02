import axios from 'axios';

export function getImageByQuery(query) {
  return axios('https://pixabay.com/api/', {
    params: {
      key: '53503669-da6de2716d59628c83ce4fe17',
      q: `${query}`,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: 'true',
    },
  })
    .then(response => {
      console.log(response.data);
      return response.data.hits;
    })
    .catch(err => console.log(err));
}
