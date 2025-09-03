import useRecipes from "../hooks/useRecipes";
import RecipeForm from "./RecipeForm";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ROUTES } from "../utilities/constants";
import { Button, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DeleteIcon from "@mui/icons-material/Delete";

// TODO: RENAME TO RecipeEditorPage
const RecipeEditorPage = () => {
  const [recipe, setRecipe] = useState();
  const { deleteRecipe, getRecipe, updateRecipe } = useRecipes();
  const { id } = useParams();
  const navigate = useNavigate();

  const handleGoBack = () => navigate(ROUTES.RECIPES);

  useEffect(() => {
    if (!id) return;
    getRecipe(id).then((selectedRecipe) => setRecipe(selectedRecipe));
  }, [id]);

  const handleDeleteRecipe = () => {
    deleteRecipe(recipe.id);
    handleGoBack();
  };

  const handleEditRecipe = (updatedRecipe) => {
    updateRecipe(updatedRecipe);
    handleGoBack();
  };

  return (
    <div>
      {/* <h2> you are editing {recipe?.name}</h2> */}
      <Typography variant="h5" sx={{ fontWeight: "bold" }}>
        you are editing : " {recipe?.name} ""
      </Typography>
      <RecipeForm selectedRecipe={recipe} onChange={handleEditRecipe} />
      <Button
        color="error"
        variant="contained"
        type="button"
        sx={{
          //animation
          transition: "all 0.3s ease-in-out",
          "&:hover": {
            borderColor: "primary.main",
            boxShadow: 5,
            transform: "scale(1.02)",
          },
        }}
        startIcon={<DeleteIcon />}
        onClick={handleDeleteRecipe}
      >
        Delete
      </Button>
    </div>
  );
};

export default RecipeEditorPage;
