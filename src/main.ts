type Recipe = {
  userId: number;
};

type User = {
  birthDate: string;
};

async function getChefBirthday(id: number): Promise<string> {
  try {
    const recipeResponse = await fetch(`https://dummyjson.com/recipes/${id}`);
    if (!recipeResponse.ok) {
      throw new Error("non è stato possibile recuperare la ricetta");
    }
    const recipe: Recipe = await recipeResponse.json();
    const chefResponse = await fetch(
      `https://dummyjson.com/users/${recipe.userId}`,
    );
    if (!chefResponse.ok) {
      throw new Error("non è stato possibile recuperare lo chef");
    }
    const chef: User = await chefResponse.json();
    return chef.birthDate;
  } catch (error) {
    console.error("errore nella funzione", error);
    throw error;
  }
}

getChefBirthday(1).then((birthDate) => console.log(birthDate));
