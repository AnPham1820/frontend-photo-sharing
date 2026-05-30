import axios from 'axios';

const fetchModel = axios.create({
  baseURL: "http://localhost:8080"
});

export default fetchModel;
