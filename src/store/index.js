import { ref } from "vue"
import { defineStore } from "pinia";

export const useStore = defineStore('store', () => {
    const email = ref("");
    const cart = ref(new Map());
    const isLoggedIn = ref(false);

    const logIn = (userEmail) => {
        email.value = userEmail;
        isLoggedIn.value = true;
        firstName.value = userFirstName;
        lastName.value = userLastName;
    };

    const logOut = () => {
        email.value = "";
        isLoggedIn.value = false;
    };

    return { email, firstName, lastName, cart, isLoggedIn, logIn, logOut };
  })