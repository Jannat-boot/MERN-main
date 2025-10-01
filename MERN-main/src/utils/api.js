import axios from 'axios';
const api =axios.create({
    baseURL: 'https://api.unsplash.com/',
    headers:{
        Authorization: `Client-ID RY46FVP4z3HfO8NoY88_URIf0a7uT4zvx3EtXVKBPN0`,
    },
});
export default api;