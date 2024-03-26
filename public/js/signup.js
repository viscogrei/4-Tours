/* eslint-disable */

import axios from 'axios';
import { showAlert } from './alert';

export const signup = async (name, email, password, passwordConfirm) => {
  // console.log(name, email, password, passwordConfirm);
  try {
    const res = await axios({
      method: 'POST',
      url: 'http://127.0.0.1:8000/api/v1/users/signup',
      data: {
        name,
        email,
        password,
        passwordConfirm,
      },
    });
    // console.log(res);
    if (res.data.status === 'success') {
      showAlert('success', 'Registration successful!');
      window.setImmediate(() => {
        location.assign('/');
      }, 1000);
    }
  } catch (err) {
    // console.log(err.response.data);
    showAlert('error', err.response.data.message);
  }
};
