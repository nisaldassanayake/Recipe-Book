import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDb32gKKnArfbDvw9BpkCv20PswhdFerMU",
  authDomain: "recipe-site-5552c.firebaseapp.com",
  projectId: "recipe-site-5552c",
  storageBucket: "recipe-site-5552c.firebasestorage.app",
  messagingSenderId: "651340057393",
  appId: "1:651340057393:web:2e2fde22cc435b70a6fe10"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("Firebase is successfully connected to the app!");

async function loadRecipe() 
{

    const titleElement = document.getElementById("display-title");
    if (!titleElement) return; 

    try 
    {
        const docRef = doc(db, "recipes", "pasta-carbonara");

        const docSnap = await getDoc(docRef);

        if (docSnap.exists())
        {
            const recipeData = docSnap.data(); 
            titleElement.innerText = recipeData.title;
            document.getElementById("display-prep").innerText = "Prep Time: " + recipeData.prepTime;
            
            console.log("Successfully loaded data from Firebase!");
        } else 
        {
            titleElement.innerText = "Recipe not found in database.";
        }
    } catch (error) 
    {
        console.error("Error fetching the recipe: ", error);
    }
}

loadRecipe();